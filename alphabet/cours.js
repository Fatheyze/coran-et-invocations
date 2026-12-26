/* Mes cours (#/cours, #/cours/<leçon>) : le suivi de la formation en ligne, à côté de la méthode.
   Plan et correspondances : cours-data.js. L'app n'ouvre que des liens vers le site, elle ne contient aucun cours.
   Tout reste sur l'appareil : cases et notes dans localStorage (« formation.etat.v1 »), fichiers dans IndexedDB (« formation-fichiers »). */
'use strict';

const Cours = (() => {
  const CLE = 'formation.etat.v1';
  const COULEUR = '#17608A';
  const LECONS = COURS_PLAN.flatMap(N => N.lecons.map(([id, titre, chemin]) => {
    const [, num, reste] = titre.match(/^(?:(\d+)\. )?(.*)$/), i = reste.indexOf(' : ');
    return { id, num: num || '', titre: i > 0 ? reste.slice(0, i) : reste, detail: i > 0 ? reste.charAt(i + 3).toUpperCase() + reste.slice(i + 4) : '', lien: COURS_SITE + chemin, direct: chemin.includes('/parties/'), niv: N };
  }));
  const lecon = id => LECONS.find(l => l.id === id);

  /* ---------- Suivi ---------- */
  let etat;
  try { etat = JSON.parse(localStorage.getItem(CLE)); } catch (e) { /* suivi illisible : on repart de zéro */ }
  etat = Object.assign({ fait: {}, notes: {}, derniere: null }, etat);
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { toast('Plus de place sur l\'appareil : ta note n\'est pas gardée.'); } };
  const nbFaits = liste => liste.filter(l => etat.fait[l.id]).length;
  const prochaine = () => LECONS.find(l => !etat.fait[l.id]);

  /* ---------- Fichiers ---------- */
  let base = null, fichiers = []; // [{ cle: 'leçon/nom', name, blob }]
  const ouvrirBase = () => base || (base = new Promise((ok, ko) => {
    const r = indexedDB.open('formation-fichiers', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('fichiers');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  }));
  async function dansBase(mode, f) {
    const db = await ouvrirBase();
    return new Promise((ok, ko) => {
      const tx = db.transaction('fichiers', mode), res = f(tx.objectStore('fichiers'));
      tx.oncomplete = () => ok(res); tx.onerror = tx.onabort = () => ko(tx.error);
    });
  }
  async function lireFichiers() {
    try {
      const [cles, vals] = await dansBase('readonly', s => [s.getAllKeys(), s.getAll()]);
      fichiers = cles.result.map((cle, i) => Object.assign({ cle }, vals.result[i]));
    } catch (e) { fichiers = []; }
  }
  const fichiersDe = id => fichiers.filter(f => String(f.cle).startsWith(id + '/'));
  async function ranger(id, liste) {
    try { for (const f of liste) await dansBase('readwrite', s => s.put({ name: f.name, blob: f }, id + '/' + f.name.replace(/\//g, '_'))); }
    catch (e) { toast('Ce fichier n\'a pas pu être gardé : plus assez de place.'); }
    await lireFichiers();
  }
  // Bouton de choix de fichiers en français (celui du navigateur suit la langue du système)
  function choisir(texte, attrs, f) {
    const champ = h('input', Object.assign({ type: 'file', multiple: true, class: 'co-champ' }, attrs, { onchange: async () => { const l = [...champ.files]; champ.value = ''; if (l.length) await f(l); } }));
    return h('label', { class: 'btn btn-light small' }, texte, champ);
  }

  /* ---------- Liens avec la méthode ---------- */
  const dansMethode = l => Methode.info(COURS_METHODE[l.id]);
  function entrainer(l, cls) {
    const m = dansMethode(l);
    if (!m) return null;
    return h('a', { class: 'btn ' + cls, href: m.ouverte ? '#/methode/lecon/' + m.id : '#/methode' }, m.ouverte ? '✏️ M\'entraîner : ' + m.titre : '🔒 Dans la méthode, plus loin : ' + m.titre);
  }
  // Affiché à la fin d'une leçon de la méthode : les cours en ligne sur le même sujet
  function pourLecon(id) {
    const l = LECONS.filter(x => COURS_METHODE[x.id] === id && !x.titre.startsWith('Exercices'));
    return l.length ? h('section', { class: 'mt-ess co-vers' }, h('h2', null, 'Dans tes cours'), h('ul', null, l.map(x => h('li', null, h('a', { href: '#/cours/' + x.id }, x.titre), etat.fait[x.id] ? ' ✓' : '')))) : null;
  }
  const carte = () => h('a', { class: 'co-carte', href: '#/cours' }, h('span', { class: 'co-emo', 'aria-hidden': 'true' }, '🎓'), h('span', null, h('b', null, 'Mes cours en ligne'), h('small', null, nbFaits(LECONS) ? nbFaits(LECONS) + ' sur ' + LECONS.length + ' faits, mes notes et mes fichiers' : 'Mon suivi, mes notes et mes fichiers')), icon('arrowR'));

  /* ---------- Page ---------- */
  let ouverte = null; // leçon dépliée
  const barre = (n, total) => h('div', { class: 'mt-barre', role: 'progressbar', 'aria-label': 'Cours faits', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': n }, h('i', { style: { width: (100 * n / total) + '%' } }));

  function lienSite(l, cls) {
    return h('a', { class: 'btn ' + cls, href: l.lien, target: '_blank', rel: 'noopener', onclick: () => { etat.derniere = l.id; sauver(); } }, l.direct ? 'Ouvrir le cours' : 'Ouvrir le programme', h('span', { 'aria-label': 'sur le site' }, ' ↗'));
  }
  function basculer(l) {
    etat.fait[l.id] = !etat.fait[l.id]; sauver();
    if (etat.fait[l.id]) Sound.fx('good');
    page();
  }
  function hero() {
    const l = prochaine(), n = nbFaits(LECONS);
    if (!l) return h('section', { class: 'mt-auj', style: { '--c': COULEUR } }, h('h2', null, '🏆 Tous tes cours sont faits'));
    const x = dansMethode(l), m = x && x.ouverte ? entrainer(l, 'mt-vide') : null;
    return h('section', { class: 'mt-auj', style: { '--c': COULEUR } },
      h('small', null, (n ? 'Prochain cours' : 'Premier cours') + ' · ' + l.niv.titre),
      h('h2', null, l.titre),
      l.detail ? h('p', null, l.detail) : null,
      h('div', { class: 'mt-act' }, lienSite(l, 'mt-blanc'), h('button', { class: 'btn mt-vide', type: 'button', onclick: () => basculer(l) }, '✓ C\'est fait'), m),
      h('div', { class: 'co-avance' }, barre(n, LECONS.length), h('b', null, n + ' / ' + LECONS.length)));
  }
  function panneau(l) {
    const note = h('textarea', { class: 'co-note', id: 'co-note', rows: 4, placeholder: 'Ce que je retiens, ce que je dois revoir…', oninput: () => { if (note.value.trim()) etat.notes[l.id] = note.value; else delete etat.notes[l.id]; sauver(); } });
    note.value = etat.notes[l.id] || '';
    const liste = h('ul', { class: 'co-fichiers' }, fichiersDe(l.id).map(f => {
      const retirer = h('button', { class: 'co-retirer', type: 'button', 'aria-label': 'Retirer ' + f.name, onclick: async () => {
        if (!retirer.classList.contains('sur')) { retirer.classList.add('sur'); retirer.textContent = 'Retirer ?'; return; }
        await dansBase('readwrite', s => s.delete(f.cle)); await lireFichiers(); page();
      } }, '✕');
      return h('li', null, h('button', { class: 'co-fichier', type: 'button', onclick: () => { const u = URL.createObjectURL(f.blob); if (!window.open(u, '_blank')) location.href = u; } }, '📄 ' + f.name), retirer);
    }));
    return h('div', { class: 'co-panneau' },
      l.detail ? h('p', { class: 'co-detail' }, l.detail) : null,
      h('div', { class: 'co-actions' }, lienSite(l, 'btn-dark small'), entrainer(l, 'btn-light small')),
      h('label', { class: 'co-label', for: 'co-note' }, 'Mes notes'), note,
      liste, choisir('📎 Ajouter un fichier', { 'aria-label': 'Ajouter un fichier' }, async f => { await ranger(l.id, f); page(); }));
  }
  function ligne(l, suivante) {
    const f = !!etat.fait[l.id], o = ouverte === l.id, nb = fichiersDe(l.id).length;
    return h('div', { class: 'co-l' + (f ? ' faite' : '') + (o ? ' ouverte' : '') + (l === suivante ? ' ici' : ''), id: 'co-' + l.id },
      h('div', { class: 'co-tete' },
        h('button', { class: 'mt-point', type: 'button', 'aria-pressed': String(f), 'aria-label': (f ? 'Fait' : 'À faire') + ' : ' + l.titre, onclick: () => basculer(l) }, f ? '✓' : l.num || '•'),
        h('button', { class: 'co-titre', type: 'button', 'aria-expanded': String(o), onclick: () => { ouverte = o ? null : l.id; page(); } },
          h('b', null, l.titre), h('span', { class: 'co-marques' }, etat.notes[l.id] ? h('span', { title: 'Une note' }, '📝') : null, nb ? h('span', { title: 'Fichiers' }, '📎' + nb) : null, h('span', { class: 'co-fleche', 'aria-hidden': 'true' }, '›')))),
      o ? panneau(l) : null);
  }
  const deplies = new Set();
  let premier = true;
  function page() {
    const app = $('#app'), suivante = prochaine();
    if (premier && suivante) { deplies.add(suivante.niv.id); premier = false; }
    app.replaceChildren();
    let cours = '';
    put(app, h('div', { class: 'co-page', style: { '--c': COULEUR } },
      h('a', { class: 'retour-site', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Accueil'),
      hero(),
      h('a', { class: 'co-carte', href: '#/methode' }, h('span', { class: 'co-emo', 'aria-hidden': 'true' }, '🚀'), h('span', null, h('b', null, 'La méthode'), h('small', null, 'Lire, écrire et parler, dans l\'app')), icon('arrowR')),
      COURS_PLAN.flatMap((N, i) => {
        const liste = LECONS.filter(l => l.niv === N), n = nbFaits(liste), titre = N.cours !== cours && i ? h('h2', { class: 'section-title' }, N.cours) : null;
        cours = N.cours;
        const d = h('details', { class: 'mt-niv' + (n ? '' : ' ferme'), open: deplies.has(N.id), ontoggle: () => { if (d.isConnected) deplies[d.open ? 'add' : 'delete'](N.id); } },
          h('summary', null, h('span', { class: 'mt-num' }, n === liste.length ? '✓' : i || '📖'), h('span', { class: 'mt-nt' }, h('b', null, N.titre), barre(n, liste.length)), h('span', { class: 'mt-na' }, h('em', null, n + '/' + liste.length))),
          h('div', { class: 'mt-route' }, liste.map(l => ligne(l, suivante))));
        return [titre, d];
      }),
      importer()));
  }
  // Import d'un dossier : un fichier dont le nom commence par l'identifiant d'une leçon s'y range seul, sinon on choisit
  let aRanger = [];
  function importer() {
    const mobile = !('webkitdirectory' in document.createElement('input')) || matchMedia('(pointer: coarse)').matches;
    return h('details', { class: 'co-import', open: aRanger.length > 0 },
      h('summary', null, 'Ranger plusieurs fichiers d\'un coup'),
      h('p', null, 'Choisis tes fichiers, puis dis à quel cours va chacun. Ils restent sur cet appareil : ils disparaissent si tu effaces les données du navigateur.'),
      choisir(mobile ? '📎 Choisir des fichiers' : '📁 Choisir un dossier', mobile ? {} : { webkitdirectory: true }, async liste => {
        let n = 0;
        for (const f of liste.filter(x => x.name[0] !== '.')) { const l = LECONS.filter(x => f.name.startsWith(x.id)).sort((a, b) => b.id.length - a.id.length)[0]; if (l) { await ranger(l.id, [f]); n++; } else aRanger.push(f); }
        if (n) toast(n + (n > 1 ? ' fichiers rangés' : ' fichier rangé'));
        page();
      }),
      aRanger.map(f => h('div', { class: 'co-choix' }, h('span', null, '📄 ' + f.name),
        h('select', { 'aria-label': 'Cours pour ' + f.name, onchange: async e => { const id = e.target.value; aRanger = aRanger.filter(x => x !== f); if (id !== 'non') await ranger(id, [f]); page(); } },
          h('option', { value: '' }, 'Choisir le cours…'), COURS_PLAN.map(N => h('optgroup', { label: N.titre }, LECONS.filter(l => l.niv === N).map(l => h('option', { value: l.id }, (l.num ? l.num + '. ' : '') + l.titre)))), h('option', { value: 'non' }, 'Ne pas garder')))));
  }

  function route() {
    const m = location.hash.match(/^#\/cours(?:\/([\w-]+))?\/?$/);
    if (!m) return false;
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    document.body.classList.add('mt');
    UI.view = 'cours';
    Sound.stop(); endTuto(false);
    if (typeof Coran !== 'undefined') Coran.stop();
    const l = lecon(m[1]);
    if (l) { ouverte = l.id; deplies.add(l.niv.id); premier = false; }
    page();
    if (l) $('#co-' + l.id).scrollIntoView({ block: 'center' }); else window.scrollTo(0, 0);
    lireFichiers().then(() => { if (UI.view === 'cours' && fichiers.length && document.activeElement !== $('#co-note')) page(); });
    return true;
  }
  return { route, carte, pourLecon };
})();
