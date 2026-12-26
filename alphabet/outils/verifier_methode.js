/* Contrôle le contenu de La méthode (methode-data.js) : node alphabet/outils/verifier_methode.js
   - chaque texte arabe a un enregistrement, et le fichier existe pour les deux voix ;
   - dans une leçon « lire », les mots n'utilisent que des lettres et des signes déjà appris ;
   - chaque mot a une traduction, chaque phrase citée existe ;
   - chaque exercice à trou redonne une phrase du cours ;
   - les versets sont identiques à coran/NNN.json. */
'use strict';
const fs = require('fs');
const path = require('path');
const D = path.join(__dirname, '..');
const lire = f => fs.readFileSync(path.join(D, f), 'utf8').replace(/^'use strict';/m, '');
const src = ['data.js', 'audio.js', 'vocab-data.js', 'gram-data.js', 'methode-data.js'].map(lire).join('\n');
// Le morceau « contenu » de methode.js (mots, phrases, sons) est partagé avec l'app
const lib = lire('methode.js').match(/\/\*<contenu>\*\/([\s\S]*?)\/\*<\/contenu>\*\//)[1];
const M = new Function(src + '\n' + lib + '\nreturn { MET_NIVEAUX, MET_TEXTES, MET_VERSETS, MET_SIGNES, MetContenu, AUDIO_FILES, LETTERS };')();
const { MetContenu: C } = M;
const err = [];
const nb = { sons: new Set(), lecons: 0, mots: new Set(), phrases: new Set(), exos: 0 };
const son = (t, ou) => {
  const f = C.fichier(t);
  if (!f) return err.push(ou + ' : pas de son pour ' + t);
  nb.sons.add(f);
  ['homme', 'femme'].forEach(v => { if (!fs.existsSync(path.join(D, 'audio', v, f.split('/').pop()))) err.push('fichier absent ' + v + ' ' + f); });
};
const phrase = (id, ou) => { const p = C.phrase(id); if (!p) return err.push(ou + ' : phrase inconnue ' + id); nb.phrases.add(id); son(p.ar, ou); };
const nu = s => s.replace(/[؟?!،.]/g, '').replace(/ٰ/g, '').replace(/\s+/g, ' ').trim();
const toutes = new Set(C.phrases().map(p => nu(p.ar)));

const lettres = new Set(['ا']);
const signes = new Set();
const MARQUES = [['َ', 'a'], ['ِ', 'i'], ['ُ', 'u'], ['ْ', 'o'], ['ّ', 'shadda']];
const base = c => 'أإآٱ'.includes(c) ? 'ا' : c;
M.MET_NIVEAUX.forEach(N => N.lecons.forEach(L => {
  nb.lecons += 1;
  const ou = L.id;
  (L.signes || []).forEach(s => { const S = M.MET_SIGNES[s]; if (!S) return err.push(ou + ' : signe inconnu ' + s); signes.add(s); S.ex.forEach(e => son(e[0], ou)); });
  (L.lettres || []).forEach(l => { lettres.add(l); if (!M.LETTERS[l]) err.push(ou + ' : lettre ' + l); });
  (L.contrastes || []).forEach(c => c.forEach(s => son(s, ou)));
  (L.mots || []).forEach(m => {
    nb.mots.add(m);
    const w = C.mot(m);
    if (!w || !w.fr || !w.tr) err.push(ou + ' : mot sans traduction ' + m);
    son(m, ou);
    if (L.type !== 'lire') return;
    [...m].forEach((c, i, t) => {
      if (/[ء-غف-يأإآ]/.test(c) && !'ءة'.includes(c) && !lettres.has(base(c)) && !(c === 'ي' && t[i - 1] === 'ِ' && signes.has('ii')) && !(c === 'و' && t[i - 1] === 'ُ' && signes.has('uu'))) err.push(ou + ' : ' + m + ' utilise ' + c + ', pas encore vu');
      if (c === 'ة' && !signes.has('ta')) err.push(ou + ' : ة trop tôt dans ' + m);
      if (c === 'ء' && !signes.has('hamza')) err.push(ou + ' : ء trop tôt dans ' + m);
    });
    MARQUES.forEach(([c, s]) => { if (m.includes(c) && !signes.has(s)) err.push(ou + ' : signe ' + s + ' trop tôt dans ' + m); });
  });
  (L.phrases || []).forEach(p => phrase(p, ou));
  if (L.regle) {
    L.regle.ex.forEach(p => phrase(p, ou));
    L.regle.exos.forEach(([ar, fr, rep, why]) => {
      nb.exos += 1;
      if (!ar.includes('___') || !fr || !why || rep.length < 2 || new Set(rep).size !== rep.length) err.push(ou + ' : exercice mal formé ' + ar);
      const plein = nu(ar.replace('___', rep[0]));
      if (!toutes.has(plein)) err.push(ou + ' : exercice hors des phrases du cours : ' + plein);
    });
  }
  if (L.texte) {
    const T = M.MET_TEXTES[L.texte];
    if (!T) err.push(ou + ' : texte inconnu ' + L.texte);
    else { T.lignes.forEach(l => phrase(l[1], ou)); T.qcm.forEach(q => { if (new Set(q).size !== q.length || q.length < 3) err.push(ou + ' : question ' + q[0]); }); }
  }
  (L.versets || []).forEach(k => {
    const [s, v] = k.split(':').map(Number);
    const j = JSON.parse(fs.readFileSync(path.join(D, 'coran', String(s).padStart(3, '0') + '.json'), 'utf8')).v[v - 1];
    const V = M.MET_VERSETS[k];
    if (!V || V.m.map(x => x[0]).join(' ') !== j.m.map(x => x[0]).join(' ')) err.push(ou + ' : verset différent ' + k);
  });
  if (!L.ess || L.ess.length < 3) err.push(ou + ' : essentiel incomplet');
}));
Object.keys(M.LETTERS).forEach(l => { if (!lettres.has(l)) err.push('lettre jamais enseignée ' + l); });
if (err.length) { console.log(err.join('\n')); console.log(err.length + ' problème(s)'); process.exit(1); }
console.log(`OK : ${nb.lecons} leçons, ${nb.mots.size} mots, ${nb.phrases.size} phrases, ${nb.exos} exercices à trou, ${nb.sons.size} sons vérifiés.`);
