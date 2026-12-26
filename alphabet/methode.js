/* La méthode (#/methode) : le parcours guidé d'Iqra, de la première lettre à la compréhension de la Fâtiha.
   Contenu : methode-data.js. Contrôle du contenu : node outils/verifier_methode.js

   Chaque leçon suit la même boucle : rappel, voir, écouter, écrire, lire à voix haute, quiz, l'essentiel.
   - Rappel actif : on lit ou on répond toujours avant de voir la solution. Une erreur revient plus loin dans la séance.
   - Révision espacée : chaque lettre, mot et phrase devient une carte, revue après 1, 3, 7, 16, 35, 80 puis 180 jours.
     Plus la carte est connue, plus la question est exigeante (reconnaître, puis retrouver, puis écrire).
   - Bilan à la fin de chaque niveau : 80 % ouvre le suivant. On peut le passer d'emblée pour sauter un niveau.

   Adresses : #/methode, #/methode/lecon/1-1, #/methode/bilan/1, #/methode/revision, #/methode/faibles
   Progression dans Store, clé « methode » : lecons, bilans, cartes, jours, comp. */
'use strict';

/*<contenu>*/
const MetContenu = (() => {
  // Mots utiles au parcours, absents de vocab-data.js : [phonétique, sens, image]
  const PLUS = {
    'أَنَا': ['anâ', 'je, moi', '🙋'], 'أَنْتَ': ['anta', 'tu (à un homme)', '👨'], 'أَنْتِ': ['anti', 'tu (à une femme)', '👩'],
    'هُوَ': ['houwa', 'il, lui', '👦'], 'هِيَ': ['hiya', 'elle', '👧'], 'نَحْنُ': ['naḥnou', 'nous', '👥'],
    'هَذَا': ['hâdhâ', 'ceci, c’est (masculin)', '👉'], 'هَذِهِ': ['hâdhihi', 'ceci, c’est (féminin)', '👉'],
    'مَا': ['mâ', 'quoi ?', '❓'], 'مَنْ': ['man', 'qui ?', '👤'], 'أَيْنَ': ['ayna', 'où ?', '📍'], 'هَلْ': ['hal', 'est-ce que ?', '❔'],
    'كَيْفَ': ['kayfa', 'comment ?', '🤔'], 'كَمْ': ['kam', 'combien ?', '🔢'], 'مَتَى': ['matâ', 'quand ?', '🕰️'], 'مَاذَا': ['mâdhâ', 'quoi ? (devant un verbe)', '❓'], 'لِمَاذَا': ['limâdhâ', 'pourquoi ?', '💭'],
    'فِي': ['fî', 'dans', '📥'], 'عَلَى': ['‘alâ', 'sur', '🔼'], 'تَحْتَ': ['taḥta', 'sous', '🔽'], 'مِنْ': ['min', 'de (origine)', '↩️'], 'إِلَى': ['ilâ', 'vers, à', '➡️'],
    'عِنْدِي': ['‘indî', 'j’ai', '🙋'], 'عِنْدَكَ': ['‘indaka', 'tu as (homme)', '👨'], 'عِنْدَهُ': ['‘indahou', 'il a', '👦'], 'عِنْدَهَا': ['‘indahâ', 'elle a', '👧'],
    'قَلَمِي': ['qalamî', 'mon stylo', '🖊️'], 'بَيْتِي': ['baytî', 'ma maison', '🏠'], 'كِتَابِي': ['kitâbî', 'mon livre', '📕'],
    'يَكْتُبُ': ['yaktoubou', 'il écrit', '✍️'], 'تَكْتُبُ': ['taktoubou', 'elle écrit, tu écris', '✍️'], 'أَكْتُبُ': ['aktoubou', 'j’écris', '✍️'], 'نَلْعَبُ': ['nal‘abou', 'nous jouons', '⚽'],
    'ذَهَبَ': ['dhahaba', 'il est allé', '🚶'], 'كَتَبَ': ['kataba', 'il a écrit', '✍️'], 'فَتَحَ': ['fataḥa', 'il a ouvert', '🚪'], 'شَرِبَ': ['chariba', 'il a bu', '🥤'], 'خَرَجَ': ['kharadja', 'il est sorti', '🏃'], 'رَجَعَ': ['radja‘a', 'il est revenu', '🔁'],
    'رَبّ': ['rabb', 'Seigneur', '👑'],
  };
  const IMG = { 'الْبَيْت': '🏠', 'الْكِتَاب': '📕', 'الشَّمْس': '☀️', 'النُّور': '💡', 'السَّمَاء': '🌌', 'الصَّلَاة': '🤲' };
  const mots = new Map();
  const add = (ar, tr, fr, img) => { if (!mots.has(ar)) mots.set(ar, { ar, tr, fr, img: img || '' }); };
  Object.entries(PLUS).forEach(([ar, p]) => add(ar, ...p));
  Object.values(ARTICLE_WORDS).forEach(w => { if (IMG[w[0]]) add(w[0], w[1], w[2], IMG[w[0]]); });
  VOCAB_THEMES.forEach(t => t.words.forEach(w => add(w.ar, w.tr, w.fr, w.img)));
  G_NOUNS.forEach(n => add(n.b, n.b === 'طَاوِلَة' ? 'ṭâwila' : n.b === 'حَقِيبَة' ? 'ḥaqîba' : '', (n.fg === 'f' ? 'une ' : 'un ') + n.fr, n.e));

  const phr = new Map();
  MET_PHRASES.trim().split('\n').forEach(l => {
    const [id, ar, tr, fr, img] = l.split('|').map(s => s.trim());
    phr.set(id, { id, ar, tr, fr, img });
  });
  // Fichier son d'un texte : on ignore la ponctuation finale, puis la virgule
  const fichier = t => AUDIO_FILES[t] || AUDIO_FILES[t.replace(/[؟?!.]/g, '').trim()] || AUDIO_FILES[t.replace(/[؟?!.،]/g, '').trim()] || null;
  return { mot: ar => mots.get(ar), phrase: id => phr.get(id), phrases: () => [...phr.values()], fichier };
})();
/*</contenu>*/

const Methode = (() => {
  const C = MetContenu;
  const JOUR = 86400000;
  const PALIERS = [1, 3, 7, 16, 35, 80, 180];  // jours avant le prochain rappel
  const REUSSITE = 0.8;                        // bilan réussi
  const PAR_SEANCE = 20;                       // cartes par révision
  const COMP = { lire: ['📖', 'Lire'], ecouter: ['👂', 'Écouter'], ecrire: ['✍️', 'Écrire'], parler: ['💬', 'Construire'] };
  const PROCHES = { 'ب': 'تنث', 'ت': 'بثط', 'ن': 'بت', 'ث': 'تسذ', 'ج': 'حخ', 'ح': 'هخج', 'خ': 'حغج', 'د': 'ذضت', 'ذ': 'زدظ', 'ر': 'زو', 'ز': 'رذ', 'س': 'صش', 'ش': 'سج', 'ص': 'سض', 'ض': 'دظص', 'ط': 'تظ', 'ظ': 'ذضط', 'ع': 'اغح', 'غ': 'عخ', 'ف': 'ق', 'ق': 'كف', 'ك': 'قل', 'ل': 'كا', 'م': 'نه', 'ه': 'حا', 'و': 'رف', 'ي': 'بن', 'ا': 'عل' };
  const LECONS = MET_NIVEAUX.flatMap(N => N.lecons.map(L => Object.assign(L, { niv: N })));
  const lecon = id => LECONS.find(L => L.id === id);

  /* ---------- Cartes : « l:ب » lettre, « s:بَا » syllabe, « m:بَاب » mot, « p:salam » phrase, « c:1:1:0 » mot d'un verset ---------- */
  function carte(cle) {
    const k = cle[0], v = cle.slice(2);
    if (k === 'l') { const L = LETTERS[v]; return { cle, k, ar: v, son: nameAr(v), fr: L.name, tr: L.tr }; }
    if (k === 's') return { cle, k, ar: v, son: v, fr: '', tr: trSyl(v) };
    if (k === 'm') { const w = C.mot(v); return w && { cle, k, ar: v, son: v, fr: w.fr, tr: w.tr, img: w.img }; }
    if (k === 'p') { const p = C.phrase(v); return p && { cle, k, ar: p.ar, son: p.ar, fr: p.fr, tr: p.tr, img: p.img }; }
    const [s, a, i] = v.split(':').map(Number), V = MET_VERSETS[s + ':' + a];
    return V && V.m[i] && { cle, k, ar: V.m[i][0], fr: V.m[i][1], tr: '', url: urlMot(s, a, i + 1) };
  }
  function trSyl(s) {
    const L = LETTERS['أإ'.includes(s[0]) ? 'ا' : s[0]];
    const r = s.slice(1), dbl = r.includes(SHADDA), m = r.replace(SHADDA, '');
    const v = Object.values(MARKS).find(x => x.ar === m);
    return (dbl ? L.tr + L.tr : L.tr) + (v ? v.tr : '');
  }
  const pad = n => String(n).padStart(3, '0');
  const urlMot = (s, a, i) => 'https://audio.qurancdn.com/wbw/' + pad(s) + '_' + pad(a) + '_' + pad(i) + '.mp3';
  const urlVerset = (s, a) => 'https://everyayah.com/data/Husary_Muallim_128kbps/' + pad(s) + pad(a) + '.mp3';

  function cartesDe(L) {
    return [
      ...(L.lettres || []).map(x => 'l:' + x),
      ...(L.contrastes || []).flat().map(x => 's:' + x),
      ...(L.mots || []).map(x => 'm:' + x),
      ...(L.phrases || []).map(x => 'p:' + x),
      ...motsVersets(L)].filter((x, i, t) => t.indexOf(x) === i);
  }
  // Un même mot peut revenir dans un passage : une seule carte par forme
  function motsVersets(L) {
    const vus = new Set();
    return (L.versets || []).flatMap(k => MET_VERSETS[k].m.map((m, i) => vus.has(m[0]) ? null : (vus.add(m[0]), 'c:' + k + ':' + i)).filter(Boolean));
  }

  /* ---------- Progression ---------- */
  const E = () => Object.assign({ lecons: {}, bilans: {}, cartes: {}, jours: {}, comp: {} }, Store.state.methode);
  const garder = patch => Store.set({ methode: Object.assign(E(), patch) });
  const cleJour = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const veille = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
  // Une carte est due dès le matin du jour prévu, quelle que soit l'heure de la séance
  const dansJours = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
  const faite = L => !!E().lecons[L.id];
  const bilanOk = n => (E().bilans[n] || {}).score >= REUSSITE;
  const niveauOuvert = n => n === 1 || Store.state.unlockAll || bilanOk(n - 1);
  function ouverte(L) {
    if (Store.state.unlockAll || faite(L)) return true;
    if (!niveauOuvert(L.niv.n)) return false;
    const i = L.niv.lecons.indexOf(L);
    return i === 0 || faite(L.niv.lecons[i - 1]);
  }
  // Prochaine étape : première leçon à faire, sinon le bilan du niveau
  function suite() {
    for (const N of MET_NIVEAUX) {
      if (bilanOk(N.n)) continue;
      const L = N.lecons.find(x => !faite(x));
      return L ? { L, N, href: '#/methode/lecon/' + L.id, titre: L.titre } : { N, href: '#/methode/bilan/' + N.n, titre: 'Bilan du niveau ' + N.n };
    }
    return null;
  }
  const dues = () => { const c = E().cartes, t = Date.now(); return Object.keys(c).filter(k => c[k].due <= t && carte(k)).sort((a, b) => c[a].due - c[b].due); };
  const faibles = () => { const c = E().cartes; return Object.keys(c).filter(k => c[k].rate >= 2 && carte(k)).sort((a, b) => c[b].rate - c[a].rate); };
  function noter(cle, ok) {
    const cartes = Object.assign({}, E().cartes), c = cartes[cle] || { n: 0, rate: 0 };
    const n = ok ? Math.min(c.n + 1, PALIERS.length - 1) : Math.max(0, c.n - 2);
    cartes[cle] = { n, rate: ok ? Math.max(0, c.rate - 1) : c.rate + 1, due: dansJours(PALIERS[n]), vu: Date.now() };
    garder({ cartes });
  }
  // Compétence : moyenne glissante, pour que les progrès récents comptent davantage
  function mesurer(comp, ok) {
    const j = Object.assign({}, E().jours), k = cleJour(), cs = Object.assign({}, E().comp);
    j[k] = (j[k] || 0) + 1;
    if (comp) { const c = cs[comp] || { v: 0, n: 0 }; const p = 1 / Math.min(c.n + 1, 25); cs[comp] = { v: c.v + ((ok ? 1 : 0) - c.v) * p, n: c.n + 1 }; }
    garder({ jours: j, comp: cs });
    if (typeof Onboarding !== 'undefined') Onboarding.markPractice();
  }
  function serie() {
    const j = E().jours; let n = 0, i = j[cleJour()] ? 0 : 1;
    while (j[cleJour(veille(i))]) { n++; i++; }
    return n;
  }
  const nbConnus = k => Object.keys(E().cartes).filter(x => x[0] === k).length;

  /* ---------- Son ---------- */
  let jeton = 0; // change à chaque écran : arrête une lecture en chaîne quand on passe à la suite
  function lire(c, o = {}) {
    Sound.unlock();
    if (Sound.muted) return Promise.resolve();
    let p;
    if (c.url) p = Sound.playFile(c.url).catch(() => { toast('📶 La récitation a besoin d\'internet.'); });
    else {
      const f = C.fichier(c.son || c.ar);
      const src = f && 'audio/' + (o.voix || Sound.voiceChoice()) + '/' + f.split('/').pop();
      p = f ? Sound.playFile(src).catch(e => { if (!e || e.name !== 'AbortError') return Sound.speak(c.son || c.ar, { rate: o.lent ? 0.55 : 0.75 }); }) : Sound.speak(c.son || c.ar);
    }
    if (o.lent && Sound._audio) { Sound._audio.preservesPitch = true; Sound._audio.playbackRate = 0.65; }
    return p;
  }
  const btnSon = (c, o = {}) => h('button', { class: 'mt-son' + (o.petit ? ' petit' : ''), type: 'button', 'aria-label': o.lent ? 'Écouter lentement' : 'Écouter', onclick: e => { e.stopPropagation(); lire(c, o); } }, o.lent ? '🐢' : icon('sound'));
  const duoSon = (c, o = {}) => h('div', { class: 'mt-sons' }, btnSon(c, o), c.url ? null : btnSon(c, Object.assign({ lent: true, petit: true }, o)));

  // Met en cache les sons d'une liste de leçons : la leçon continue même si internet coupe
  function fichiersDe(L) {
    const t = [...(L.lettres || []).map(nameAr), ...(L.contrastes || []).flat(), ...(L.mots || []), ...(L.phrases || []).map(p => C.phrase(p).ar),
      ...(L.signes || []).flatMap(s => MET_SIGNES[s].ex.map(e => e[0])), ...(L.lettres || []).flatMap(l => ['a', 'i', 'u'].map(m => sylAr({ ch: l, mark: m }))),
      ...(L.texte ? MET_TEXTES[L.texte].lignes.map(l => C.phrase(l[1]).ar) : []), ...(L.regle ? L.regle.ex.map(p => C.phrase(p).ar) : [])];
    const f = t.map(C.fichier).filter(Boolean).map(x => x.split('/').pop());
    // Les dialogues utilisent les deux voix
    return [...new Set(f.flatMap(x => L.texte ? ['homme', 'femme'].map(v => 'audio/' + v + '/' + x) : ['audio/' + Sound.voiceChoice() + '/' + x]))];
  }
  async function precharger(liste, suivi) {
    let i = 0, ok = 0;
    const un = async () => { while (i < liste.length) { const u = liste[i++]; try { const r = await fetch(u); if (r.ok) { await r.arrayBuffer(); ok++; } } catch (e) { /* hors ligne : tant pis */ } if (suivi) suivi(i, liste.length); } };
    await Promise.all([un(), un(), un(), un()]);
    return ok;
  }

  /* ---------- Micro : on s'enregistre et on se compare. Rien ne quitte l'appareil. ---------- */
  let flux = null;
  const couperMicro = () => { if (flux) { flux.getTracks().forEach(t => t.stop()); flux = null; } };
  function micro(c, o) {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) return null;
    let rec = null, url = null;
    const b = h('button', { class: 'mt-mic', type: 'button' }, '🎙️ Je m\'enregistre');
    const cmp = h('button', { class: 'mt-mic cmp', type: 'button', hidden: true, onclick: async () => {
      const j = jeton;
      await Sound.playFile(url).catch(() => {});
      if (j === jeton) lire(c, o);
    } }, '▶ Moi, puis le modèle');
    b.onclick = async () => {
      if (rec) { rec.stop(); return; }
      Sound.stop();
      const j = jeton;
      try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('Autorise le micro pour t\'enregistrer.'); return; }
      if (j !== jeton) return couperMicro();
      const bouts = [];
      rec = new MediaRecorder(flux);
      rec.ondataavailable = e => bouts.push(e.data);
      rec.onstop = () => {
        const type = rec.mimeType; rec = null; couperMicro();
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(bouts, { type }));
        b.textContent = '🎙️ Recommencer'; b.classList.remove('on'); cmp.hidden = false;
        if (j === jeton) cmp.click();
      };
      rec.start();
      b.textContent = '⏹ Stop'; b.classList.add('on');
      setTimeout(() => { if (rec && rec.state === 'recording') rec.stop(); }, 10000);
    };
    return h('div', { class: 'mt-micro' }, b, cmp);
  }

  /* ---------- Écriture au doigt ---------- */
  function trace(ar, memoire, fini) {
    const W = 340, H = 230, R = Math.min(3, window.devicePixelRatio || 1);
    const cv = h('canvas', { class: 'mt-cv', width: W * R, height: H * R, 'aria-label': 'Zone d\'écriture' });
    const ctx = cv.getContext('2d');
    ctx.scale(R, R);
    let traits = [], cours = null, montre = !memoire, clos = false;
    const police = t => '700 ' + t + 'px "Noto Naskh Arabic", "Geeza Pro", serif';
    // Dessine le modèle centré ; trait > 0 épaissit (zone de tolérance)
    function modele(c, couleur, trait) {
      let t = 190, m;
      do { t -= 6; c.font = police(t); m = c.measureText(ar); } while (t > 40 && (m.actualBoundingBoxLeft + m.actualBoundingBoxRight > W * 0.78 || m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > H * 0.74));
      c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      m = c.measureText(ar);
      const x = W / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, y = H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      c.fillStyle = c.strokeStyle = couleur; c.lineJoin = 'round';
      c.fillText(ar, x, y);
      if (trait) { c.lineWidth = trait; c.strokeText(ar, x, y); }
    }
    function plume(c, ts, couleur, ep) {
      c.strokeStyle = c.fillStyle = couleur; c.lineWidth = ep; c.lineCap = c.lineJoin = 'round';
      ts.forEach(t => {
        c.beginPath();
        if (t.length === 1) { c.arc(t[0][0], t[0][1], ep / 2, 0, 7); c.fill(); return; }
        t.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
      });
    }
    function dessiner() {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#EDE6F7'; ctx.lineWidth = 2; ctx.setLineDash([6, 7]);
      ctx.beginPath(); ctx.moveTo(14, H * 0.66); ctx.lineTo(W - 14, H * 0.66); ctx.stroke(); ctx.setLineDash([]);
      if (montre) modele(ctx, clos ? '#BFE8D0' : '#DDD4F8');
      plume(ctx, traits, '#241E4E', 11);
    }
    const masque = f => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); f(x); const d = x.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 90 ? 1 : 0; return m; };
    const cadre = m => { let a = W, b = H, c = 0, d = 0; m.forEach((v, i) => { if (v) { const x = i % W, y = (i / W) | 0; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); } }); return [a, b, Math.max(1, c - a), Math.max(1, d - b)]; };
    // Part du modèle recouverte, et part du tracé hors du modèle
    function note() {
      const M = masque(c => modele(c, '#000')), Z = masque(c => modele(c, '#000', memoire ? 40 : 26));
      let ts = traits;
      if (memoire) { // de mémoire, la taille et la place sont libres : on recale sur le modèle
        const m = cadre(M), u = cadre(masque(c => plume(c, traits, '#000', 11))), borne = v => Math.min(3, Math.max(0.33, v));
        const sx = borne(m[2] / u[2]), sy = borne(m[3] / u[3]);
        ts = traits.map(t => t.map(p => [m[0] + (p[0] - u[0]) * sx, m[1] + (p[1] - u[1]) * sy]));
      }
      const U = masque(c => plume(c, ts, '#000', memoire ? 34 : 26)), F = masque(c => plume(c, ts, '#000', 6));
      let mt = 0, mu = 0, ut = 0, uh = 0;
      for (let i = 0; i < M.length; i++) { if (M[i]) { mt++; if (U[i]) mu++; } if (F[i]) { ut++; if (!Z[i]) uh++; } }
      const couvert = mu / (mt || 1), dehors = uh / (ut || 1);
      return { couvert, dehors, ok: couvert > (memoire ? 0.7 : 0.8) && dehors < (memoire ? 0.2 : 0.25) };
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    cv.addEventListener('pointerdown', e => { if (clos) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* rien */ } cours = [pos(e)]; traits.push(cours); dessiner(); });
    cv.addEventListener('pointermove', e => { if (!cours) return; e.preventDefault(); cours.push(pos(e)); dessiner(); });
    ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { cours = null; }));
    const msg = h('p', { class: 'mt-msg', 'aria-live': 'polite' });
    const outils = h('div', { class: 'mt-outils' },
      h('button', { class: 'btn btn-light small', type: 'button', onclick: () => { if (!clos) { traits = []; msg.textContent = ''; dessiner(); } } }, 'Effacer'),
      h('button', { class: 'btn btn-dark small', type: 'button', onclick: () => {
        if (clos) return;
        if (!traits.length) { msg.textContent = memoire ? 'Écris d\'abord, même si tu hésites.' : 'Passe ton doigt sur la forme claire.'; return; }
        const n = note();
        if (n.ok) { clos = montre = true; outils.hidden = true; dessiner(); Sound.fx('good'); msg.textContent = 'Bien écrit !'; fini(true); return; }
        Sound.fx('bad');
        if (memoire) { clos = montre = true; outils.hidden = true; dessiner(); msg.textContent = 'Compare avec le modèle en vert.'; fini(false); return; }
        msg.textContent = n.couvert <= 0.8 ? 'Il manque un morceau. Pense aux points.' : 'Tu débordes. Efface et recommence doucement.';
      } }, 'Vérifier'));
    dessiner();
    if (document.fonts && document.fonts.load) document.fonts.load('700 100px "Noto Naskh Arabic"', ar).then(dessiner, () => {});
    return h('div', { class: 'mt-trace' }, cv, msg, outils);
  }

  /* ---------- Outils sur les mots ---------- */
  const lettresDe = ar => ar.match(/[^\u064B-\u0652\u0670][\u064B-\u0652\u0670]*/g) || [];
  // Syllabes simples : on rattache la lettre qui allonge et la lettre sans voyelle à ce qui précède
  function syllabes(ar) {
    const out = [];
    lettresDe(ar).forEach(g => {
      const p = out[out.length - 1];
      if (p && ((/َ$/.test(p) && g === 'ا') || (/ِ$/.test(p) && g === 'ي') || (/ُ$/.test(p) && g === 'و') || /ْ$/.test(g) || !/[\u064B-\u0651]/.test(g))) out[out.length - 1] += g;
      else out.push(g);
    });
    return out;
  }

  /* ---------- Questions ---------- */
  const deja = cles => cles.map(carte).filter(Boolean);
  // Leurres : même nature, sens et écriture différents ; les plus proches de la leçon d'abord
  function leurres(c, reserve, n, champ) {
    const out = [];
    const plat = s => String(s).replace(/\(.*?\)/g, '').trim();
    for (const x of reserve) {
      if (x.k !== c.k || x.ar === c.ar || !x[champ] || plat(x.fr) === plat(c.fr) && c.fr) continue;
      if (out.some(y => y.ar === x.ar || (x.fr && plat(y.fr) === plat(x.fr)))) continue;
      out.push(x);
      if (out.length === n) break;
    }
    return out;
  }
  // reserve : cartes connues, de la plus proche à la plus lointaine
  function reservePour(L, cle) {
    const i = L ? LECONS.indexOf(L) : LECONS.length;
    const avant = LECONS.slice(0, i).reverse().filter(x => faite(x) || !L);
    const meme = L ? cartesDe(L) : [];
    const niveau = (L ? L.niv.lecons : LECONS).flatMap(cartesDe);
    const melange = [...shuffle(meme), ...shuffle(avant.slice(0, 8).flatMap(cartesDe)), ...shuffle(niveau)];
    return deja([...new Set(melange)].filter(k => k !== cle));
  }

  const TYPES = {
    // Entendre, puis choisir l'écriture
    ecouteAr(c, res) {
      let autres;
      if (c.k === 'l') {
        const p = [...(PROCHES[c.ar] || '')], vues = res.filter(x => x.k === 'l').map(x => x.ar);
        const o = [...p.filter(x => vues.includes(x)), ...shuffle(vues), ...p].filter((x, i, t) => x !== c.ar && t.indexOf(x) === i).slice(0, 3);
        autres = o.map(x => carte('l:' + x));
      } else if (c.k === 's') {
        const ch = 'أإ'.includes(c.ar[0]) ? 'ا' : c.ar[0], dbl = c.ar.includes(SHADDA);
        const m = Object.values(MARKS).find(x => x.ar === c.ar.slice(1).replace(SHADDA, ''));
        const v = ['a', 'i', 'u'].includes(m.key) ? shuffle(['a', 'i', 'u'].filter(x => x !== m.key)).slice(0, 1) : [{ aa: 'a', ii: 'i', uu: 'u' }[m.key]];
        const o = [...(c.contraste ? [c.contraste] : []), ...v.map(x => sylAr({ ch, mark: x, shadda: dbl })), dbl ? sylAr({ ch, mark: m.key }) : null, ...[...(PROCHES[ch] || '')].map(x => sylAr({ ch: x, mark: m.key, shadda: dbl }))].filter((x, i, t) => x && x !== c.ar && t.indexOf(x) === i).slice(0, 2);
        autres = o.map(x => carte('s:' + x));
      } else autres = leurres(c, res, 2, 'ar');
      return { comp: 'ecouter', consigne: 'Écoute, puis touche ce que tu entends', son: true, auto: true, options: shuffle([c, ...autres]).map(x => ({ id: x.ar, ar: x.ar })), bonne: c.ar };
    },
    ecouteSens(c, res) {
      const a = leurres(c, res, 3, 'fr');
      return { comp: 'ecouter', consigne: 'Écoute. Qu\'est-ce que ça veut dire ?', son: true, auto: true, options: shuffle([c, ...a]).map(x => ({ id: x.ar, fr: x.fr, img: x.img })), bonne: c.ar };
    },
    // Le son n'est donné qu'après la réponse : il faut vraiment lire
    litSens(c, res) {
      const a = leurres(c, res, 3, 'fr');
      return { comp: 'lire', consigne: c.k === 'c' ? 'Que veut dire ce mot ?' : 'Lis. Qu\'est-ce que ça veut dire ?', grand: c.ar, options: shuffle([c, ...a]).map(x => ({ id: x.ar, fr: x.fr, img: x.img })), bonne: c.ar };
    },
    sensAr(c, res) {
      const a = leurres(c, res, 2, 'ar');
      return { comp: c.k === 'p' ? 'parler' : 'lire', consigne: 'Comment le dit-on en arabe ?', fr: c.fr, img: c.img, options: shuffle([c, ...a]).map(x => ({ id: x.ar, ar: x.ar, tr: c.aide ? x.tr : '' })), bonne: c.ar };
    },
    contient(c, res) {
      const a = c.ar, norm = s => s.replace(/[أإآ]/g, 'ا');
      const mots = res.filter(x => x.k === 'm'), oui = mots.find(x => x.ar.includes(a)) || mots.find(x => norm(x.ar).includes(a)), non = mots.filter(x => !norm(x.ar).includes(a)).slice(0, 2);
      if (!oui || non.length < 2) return TYPES.ecouteAr(c, res);
      return { comp: 'lire', consigne: 'Dans quel mot vois-tu cette lettre ?', grand: a, options: shuffle([oui, ...non]).map(x => ({ id: x.ar, ar: x.ar })), bonne: oui.ar, apres: oui };
    },
    ecrire(c) { return { t: 'ecrire', comp: 'ecrire', consigne: 'Écris de mémoire la lettre que tu entends', son: true, auto: true }; },
    dictee(c) {
      const g = lettresDe(c.ar), t = [];
      for (const x of shuffle(g)) for (const p of shuffle([...(PROCHES['أإآ'.includes(x[0]) ? 'ا' : x[0]] || '')])) { const y = p + x.slice(1); if (p !== 'ا' && t.length < 2 && !g.includes(y) && !t.includes(y)) t.push(y); }
      return { t: 'assemble', comp: 'ecrire', consigne: 'Dictée : écris le mot que tu entends', son: true, auto: true, morceaux: shuffle([...g, ...t]), cible: g, colle: '' };
    },
    ordre(c) {
      const g = c.ar.replace(/[؟،!]/g, '').split(/\s+/);
      return { t: 'assemble', comp: 'parler', consigne: 'Écoute et remets la phrase dans l\'ordre', fr: c.fr, son: true, auto: true, morceaux: shuffle(g), cible: g, colle: ' ' };
    },
  };
  const longueur = c => c.ar.split(/\s+/).length;
  // Plus la carte est solide (n), plus on demande de produire
  function typePour(c, n, sansLire) {
    if (sansLire) return n % 2 ? 'sensAr' : 'ecouteSens';
    if (c.k === 'l') return ['ecouteAr', 'contient', 'ecrire', 'ecouteAr', 'ecrire'][Math.min(n, 4)];
    if (c.k === 's') return 'ecouteAr';
    if (c.k === 'c') return n % 2 ? 'ecouteSens' : 'litSens';
    if (c.k === 'p') return n === 0 ? pick(['ecouteSens', 'litSens']) : longueur(c) >= 3 && Math.random() < 0.6 ? 'ordre' : pick(['sensAr', 'litSens']);
    const dict = lettresDe(c.ar).length >= 3 && lettresDe(c.ar).length <= 7;
    return n === 0 ? pick(['ecouteSens', 'litSens']) : n === 1 ? pick(['sensAr', 'litSens']) : dict ? pick(['dictee', 'dictee', 'sensAr']) : 'sensAr';
  }
  const origine = cle => LECONS.find(L => cartesDe(L).includes(cle)); // leçon qui a fait découvrir la carte
  function question(cle, L, type, extra) {
    const c = Object.assign(carte(cle), extra);
    const n = (E().cartes[cle] || { n: 0 }).n;
    const o = origine(cle);
    // Aux deux premiers niveaux, les phrases s'apprennent à l'oreille : on ne demande pas encore de les lire
    const sansLire = 'mp'.includes(c.k) && !!o && o.type === 'parler' && o.niv.n < 3 && !bilanOk(2);
    c.aide = sansLire;
    const t = type || typePour(c, n, sansLire);
    return Object.assign({ k: 'q', t: 'choix', type: t, cle, c, L }, TYPES[t](c, reservePour(L, cle)));
  }
  const exo = ([ar, fr, rep, why], L) => ({ k: 'q', t: 'choix', comp: 'parler', consigne: 'Complète la phrase', grand: ar.replace('___', ' ـــــ '), fr, options: shuffle(rep).map(x => ({ id: x, ar: x })), bonne: rep[0], why, c: { ar: ar.replace('___', rep[0]), fr }, L });
  const qcm = ([q, ...rep], L) => ({ k: 'q', t: 'choix', comp: 'ecouter', consigne: q, options: shuffle(rep).map(x => ({ id: x, fr: x })), bonne: rep[0], L });

  // Évite deux questions de suite sur la même carte
  function aerer(qs) {
    const a = shuffle(qs), out = [];
    while (a.length) { const i = Math.max(0, a.findIndex(q => !out.length || q.cle !== out[out.length - 1].cle)); out.push(a.splice(i, 1)[0]); }
    return out;
  }

  /* ---------- Construction d'une leçon ---------- */
  function etapes(L) {
    const s = [{ k: 'objectif', L }];
    const mine = new Set(cartesDe(L));
    const rappel = [...new Set([...dues(), ...shuffle(LECONS.slice(0, LECONS.indexOf(L)).filter(faite).flatMap(cartesDe))])].filter(k => !mine.has(k)).slice(0, 3);
    if (rappel.length) s.push({ k: 'titre', emoji: '⚡', titre: 'Rappel éclair', texte: 'Trois questions sur ce que tu as déjà vu. C\'est ce qui fait retenir.' }, ...rappel.map(k => question(k, null)));
    const Q = (cle, type, extra) => question(cle, L, type, extra);
    const lettres = L.lettres || [], mots = L.mots || [], phrases = L.phrases || [];

    lettres.forEach(l => s.push({ k: 'lettre', l }, { k: 'ecrire', ar: l }));
    if (lettres.length > 1) s.push(...lettres.map(l => Q('l:' + l, 'ecouteAr')));
    (L.signes || []).forEach(x => s.push({ k: 'signe', S: MET_SIGNES[x] }));
    (L.contrastes || []).forEach(([a, b]) => { const p = Math.random() < 0.5 ? [a, b] : [b, a]; s.push(Q('s:' + p[0], 'ecouteAr', { contraste: p[1] })); });

    if (L.type === 'lire') {
      mots.forEach(m => s.push({ k: 'lis', c: carte('m:' + m) }));
      if (mots.length) s.push({ k: 'ecrire', ar: mots[0], mot: true });
      s.push({ k: 'titre', emoji: '🎯', titre: 'À toi de jouer', texte: 'Le quiz mélange tout. Une erreur ? La question revient un peu plus loin.' });
      const fin = [];
      mots.forEach((m, i) => { fin.push(Q('m:' + m, i % 2 ? 'ecouteSens' : 'litSens')); if (lettresDe(m).length >= 3) fin.push(Q('m:' + m, i % 3 === 2 ? 'sensAr' : 'dictee')); });
      lettres.forEach(l => fin.push(Q('l:' + l, 'ecrire'), Q('l:' + l, 'contient')));
      (L.contrastes || []).slice(0, 2).forEach(p => fin.push(Q('s:' + p[1], 'ecouteAr', { contraste: p[0] })));
      s.push(...aerer(fin));
    } else if (L.type === 'parler') {
      mots.forEach(m => s.push({ k: 'mot', c: carte('m:' + m), L }));
      if (mots.length) s.push(...aerer(shuffle(mots).slice(0, 3).map(m => Q('m:' + m, 'ecouteSens'))));
      phrases.forEach((p, i) => {
        s.push({ k: 'phrase', c: carte('p:' + p), L });
        if (i % 3 === 2 || i === phrases.length - 1) s.push(...phrases.slice(i - i % 3, i + 1).slice(-2).map(x => Q('p:' + x, 'ecouteSens')));
      });
      if (L.regle) s.push({ k: 'regle', R: L.regle }, ...L.regle.exos.map(x => exo(x, L)));
      if (L.texte) {
        const T = MET_TEXTES[L.texte];
        s.push({ k: 'texte', T }, ...T.qcm.map(x => qcm(x, L)));
        if (!T.histoire) s.push({ k: 'role', T });
        else s.push({ k: 'raconte', T });
      }
      s.push({ k: 'titre', emoji: '🎯', titre: 'À toi de jouer', texte: 'On mélange tout. Une erreur ? La question revient un peu plus loin.' });
      const fin = phrases.map((p, i) => Q('p:' + p, longueur(carte('p:' + p)) >= 3 && i % 2 === 0 && L.niv.n > 1 ? 'ordre' : L.niv.n < 3 ? 'sensAr' : pick(['litSens', 'sensAr'])));
      shuffle(mots).slice(0, 4).forEach(m => fin.push(Q('m:' + m, L.niv.n < 3 ? 'ecouteSens' : 'sensAr')));
      s.push(...aerer(fin));
    } else {
      const cles = motsVersets(L);
      L.versets.forEach(v => {
        s.push({ k: 'verset', v });
        s.push(...shuffle(cles.filter(k => k.startsWith('c:' + v + ':'))).slice(0, 3).map(k => Q(k, 'litSens')));
      });
      s.push({ k: 'titre', emoji: '🎯', titre: 'Tout le passage', texte: 'Les mots reviennent dans le désordre.' });
      s.push(...aerer(shuffle(cles).slice(0, 12).map((k, i) => Q(k, i % 3 === 2 ? 'ecouteSens' : 'litSens'))));
      s.push({ k: 'recite', L });
    }
    return s;
  }
  const minutes = L => Math.max(5, Math.round(((L.lettres || []).length * 80 + (L.mots || []).length * 38 + (L.phrases || []).length * 42 + (L.versets || []).length * 70 + (L.regle ? 80 : 0) + (L.texte ? 130 : 0)) / 60));

  /* ---------- Séance ---------- */
  let run = null;
  function lancer(r) { run = Object.assign({ i: 0, bon: 0, tot: 0, vus: new Set(), rates: new Set(), retours: {}, compo: {} }, r); montrer(); }
  function suivant() { if (!run) return; run.i += 1; montrer(); }
  // Première réponse : elle compte. Une erreur remet la question plus loin, deux fois au plus.
  function resultat(q, ok) {
    const id = q.cle || q.consigne + (q.grand || '');
    const premier = !run.vus.has(id + (q.type || ''));
    run.vus.add(id + (q.type || ''));
    mesurer(q.comp, ok);
    if (premier && !q.retour) {
      run.tot += 1; if (ok) run.bon += 1;
      const x = run.compo[q.comp] = run.compo[q.comp] || [0, 0]; x[1] += 1; if (ok) x[0] += 1;
    }
    if (!ok) { run.rates.add(q.cle || ''); if (q.L) (run.aRevoir = run.aRevoir || new Set()).add(q.L.id); }
    // Révision : la première réponse à chaque carte fixe la date du prochain rappel
    if (run.mode !== 'bilan' && q.cle && !q.retour && E().cartes[q.cle] && !(run.mode === 'lecon' && run.miennes.has(q.cle))) noter(q.cle, ok);
    if (!ok && run.mode !== 'bilan' && (run.retours[id] || 0) < 2) {
      run.retours[id] = (run.retours[id] || 0) + 1;
      const r = q.cle ? question(q.cle, q.L, q.type, q.c.contraste ? { contraste: q.c.contraste } : null) : Object.assign({}, q, { options: shuffle(q.options) });
      r.retour = true;
      run.steps.splice(Math.min(run.i + 4, run.steps.length), 0, r);
    }
  }

  function montrer() {
    jeton += 1; Sound.stop(); couperMicro();
    const app = $('#app');
    app.replaceChildren();
    document.body.classList.add('quiz-on');
    if (run.i >= run.steps.length) { document.body.classList.remove('quiz-on'); return run.fin(); }
    const s = run.steps[run.i];
    const pied = h('div', { class: 'mt-pied' });
    const corps = h('div', { class: 'mt-corps' });
    put(app, h('div', { class: 'mt-page', style: { '--c': run.color } },
      h('header', { class: 'mt-haut' },
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Quitter la séance', onclick: () => go('#/methode'), html: ICON.close }),
        h('div', { class: 'mt-barre', role: 'progressbar', 'aria-label': 'Avancement', 'aria-valuemin': 0, 'aria-valuemax': run.steps.length, 'aria-valuenow': run.i }, h('i', { style: { width: (100 * run.i / run.steps.length) + '%' } })),
        h('span', { class: 'mt-compte' }, (run.steps.length - run.i) + '')),
      corps, pied));
    ECRANS[s.k](s, corps, pied);
    typo(app);
    window.scrollTo(0, 0);
  }
  const continuer = (pied, texte = 'Continuer', f = suivant) => { const b = h('button', { class: 'btn btn-primary mt-go', type: 'button', onclick: f }, texte); pied.replaceChildren(b); return b; };
  const tetiere = (emoji, texte) => h('p', { class: 'mt-tete' }, h('span', { 'aria-hidden': 'true' }, emoji), texte);
  // Espaces insécables du français, et lettres arabes citées dans une phrase française gardées dans l'ordre
  function typo(racine) {
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (n.parentElement.closest('[lang="ar"]')) continue;
      const t = n.data.replace(/ ([?!:;%»])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/([\u0600-\u06FF])(?=[\s\u00A0]*[.,;:=)(])/g, '$1\u200E');
      if (t !== n.data) n.data = t;
    }
  }
  const arabe = (t, cls = '') => h('div', { class: 'mt-ar ' + cls, lang: 'ar', dir: 'rtl' }, t);
  // La phonétique est une aide : visible au début du parcours, puis sur demande
  function phon(tr, visible) {
    if (!tr) return null;
    if (visible) return h('p', { class: 'mt-tr' }, tr);
    return h('button', { class: 'mt-aide', type: 'button', onclick: e => e.currentTarget.replaceWith(h('p', { class: 'mt-tr' }, tr)) }, 'Voir la phonétique');
  }

  const ECRANS = {
    objectif({ L }, corps, pied) {
      put(corps, h('div', { class: 'mt-obj' },
        h('span', { class: 'mt-puce' }, 'Niveau ' + L.niv.n + ' · leçon ' + L.id.split('-')[1]),
        h('h1', null, L.titre),
        h('p', { class: 'mt-but' }, h('b', null, 'À la fin : '), L.but.charAt(0).toLowerCase() + L.but.slice(1)),
        (L.lettres || []).length ? h('div', { class: 'mt-apercu', lang: 'ar', dir: 'rtl' }, L.lettres.map(l => h('span', null, l)))
          : h('div', { class: 'mt-apercu' }, h('span', { lang: 'ar' }, L.type === 'coran' ? '📖' : (L.texte ? MET_TEXTES[L.texte].emoji : L.phrases ? C.phrase(L.phrases[0]).img : '🔤'))),
        h('ol', { class: 'mt-boucle' }, (L.type === 'lire' ? ['Voir', 'Écrire', 'Lire', 'Quiz'] : L.type === 'parler' ? ['Écouter', 'Répéter', 'Comprendre', 'Quiz'] : ['Écouter', 'Comprendre', 'Quiz', 'Réciter']).map(x => h('li', null, x))),
        h('p', { class: 'muted' }, 'Environ ' + minutes(L) + ' min · monte le son')));
      continuer(pied, 'C\'est parti');
    },
    titre(s, corps, pied) {
      put(corps, h('div', { class: 'mt-inter' }, h('div', { class: 'mt-emo' }, s.emoji), h('h2', null, s.titre), h('p', null, s.texte)));
      continuer(pied);
    },
    lettre({ l }, corps, pied) {
      const L = LETTERS[l], f = AlphabetFormes.forms(l), c = carte('l:' + l);
      const connus = ['a', 'i', 'u'].filter(m => LECONS.slice(0, LECONS.indexOf(run.L) + 1).some(x => (x.signes || []).includes(m)));
      put(corps, tetiere('👀', 'Une nouvelle lettre'),
        h('div', { class: 'mt-carte' }, arabe(l, 'xl'), h('h2', { class: 'mt-nom' }, L.name), duoSon(c)),
        h('div', { class: 'mt-duo' },
          h('div', { class: 'mt-bouche', html: mouthSVG(L.zone, L.color) }),
          h('p', null, h('b', null, ZONES[L.zone].label + '. '), L.tip)),
        h('div', { class: 'mt-formes', dir: 'rtl' }, [['Seule', f.isole], ['Début', f.debut], ['Milieu', f.milieu], ['Fin', f.fin]].map(([n, x]) => h('span', { class: x ? '' : 'na' }, h('b', { lang: 'ar' }, x || '—'), h('small', { dir: 'ltr' }, n)))),
        h('div', { class: 'mt-syl', dir: 'rtl' }, connus.map(m => { const y = sylAr({ ch: l, mark: m }); return h('button', { type: 'button', onclick: () => lire(carte('s:' + y)) }, h('b', { lang: 'ar' }, y), h('small', { dir: 'ltr' }, trSyl(y))); })));
      lire(c); continuer(pied, 'Je l\'écris');
    },
    ecrire({ ar, mot }, corps, pied) {
      put(corps, tetiere('✍️', mot ? 'Écris le mot, de droite à gauche' : 'Repasse sur la lettre, points à la fin'), btnSon(mot ? carte('m:' + ar) : carte('l:' + ar), { petit: true }),
        trace(ar, false, () => { mesurer(null, true); continuer(pied); }));
      put(pied, h('button', { class: 'mt-passe', type: 'button', onclick: suivant }, 'Passer'));
    },
    signe({ S }, corps, pied) {
      put(corps, tetiere('💡', 'Un nouveau signe'),
        h('div', { class: 'mt-carte' }, arabe((/^[\u0621-\u064A]/.test(S.signe) ? '' : 'ـ') + S.signe, 'xl'), h('h2', { class: 'mt-nom', lang: 'fr' }, S.titre), h('p', { class: 'mt-expl' }, S.texte)),
        h('div', { class: 'mt-exs' }, S.ex.map(([ar, tr, n]) => h('button', { type: 'button', onclick: () => lire({ ar }) }, h('b', { lang: 'ar', dir: 'rtl' }, ar), h('span', null, h('i', null, tr), h('small', null, n)), icon('sound')))));
      continuer(pied);
    },
    // Lire avant d'entendre : c'est l'effort de lecture qui apprend
    lis({ c }, corps, pied) {
      const bas = h('div', { class: 'mt-bas' });
      put(corps, tetiere('🗣️', 'Lis à voix haute, puis vérifie'), h('div', { class: 'mt-carte' }, arabe(c.ar, 'xl'), bas), micro(c));
      continuer(pied, 'J\'ai lu, je vérifie', () => {
        lire(c);
        put(bas, h('div', { class: 'mt-dec', dir: 'rtl' }, syllabes(c.ar).map(x => h('span', { lang: 'ar' }, x))), h('p', { class: 'mt-tr' }, c.tr), h('p', { class: 'mt-fr' }, c.img + ' ' + c.fr), duoSon(c));
        const vote = (n) => { mesurer('lire', n > 0); if (n === 0) { run.rates.add(c.cle); if (!run.steps[run.i].retour) run.steps.splice(Math.min(run.i + 3, run.steps.length), 0, { k: 'lis', c, retour: true }); } suivant(); };
        pied.replaceChildren(h('div', { class: 'mt-votes' }, h('button', { type: 'button', class: 'v0', onclick: () => vote(0) }, 'Raté'), h('button', { type: 'button', class: 'v1', onclick: () => vote(1) }, 'Hésité'), h('button', { type: 'button', class: 'v2', onclick: () => vote(2) }, 'Lu !')));
      });
    },
    mot({ c, L }, corps, pied) {
      put(corps, tetiere('👂', 'Écoute, puis répète'), h('div', { class: 'mt-carte' }, h('div', { class: 'mt-emo' }, c.img), arabe(c.ar, 'l'), phon(c.tr, L.niv.n < 3), h('p', { class: 'mt-fr' }, c.fr), duoSon(c)), micro(c));
      lire(c); continuer(pied);
    },
    phrase({ c, L }, corps, pied) {
      put(corps, tetiere('👂', 'Écoute, puis répète à voix haute'), h('div', { class: 'mt-carte' }, h('div', { class: 'mt-emo' }, c.img), arabe(c.ar, 'm'), phon(c.tr, L.niv.n < 3), h('p', { class: 'mt-fr' }, c.fr), duoSon(c)), micro(c));
      lire(c); continuer(pied);
    },
    regle({ R }, corps, pied) {
      put(corps, tetiere('💡', 'La règle'), h('div', { class: 'mt-carte gauche' }, h('h2', { class: 'mt-nom' }, R.titre), h('p', { class: 'mt-expl' }, R.texte)),
        h('div', { class: 'mt-exs' }, R.ex.map(id => { const p = C.phrase(id); return h('button', { type: 'button', onclick: () => lire(p) }, h('b', { lang: 'ar', dir: 'rtl' }, p.ar), h('span', null, h('small', null, p.fr)), icon('sound')); })));
      continuer(pied, 'Je m\'entraîne');
    },
    texte({ T }, corps, pied) {
      const voix = { A: 'homme', B: 'femme' };
      const lignes = T.lignes.map(([q, id]) => {
        const p = C.phrase(id), fr = h('span', { class: 'mt-lfr', hidden: true }, p.fr);
        const el = h('button', { type: 'button', class: 'mt-ligne ' + q, onclick: () => { fr.hidden = false; lire(p, { voix: voix[q] }); } }, T.histoire ? h('span', { class: 'mt-limg' }, p.img) : null, h('span', { class: 'mt-ltx' }, h('b', { lang: 'ar', dir: 'rtl' }, p.ar), fr));
        return { el, p, q, fr };
      });
      const tout = async () => {
        const j = ++jeton;
        for (const l of lignes) {
          lignes.forEach(x => x.el.classList.toggle('on', x === l));
          l.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          await lire(l.p, { voix: voix[l.q] }); await sleep(450);
          if (j !== jeton) return;
        }
        lignes.forEach(x => x.el.classList.remove('on'));
      };
      const montreFr = h('button', { class: 'btn btn-light small', type: 'button', onclick: () => { const v = lignes.some(l => l.fr.hidden); lignes.forEach(l => { l.fr.hidden = !v; }); montreFr.textContent = v ? 'Cacher le français' : 'Voir le français'; } }, 'Voir le français');
      put(corps, tetiere(T.emoji, T.histoire ? 'Histoire' : 'Dialogue'), h('h2', { class: 'mt-nom centre' }, T.titre), h('p', { class: 'mt-scene' }, T.scene),
        h('div', { class: 'mt-outils' }, h('button', { class: 'btn btn-dark small', type: 'button', onclick: tout }, '▶ Tout écouter'), montreFr), h('div', { class: 'mt-lignes' }, lignes.map(l => l.el)),
        h('p', { class: 'muted centre' }, 'Écoute une fois sans traduire. Puis touche une ligne.'));
      continuer(pied, 'J\'ai compris');
    },
    // Jeu de rôle : l'app dit une réplique, l'élève dit la suivante
    role({ T }, corps, pied) {
      let moi = null, i = 0;
      const zone = h('div', { class: 'mt-bas' });
      const avancer = async () => {
        const j = ++jeton;
        while (i < T.lignes.length && T.lignes[i][0] !== moi) {
          const p = C.phrase(T.lignes[i][1]); i += 1;
          zone.replaceChildren(h('div', { class: 'mt-carte' }, h('p', { class: 'mt-qui' }, 'On te dit'), arabe(p.ar, 'm'), btnSon(p, { voix: moi === 'A' ? 'femme' : 'homme' })));
          pied.replaceChildren();
          await lire(p, { voix: moi === 'A' ? 'femme' : 'homme' }); await sleep(500);
          if (j !== jeton) return;
        }
        if (i >= T.lignes.length) { zone.replaceChildren(h('div', { class: 'mt-inter' }, h('div', { class: 'mt-emo' }, '👏'), h('h2', null, 'Tu as tenu la conversation'))); Sound.fx('win'); return continuer(pied); }
        const p = C.phrase(T.lignes[i][1]); i += 1;
        const rep = h('div', { class: 'mt-bas' });
        zone.replaceChildren(h('div', { class: 'mt-carte moi' }, h('p', { class: 'mt-qui' }, 'À toi, dis-le en arabe'), h('p', { class: 'mt-dis' }, p.img + ' ' + p.fr), rep));
        continuer(pied, 'Vérifier', () => { put(rep, arabe(p.ar, 'm'), h('p', { class: 'mt-tr' }, p.tr)); lire(p, { voix: moi === 'A' ? 'homme' : 'femme' }); mesurer(null, true); continuer(pied, 'La suite', avancer); });
      };
      put(corps, tetiere('🎭', 'Joue la scène'), zone);
      put(zone, h('div', { class: 'mt-inter' }, h('h2', null, 'Choisis ton rôle'), h('p', null, 'L\'app joue l\'autre personne. Tu réponds à voix haute.')));
      put(pied, h('div', { class: 'mt-votes' }, [['A', '👨 L\'homme'], ['B', '👩 La femme']].map(([r, t]) => h('button', { type: 'button', class: 'v1', onclick: () => { moi = r; avancer(); } }, t))));
    },
    // Raconter : à partir des images seules, on redit l'histoire
    raconte({ T }, corps, pied) {
      put(corps, tetiere('🎬', 'Raconte l\'histoire avec les images'), h('p', { class: 'mt-scene' }, 'Dis une phrase en arabe par image, puis touche-la pour vérifier.'),
        h('div', { class: 'mt-images' }, T.lignes.map(([, id], n) => { const p = C.phrase(id); const b = h('button', { type: 'button', onclick: () => { b.classList.add('vu'); b.replaceChildren(h('span', { class: 'mt-emo' }, p.img), h('b', { lang: 'ar', dir: 'rtl' }, p.ar)); lire(p); } }, h('span', { class: 'mt-emo' }, p.img), h('small', null, n + 1)); return b; })));
      continuer(pied, 'C\'est raconté', () => { mesurer(null, true); suivant(); });
    },
    verset({ v }, corps, pied) {
      const V = MET_VERSETS[v], [s, a] = v.split(':').map(Number), vu = new Set();
      const compte = h('p', { class: 'muted centre' }, 'Touche chaque mot pour découvrir son sens.');
      const tuiles = V.m.map(([ar, fr], i) => { const t = h('button', { type: 'button', class: 'mt-tuile', onclick: () => { t.classList.add('vu'); t.lastChild.textContent = fr; vu.add(i); lire({ url: urlMot(s, a, i + 1) }); if (vu.size === V.m.length) { compte.textContent = '« ' + V.v + ' »'; compte.className = 'mt-sensv'; } } }, h('b', { lang: 'ar' }, ar), h('small', { dir: 'ltr' }, '?')); return t; });
      put(corps, tetiere('📖', 'Sourate ' + s + ', verset ' + a), h('div', { class: 'mt-carte' }, h('div', { class: 'mt-tuiles', dir: 'rtl' }, tuiles), h('div', { class: 'mt-sons' }, h('button', { class: 'btn btn-dark small', type: 'button', onclick: () => lire({ url: urlVerset(s, a) }) }, '▶ Écouter le verset'))), compte);
      continuer(pied);
    },
    recite({ L }, corps, pied) {
      put(corps, tetiere('🤲', 'Récite en pensant au sens'), h('div', { class: 'mt-lignes' }, L.versets.map(k => { const V = MET_VERSETS[k], [s, a] = k.split(':').map(Number), fr = h('span', { class: 'mt-lfr', hidden: true }, V.v); return h('button', { type: 'button', class: 'mt-ligne N', onclick: () => { fr.hidden = false; lire({ url: urlVerset(s, a) }); } }, h('span', { class: 'mt-ltx' }, h('b', { lang: 'ar', dir: 'rtl' }, V.m.map(m => m[0]).join(' ')), fr)); })),
        h('p', { class: 'muted centre' }, 'Touche un verset pour l\'écouter et revoir son sens. Traduction : Muhammad Hamidullah.'));
      continuer(pied, 'Terminer');
    },

    q(q, corps, pied) {
      put(corps, tetiere(q.retour ? '🔁' : (COMP[q.comp] || ['🎯'])[0], q.consigne));
      if (q.son) put(corps, h('div', { class: 'mt-ecoute' }, duoSon(q.c)));
      if (q.grand) put(corps, arabe(q.grand, q.grand.length > 9 ? 'm' : 'xl'));
      if (q.fr) put(corps, h('p', { class: 'mt-dis' }, (q.img ? q.img + ' ' : '') + q.fr));
      const fini = (ok) => {
        run.attente = null;
        Sound.fx(ok ? 'good' : 'bad');
        resultat(q, ok);
        const c = q.apres || q.c;
        pied.replaceChildren();
        put(pied, h('div', { class: 'mt-retour ' + (ok ? 'ok' : 'ko'), role: 'status' },
          h('div', null, h('b', null, ok ? pick(['Oui !', 'Bravo !', 'Exact !', 'Bien joué !']) : 'Pas encore'),
            c ? h('p', null, h('span', { lang: 'ar', dir: 'rtl', class: 'mt-rar' }, c.ar), [c.tr, c.fr].filter(Boolean).join(' · ')) : (!ok ? h('p', null, q.bonne) : null),
            q.why ? h('p', { class: 'mt-why' }, q.why) : null),
          c && c.ar ? btnSon(c, { petit: true }) : null));
        const b = h('button', { class: 'btn mt-go ' + (ok ? 'btn-primary' : 'btn-dark'), type: 'button', onclick: suivant }, 'Continuer');
        put(pied, b); b.focus({ preventScroll: true }); typo(pied);
        if (c && c.ar && !q.auto) setTimeout(((j) => () => { if (j === jeton) lire(c); })(jeton), 350);
      };
      if (q.t === 'choix') {
        const ar = q.options[0].ar, court = ar && q.options.every(o => o.ar.length < 11 && !o.tr);
        const btns = q.options.map((o, i) => h('button', { type: 'button', class: 'mt-opt' + (o.ar ? ' ar' : ''), lang: o.ar ? 'ar' : null, dir: o.ar ? 'rtl' : null, onclick: () => {
          if (!run.attente) return;
          const ok = o.id === q.bonne;
          btns.forEach((b, k) => { b.disabled = true; if (q.options[k].id === q.bonne) b.classList.add('ok'); });
          if (!ok) btns[i].classList.add('ko');
          fini(ok);
        } }, o.img ? h('span', { class: 'mt-oimg', 'aria-hidden': 'true' }, o.img) : null, o.ar || o.fr, o.tr ? h('small', { dir: 'ltr', lang: 'fr' }, o.tr) : null));
        put(corps, h('div', { class: 'mt-opts' + (court ? ' court n' + q.options.length : '') }, btns));
        run.attente = { choisir: n => btns[n] && btns[n].click(), c: q.son ? q.c : null };
      } else if (q.t === 'ecrire') {
        put(corps, trace(q.c.ar, true, fini));
        run.attente = { c: q.c };
      } else {
        const pris = [];
        const lig = h('div', { class: 'mt-lig' + (q.colle ? ' phrase' : ''), dir: 'rtl', lang: 'ar', 'aria-live': 'polite' });
        const verif = h('button', { class: 'btn btn-primary mt-go', type: 'button', disabled: true, onclick: () => {
          const ok = pris.map(i => q.morceaux[i]).join(q.colle) === q.cible.join(q.colle);
          lig.classList.add(ok ? 'ok' : 'ko'); tuiles.forEach(t => { t.disabled = true; }); eff.disabled = true; fini(ok);
        } }, 'Vérifier');
        const maj = () => { lig.textContent = pris.map(i => q.morceaux[i]).join(q.colle) || ' '; tuiles.forEach((t, i) => t.classList.toggle('pris', pris.includes(i))); verif.disabled = !pris.length; eff.disabled = !pris.length; };
        const tuiles = q.morceaux.map((m, i) => h('button', { type: 'button', class: 'mt-morceau', lang: 'ar', onclick: () => { const k = pris.indexOf(i); if (k >= 0) pris.splice(k, 1); else pris.push(i); Sound.fx('pop'); maj(); } }, m));
        const eff = h('button', { class: 'mt-passe', type: 'button', onclick: () => { pris.pop(); maj(); } }, '⌫ Effacer');
        put(corps, lig, h('div', { class: 'mt-morceaux', dir: 'rtl' }, tuiles), eff);
        put(pied, verif); maj();
        run.attente = { c: q.c, effacer: () => { pris.pop(); maj(); }, valider: () => { if (!verif.disabled) verif.click(); } };
      }
      if (q.auto) lire(q.c);
    },
  };

  /* ---------- Fins de séance ---------- */
  function ecranFin({ emoji, titre, sous, blocs, boutons, color }) {
    const app = $('#app');
    app.replaceChildren();
    put(app, h('div', { class: 'mt-page fin', style: { '--c': color || '#6C4CF5' } }, h('div', { class: 'mt-emo grand' }, emoji), h('h1', { class: 'section-title' }, titre), sous ? h('p', { class: 'section-sub' }, sous) : null, blocs, h('div', { class: 'mt-finb' }, boutons)));
    typo(app);
    window.scrollTo(0, 0);
  }
  const lien = (href, t, cls = 'btn-primary') => h('a', { class: 'btn ' + cls + ' wide', href }, t);
  const barres = compo => h('div', { class: 'mt-comp' }, Object.entries(COMP).filter(([k]) => compo[k] && compo[k][1]).map(([k, [e, t]]) => { const p = Math.round(100 * compo[k][0] / compo[k][1]); return h('div', null, h('span', null, e + ' ' + t), h('i', null, h('b', { style: { width: p + '%' } })), h('em', null, p + ' %')); }));

  function jouerLecon(L) {
    precharger(fichiersDe(L));
    lancer({ mode: 'lecon', L, color: L.niv.color, miennes: new Set(cartesDe(L)), steps: etapes(L), fin: () => {
      const score = run.tot ? run.bon / run.tot : 1, etoiles = score >= 0.9 ? 3 : score >= 0.7 ? 2 : 1;
      const st = E(), cartes = Object.assign({}, st.cartes), avant = faite(L);
      let neuves = 0;
      cartesDe(L).forEach(k => { if (!cartes[k]) { neuves++; cartes[k] = { n: 0, rate: run.rates.has(k) ? 1 : 0, due: dansJours(1), vu: Date.now() }; } else if (run.rates.has(k)) cartes[k] = Object.assign({}, cartes[k], { due: Math.min(cartes[k].due, dansJours(1)) }); });
      garder({ cartes, lecons: Object.assign({}, st.lecons, { [L.id]: { e: Math.max(etoiles, (st.lecons[L.id] || {}).e || 0), le: Date.now() } }) });
      // Le reste d'Iqra profite de la leçon : lettres connues et mots vus
      const now = Date.now(), lettres = Object.assign({}, Store.state.lettres), vus = Object.assign({}, Store.state.vocabSeen);
      (L.lettres || []).forEach(l => { lettres[l] = lettres[l] || now; }); (L.mots || []).forEach(m => { vus[m] = 1; });
      Store.set({ lettres, vocabSeen: vus });
      confetti(); Sound.fx('win');
      const n = suite();
      ecranFin({ emoji: '⭐'.repeat(etoiles), titre: score >= 0.7 ? 'Leçon réussie' : 'Leçon terminée', sous: run.bon + ' bonnes réponses du premier coup sur ' + run.tot, color: L.niv.color,
        blocs: [h('section', { class: 'mt-ess' }, h('h2', null, 'L\'essentiel'), h('ul', null, L.ess.map(x => h('li', null, x)))),
          !avant && neuves ? h('p', { class: 'mt-rappel' }, '🔁 ' + neuves + ' cartes ajoutées à ta révision. Premier rappel demain.') : null, Cours.pourLecon(L.id)],
        boutons: [n ? lien(n.href, n.L ? 'Leçon suivante' : 'Passer le bilan') : null, lien('#/methode', 'Mon parcours', 'btn-light')] });
    } });
  }
  function jouerRevision(cles, titre) {
    if (!cles.length) return ecranFin({ emoji: '🌿', titre: 'Rien à revoir', sous: 'Tes cartes reviendront le jour où tu risques de les oublier.', blocs: null, boutons: [lien('#/methode', 'Mon parcours')] });
    const color = '#0B7A69', nb = cles.length;
    lancer({ mode: 'revision', color, steps: aerer(cles.map(k => question(k, null))), fin: () => {
      const reste = dues().length;
      if (run.bon === run.tot) confetti();
      Sound.fx('win');
      ecranFin({ emoji: '🔁', titre, sous: run.bon + ' sur ' + run.tot + ' du premier coup', color,
        blocs: [barres(run.compo), h('p', { class: 'mt-rappel' }, nb - [...run.rates].filter(Boolean).length > 0 ? 'Ce que tu sais reviendra plus tard, ce que tu as raté reviendra demain.' : 'On reprend tout demain, c\'est normal au début.')],
        boutons: [reste ? h('button', { class: 'btn btn-primary wide', type: 'button', onclick: () => jouerRevision(dues().slice(0, PAR_SEANCE), titre) }, 'Encore ' + Math.min(reste, PAR_SEANCE)) : null, lien('#/methode', 'Mon parcours', reste ? 'btn-light' : 'btn-primary')] });
    } });
  }
  function jouerBilan(N) {
    // 18 questions, réparties sur toutes les leçons du niveau
    const parLecon = N.lecons.map(L => shuffle(cartesDe(L).filter(k => k[0] !== 's')).map(k => ({ k, L })));
    const choix = [];
    for (let i = 0; choix.length < 18 && i < 12; i++) parLecon.forEach(p => { if (p[i] && choix.length < 18) choix.push(p[i]); });
    const exs = shuffle(N.lecons.flatMap(L => L.regle ? L.regle.exos.map(x => exo(x, L)) : [])).slice(0, 5);
    const types = { l: ['ecouteAr', 'ecrire'], m: ['litSens', 'dictee', 'ecouteSens', 'sensAr'], p: ['litSens', 'ordre', 'sensAr'], c: ['litSens', 'ecouteSens'] };
    const qs = choix.slice(0, 18 - exs.length).map(({ k, L }, i) => {
      const c = carte(k); let t = types[k[0]][i % types[k[0]].length];
      if (t === 'dictee' && (lettresDe(c.ar).length < 3 || L.type !== 'lire')) t = 'litSens';
      if (t === 'ordre' && (longueur(c) < 3 || N.n === 1)) t = 'sensAr';
      if (k[0] === 'p' && N.n < 3) t = t === 'litSens' ? 'ecouteSens' : t;
      if (k[0] === 'm' && N.n < 3 && L.type === 'parler' && t === 'litSens') t = 'ecouteSens';
      return question(k, L, t);
    });
    lancer({ mode: 'bilan', color: N.color, steps: [{ k: 'titre', emoji: '🏁', titre: 'Bilan du niveau ' + N.n, texte: '18 questions, sans aide. 80 % pour valider le niveau.' }, ...aerer([...qs, ...exs])], fin: () => {
      const score = run.tot ? run.bon / run.tot : 0, ok = score >= REUSSITE, st = E();
      const bilans = Object.assign({}, st.bilans);
      if (score > ((bilans[N.n] || {}).score || 0) || !bilans[N.n]) bilans[N.n] = { score, le: Date.now() };
      const patch = { bilans };
      if (ok) { // niveau acquis, même passé d'emblée : ses cartes entrent en révision à un rythme large
        patch.lecons = Object.assign({}, st.lecons); patch.cartes = Object.assign({}, st.cartes);
        N.lecons.forEach(L => { if (!patch.lecons[L.id]) patch.lecons[L.id] = { e: 2, le: Date.now(), bilan: 1 }; cartesDe(L).forEach((k, i) => { if (!patch.cartes[k]) patch.cartes[k] = { n: 2, rate: run.rates.has(k) ? 1 : 0, due: run.rates.has(k) ? dansJours(1) : dansJours(4 + i % 6), vu: Date.now() }; }); });
      }
      garder(patch);
      if (ok) { confetti(); Sound.fx('win'); }
      const n = MET_NIVEAUX[N.n], revoir = [...(run.aRevoir || [])].map(lecon);
      ecranFin({ emoji: ok ? '🏆' : '💪', titre: ok ? 'Niveau ' + N.n + ' validé' : 'Presque', sous: Math.round(score * 100) + ' %' + (ok ? '' : ' · il faut 80 %'), color: N.color,
        blocs: [barres(run.compo), revoir.length ? h('section', { class: 'mt-ess' }, h('h2', null, 'À revoir en priorité'), h('ul', null, revoir.slice(0, 4).map(L => h('li', null, ouverte(L) ? h('a', { href: '#/methode/lecon/' + L.id }, L.titre) : L.titre)))) : null],
        boutons: [ok && n ? lien('#/methode/lecon/' + n.lecons[0].id, 'Niveau ' + n.n + ' : ' + n.titre) : null, ok ? null : h('button', { class: 'btn btn-primary wide', type: 'button', onclick: () => jouerBilan(N) }, 'Réessayer'), lien('#/methode', 'Mon parcours', 'btn-light')] });
    } });
  }

  /* ---------- Page du parcours ---------- */
  const semaine = () => { const j = E().jours; return h('div', { class: 'mt-sem', 'aria-label': 'Tes sept derniers jours' }, [6, 5, 4, 3, 2, 1, 0].map(i => { const d = veille(i); return h('span', { class: (j[cleJour(d)] ? 'on' : '') + (i ? '' : ' auj') }, h('i', null, j[cleJour(d)] ? '✓' : ''), h('small', null, 'DLMMJVS'[d.getDay()])); })); };
  function aujourdhui(accueil) {
    const n = suite(), d = dues().length, st = E(), debut = !Object.keys(st.lecons).length, sr = serie();
    const nom = Store.state.profile && Store.state.profile.name;
    return h('section', { class: 'mt-auj', style: { '--c': n ? n.N.color : '#8A5A00' } },
      h('div', { class: 'mt-aujh' }, h('div', null, h('small', null, accueil ? 'La méthode' : 'Aujourd\'hui'), h('h2', null, debut ? (nom ? nom + ', lis ton premier mot en 5 minutes' : 'Lis ton premier mot en 5 minutes') : n ? n.titre : 'Parcours terminé')),
        sr ? h('span', { class: 'mt-serie' }, '🔥 ' + sr + (sr > 1 ? ' jours' : ' jour')) : null),
      n && n.L && !debut ? h('p', null, n.L.but) : debut ? h('p', null, 'Lire, écrire, écouter, parler : une seule route, une leçon à la fois.') : null,
      h('div', { class: 'mt-act' },
        d ? h('a', { class: 'btn mt-blanc', href: '#/methode/revision' }, '🔁 Réviser ' + Math.min(d, PAR_SEANCE) + (d > 1 ? ' cartes' : ' carte')) : null,
        n ? h('a', { class: 'btn ' + (d ? 'mt-vide' : 'mt-blanc'), href: n.href }, debut ? 'Commencer' : n.L ? 'Leçon ' + n.L.id.replace('-', '.') : 'Passer le bilan', icon('arrowR')) : null),
      accueil ? h('div', { class: 'mt-liens' }, h('a', { class: 'mt-tout', href: '#/methode' }, 'Tout le parcours'), h('a', { class: 'mt-tout', href: '#/cours' }, 'Mes cours en ligne')) : semaine());
  }
  // L'alphabet en petits groupes : chaque groupe est une leçon, ses lettres se colorent une fois apprises
  function alphabet(cur) {
    const groupes = LECONS.filter(L => (L.lettres || []).length), cartes = E().cartes;
    // Apprise ici ou dans les 16 étapes (défi réussi)
    const su = l => !!cartes['l:' + l] || STEPS.some(s => (s.letters || []).includes(l) && Store.defiDone(s.n));
    const n = groupes.flatMap(L => L.lettres).filter(su).length;
    return h('section', { class: 'mt-alpha' },
      h('div', { class: 'mt-alphah' }, h('h2', null, 'Mon alphabet'), h('b', null, n + ' / 28')),
      h('div', { class: 'mt-groupes', dir: 'rtl' }, groupes.map((L, i) => {
        const appris = L.lettres.every(su), ouvert = ouverte(L), ici = cur && cur.L === L;
        const nom = 'Groupe ' + (i + 1) + ' : ' + L.lettres.map(l => LETTERS[l].name).join(' et ') + (appris ? ', appris' : ouvert ? '' : ', pas encore ouvert');
        const attrs = { class: 'mt-groupe' + (appris ? ' appris' : '') + (ici ? ' ici' : '') + (ouvert ? '' : ' bloque'), style: { '--c': L.niv.color }, 'aria-label': nom };
        const lettres = h('span', { class: 'mt-pastilles', lang: 'ar' }, L.lettres.map(l => h('i', { class: su(l) ? 'su' : '' }, l)));
        const pied = h('small', { dir: 'ltr' }, appris ? '✓' : ici ? 'À toi' : i + 1);
        return ouvert ? h('a', Object.assign(attrs, { href: '#/methode/lecon/' + L.id }), lettres, pied)
          : h('button', Object.assign(attrs, { type: 'button', onclick: () => toast('Ce groupe s\'ouvrira un peu plus loin dans le parcours.') }), lettres, pied);
      })));
  }
  function page() {
    const app = $('#app'), st = E(), cur = suite();
    app.replaceChildren();
    const fb = faibles();
    const stat = (n, t) => h('div', null, h('b', null, n), h('small', null, t));
    const hors = h('button', { class: 'btn btn-light small', type: 'button', onclick: async () => {
      const l = [...new Set(LECONS.flatMap(fichiersDe))]; hors.disabled = true;
      const ok = await precharger(l, (i, n) => { hors.textContent = 'Enregistrement… ' + Math.round(100 * i / n) + ' %'; });
      hors.disabled = false; hors.textContent = ok === l.length ? '✓ Leçons disponibles sans internet' : 'Il manque ' + (l.length - ok) + ' sons, réessayer';
    } }, '📥 Garder les leçons sans internet');
    put(app, h('div', { class: 'mt-parcours' },
      h('a', { class: 'retour-site', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Accueil'),
      aujourdhui(false),
      alphabet(cur),
      Cours.carte(),
      Object.keys(st.cartes).length ? h('div', { class: 'mt-stats' }, stat(nbConnus('m'), 'mots'), stat(nbConnus('p'), 'phrases'), stat(nbConnus('c'), 'mots du Coran')) : null,
      Object.values(st.comp).some(c => c.n >= 5) ? h('section', { class: 'mt-forces' }, h('h2', null, 'Tes forces'), barres(Object.fromEntries(Object.entries(st.comp).map(([k, c]) => [k, [c.v, c.n ? 1 : 0]]))), fb.length >= 3 ? h('a', { class: 'btn btn-light small', href: '#/methode/faibles' }, '🎯 Travailler mes ' + Math.min(fb.length, 15) + ' points faibles') : null) : null,
      MET_NIVEAUX.map(N => {
        const fait = N.lecons.filter(faite).length, ouvert = niveauOuvert(N.n), ok = bilanOk(N.n), b = st.bilans[N.n];
        return h('details', { class: 'mt-niv' + (ouvert ? '' : ' ferme') + (ok ? ' ok' : ''), style: { '--c': N.color }, open: cur && cur.N === N },
          h('summary', null, h('span', { class: 'mt-num' }, ok ? '✓' : N.n), h('span', { class: 'mt-nt' }, h('b', null, N.titre), h('small', null, N.but)), h('span', { class: 'mt-na' }, h('em', null, fait + '/' + N.lecons.length))),
          h('div', { class: 'mt-route' }, N.lecons.map(L => {
            const o = ouverte(L), f = st.lecons[L.id], ici = cur && cur.L === L;
            const inner = [h('span', { class: 'mt-point' }, f ? '✓' : o ? (L.type === 'lire' ? 'ب' : L.type === 'parler' ? '💬' : '📖') : h('span', { class: 'ic', html: ICON.lock })), h('span', { class: 'mt-lt' }, h('b', null, L.titre), h('small', null, L.but)), f ? h('span', { class: 'mt-et' }, '★'.repeat(f.e)) : h('small', { class: 'mt-min' }, minutes(L) + ' min')];
            return o ? h('a', { class: 'mt-l' + (f ? ' faite' : '') + (ici ? ' ici' : ''), href: '#/methode/lecon/' + L.id }, inner) : h('button', { type: 'button', class: 'mt-l bloque', onclick: () => toast(ouvert ? 'Termine d\'abord la leçon précédente.' : 'Passe le bilan du niveau ' + (N.n - 1) + ' pour ouvrir ce niveau.') }, inner);
          }),
          h('a', { class: 'mt-l bilan' + (cur && cur.N === N && !cur.L ? ' ici' : ''), href: '#/methode/bilan/' + N.n }, h('span', { class: 'mt-point' }, ok ? '🏆' : '🏁'), h('span', { class: 'mt-lt' }, h('b', null, fait === N.lecons.length || ok ? 'Bilan du niveau' : 'Je sais déjà : passer le bilan'), h('small', null, b ? 'Meilleur score : ' + Math.round(b.score * 100) + ' %' : '18 questions, 80 % pour valider')))));
      }),
      h('div', { class: 'mt-hors' }, hors)));
    typo(app);
  }

  function route() {
    const m = location.hash.match(/^#\/methode(?:\/(\w+)(?:\/([\w-]+))?)?\/?$/);
    jeton += 1; couperMicro(); run = null;
    document.body.classList.toggle('mt', !!m);
    if (!m) return false;
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'methode';
    Sound.stop(); endTuto(false);
    if (typeof Coran !== 'undefined') Coran.stop();
    const L = m[1] === 'lecon' && lecon(m[2]), N = m[1] === 'bilan' && MET_NIVEAUX[+m[2] - 1];
    if (L && !ouverte(L)) { toast('Cette leçon s\'ouvrira un peu plus loin.'); history.replaceState(null, '', '#/methode'); page(); }
    else if (L) jouerLecon(L);
    else if (N) jouerBilan(N);
    else if (m[1] === 'revision') jouerRevision(dues().slice(0, PAR_SEANCE), 'Révision finie');
    else if (m[1] === 'faibles') jouerRevision(faibles().slice(0, 15), 'Points faibles travaillés');
    else page();
    window.scrollTo(0, 0);
    return true;
  }

  // Clavier : 1 à 4 répondre, R réécouter, Retour arrière effacer, Entrée valider ou continuer
  document.addEventListener('keydown', e => {
    if (UI.view !== 'methode' || !run || e.metaKey || e.ctrlKey || e.altKey) return;
    const a = run.attente, n = parseInt(e.key, 10);
    if (a && a.choisir && n >= 1) a.choisir(n - 1);
    else if (e.key.toLowerCase() === 'r') { const s = run.steps[run.i]; if (s && s.c && (s.k !== 'q' || !a || a.c)) lire(s.c); }
    else if (e.key === 'Backspace' && a && a.effacer) { e.preventDefault(); a.effacer(); }
    else if (e.key === 'Enter' && document.activeElement === document.body) { if (a && a.valider) a.valider(); else { const b = $('.mt-pied .mt-go'); if (b) b.click(); } }
  });

  const homeCard = () => { const c = aujourdhui(true); typo(c); return c; };
  // Pour les cours en ligne : la leçon de la méthode qui correspond
  const info = id => { const L = lecon(id); return L ? { id, titre: L.titre, ouverte: ouverte(L) } : null; };
  return { route, homeCard, info };
})();
