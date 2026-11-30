/* Harfi : vocabulaire en images (thèmes, écoute, jeux). Données dans vocab.js. */
'use strict';

const VOC_NIVEAUX = [
  ['paires', 'Les paires', 'Touche un mot, puis son image.'],
  ['ecoute', 'Écoute et trouve', 'Écoute le mot, puis touche la bonne image.'],
  ['lis', 'Lis et trouve', 'Lis le mot arabe, puis touche la bonne image.'],
];
const vocTheme = id => VOCAB.find(t => t.id === id);
const vocStars = (id, niv) => ((Store.state.vocab || {})[id] || {})[niv] || 0;
const vocTotal = id => VOC_NIVEAUX.reduce((a, [n]) => a + vocStars(id, n), 0);
function vocSetStars(id, niv, n) {
  const v = Object.assign({}, Store.state.vocab);
  v[id] = Object.assign({}, v[id]);
  if (n > (v[id][niv] || 0)) v[id][niv] = n;
  Store.set({ vocab: v });
}

function renderVocabHome() {
  const app = $('#app');
  app.innerHTML = '';
  const total = VOCAB.reduce((a, t) => a + t.mots.length, 0);
  put(app,
    h('header', { class: 'top coran-top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Accueil', onclick: () => go('#/'), html: ICON.home }),
      h('div', { class: 'top-title' }, h('h1', null, 'Le vocabulaire'), h('small', null, total + ' mots du quotidien, en images et avec le son')),
      h('button', { class: 'icon-btn sound-btn', 'aria-label': 'Activer le son', onclick: soundHelp, html: ICON.sound })),
    h('div', { class: 'themes-grid' }, VOCAB.map(t => h('a', { class: 'theme-card', href: '#/vocab/' + t.id, style: { '--c': t.couleur } },
      h('span', { class: 'th-emoji' }, t.emoji),
      h('span', { class: 'th-txt' }, h('b', null, t.titre), h('span', { class: 'ar' }, t.ar)),
      h('span', { class: 'th-foot' }, h('small', null, t.mots.length + ' mots'), h('span', { class: 'mini-stars', html: ICON.star + ' ' + vocTotal(t.id) + '/9' }))))),
  );
}

function renderTheme() {
  const t = vocTheme(UI.theme);
  if (!t) return go('#/vocab');
  const app = $('#app');
  app.innerHTML = '';
  document.body.classList.remove('quiz-on');
  const tab = UI.vtab || 'decouvrir';
  put(app,
    h('header', { class: 'top coran-top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Tous les thèmes', onclick: () => go('#/vocab'), html: ICON.arrowL }),
      h('div', { class: 'top-title' }, h('h1', null, t.emoji + ' ' + t.titre), h('div', { class: 'ar top-letters', style: { color: t.couleur } }, t.ar)),
      h('button', { class: 'icon-btn sound-btn', 'aria-label': 'Activer le son', onclick: soundHelp, html: ICON.sound })),
    h('nav', { class: 'tabs' },
      h('button', { class: 'tab' + (tab === 'decouvrir' ? ' on' : ''), onclick: () => go('#/vocab/' + t.id) }, icon('grid'), 'Découvrir'),
      h('button', { class: 'tab' + (tab === 'exos' ? ' on' : ''), onclick: () => go('#/vocab/' + t.id + '/exos') }, icon('trophy'), 'Exercices', h('span', { class: 'tab-stars', html: ICON.star + ' ' + vocTotal(t.id) }))),
    h('main', { class: 'card panel', id: 'panel' }));
  const panel = $('#panel');
  if (tab === 'exos') vocExercices(panel, t); else vocDecouvrir(panel, t);
}

function vocDecouvrir(panel, t) {
  const phon = !!(Store.state.vocabPhon);
  let enCours = false;
  const ecouterTout = async btn => {
    if (enCours) { enCours = false; Sound.stop(); return; }
    enCours = true; btn.classList.add('on'); btn.lastChild.textContent = 'Arrêter';
    for (const card of $$('.voc-card', panel)) {
      if (!enCours || !card.isConnected) break;
      card.classList.add('joue'); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      await Sound.say(card.dataset.ar, { rate: 0.75 });
      card.classList.remove('joue');
      await sleep(350);
    }
    enCours = false; if (btn.isConnected) { btn.classList.remove('on'); btn.lastChild.textContent = 'Écouter tous les mots'; }
  };
  put(panel,
    h('div', { class: 'voc-actions' },
      h('button', { class: 'btn btn-dark small', onclick: e => ecouterTout(e.currentTarget) }, icon('play'), h('span', null, 'Écouter tous les mots')),
      h('label', { class: 'chip-toggle' }, h('input', { type: 'checkbox', checked: phon, onchange: e => { Store.set({ vocabPhon: e.target.checked }); panel.classList.toggle('avec-phon', e.target.checked); } }), h('span', null, 'Aide à la lecture (phonétique)'))),
    h('div', { class: 'voc-grid' }, t.mots.map(([emo, ar, ph, fr]) => h('button', { class: 'voc-card', 'data-ar': ar, style: { '--c': t.couleur },
      onclick: e => { const c = e.currentTarget; c.classList.add('joue'); Sound.say(ar, { rate: 0.75 }).then(() => c.classList.remove('joue')); } },
      h('span', { class: 'vc-emoji' }, emo),
      h('span', { class: 'ar vc-ar' }, ar),
      h('span', { class: 'vc-phon' }, ph),
      h('span', { class: 'vc-fr' }, fr)))),
    h('button', { class: 'btn btn-primary wide', onclick: () => go('#/vocab/' + t.id + '/exos') }, 'Je m\'entraîne', icon('arrowR')));
  panel.classList.toggle('avec-phon', phon);
}

function vocExercices(panel, t) {
  if (UI.vquiz && UI.vquiz.theme === t.id) return vocJeu(panel, t);
  put(panel,
    h('p', { class: 'center muted' }, 'Gagne jusqu\'à 3 étoiles par jeu.'),
    h('div', { class: 'levels' }, VOC_NIVEAUX.map(([id, nom, aide]) => {
      const n = vocStars(t.id, id);
      return h('button', { class: 'level', onclick: () => vocStart(t, id) },
        h('span', { class: 'lv-title' }, nom), h('small', null, aide), starRow(n));
    })));
}

function vocStart(t, niveau) {
  Sound.unlock();
  const tours = niveau === 'paires' ? 3 : 8;
  UI.vquiz = { theme: t.id, niveau, i: 0, tours, erreurs: 0, bons: 0, q: null };
  vocJeu($('#panel'), t);
}

function vocJeu(panel, t) {
  const Q = UI.vquiz;
  document.body.classList.add('quiz-on');
  panel.innerHTML = '';
  if (Q.i >= Q.tours) return vocBravo(panel, t);
  const [, nom, aide] = VOC_NIVEAUX.find(n => n[0] === Q.niveau);
  const head = h('div', { class: 'quiz-head' },
    h('button', { class: 'round small', 'aria-label': 'Quitter', onclick: () => { UI.vquiz = null; renderTheme(); }, html: ICON.close }),
    h('div', { class: 'progress' }, h('i', { style: { width: (Q.i / Q.tours * 100) + '%' } })),
    h('span', { class: 'streak' }, (Q.i + 1) + ' / ' + Q.tours));
  const body = h('div', { class: 'quiz-body' }, h('small', { class: 'quiz-tag' }, nom), h('h2', null, aide));
  put(panel, head, body);
  if (Q.niveau === 'paires') vocPaires(body, t);
  else vocChoix(body, t);
}

function vocSuivant(t) {
  const Q = UI.vquiz;
  setTimeout(() => { if (UI.vquiz !== Q) return; Q.i++; vocJeu($('#panel'), t); }, 700);
}

function vocPaires(body, t) {
  const Q = UI.vquiz;
  const mots = shuffle(t.mots).slice(0, 4);
  let choix = null, restants = mots.length;
  const gauche = shuffle(mots), droite = shuffle(mots);
  const grille = h('div', { class: 'paires' });
  const clic = (el, mot, cote) => {
    if (el.classList.contains('ok')) return;
    if (cote === 'ar') Sound.say(mot[1], { rate: 0.75 });
    if (!choix || choix.cote === cote) {
      if (choix) choix.el.classList.remove('sel');
      choix = { el, mot, cote }; el.classList.add('sel'); return;
    }
    if (choix.mot === mot) {
      [choix.el, el].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
      Sound.fx('good'); Q.bons++;
      if (--restants === 0) vocSuivant(t);
    } else {
      Q.erreurs++; Sound.fx('bad');
      [choix.el, el].forEach(x => { x.classList.remove('sel'); x.classList.add('non'); setTimeout(() => x.classList.remove('non'), 500); });
    }
    choix = null;
  };
  for (let i = 0; i < mots.length; i++) {
    const a = gauche[i], b = droite[i];
    grille.append(
      h('button', { class: 'paire ar-side', onclick: e => clic(e.currentTarget, a, 'ar') }, h('span', { class: 'ar' }, a[1])),
      h('button', { class: 'paire img-side', onclick: e => clic(e.currentTarget, b, 'img') }, h('span', { class: 'pe' }, b[0]), h('small', null, b[3])));
  }
  body.append(grille);
}

function vocChoix(body, t) {
  const Q = UI.vquiz;
  const bonne = pick(t.mots);
  const autres = shuffle(t.mots.filter(m => m !== bonne)).slice(0, 3);
  const options = shuffle([bonne, ...autres]);
  if (Q.niveau === 'ecoute') {
    body.append(h('button', { class: 'listen', onclick: () => Sound.say(bonne[1], { rate: 0.7 }) }, h('span', { class: 'ic', html: ICON.sound }), h('small', null, 'Appuie pour écouter')));
    setTimeout(() => { if (UI.vquiz === Q) Sound.say(bonne[1], { rate: 0.7 }); }, 350);
  } else {
    body.append(h('button', { class: 'show-word ar', dir: 'rtl', onclick: () => Sound.say(bonne[1]) }, bonne[1]));
  }
  let fini = false;
  body.append(h('div', { class: 'options voc-options' }, options.map((o, k) => h('button', { class: 'opt img-opt', 'data-k': k,
    onclick: e => {
      if (fini) return; fini = true;
      const ok = o === bonne;
      e.currentTarget.classList.add(ok ? 'good' : 'bad');
      if (ok) { Q.bons++; Sound.fx('good'); }
      else { Q.erreurs++; Sound.fx('bad'); $$('.img-opt', body)[options.indexOf(bonne)].classList.add('good', 'reveal'); }
      setTimeout(() => Sound.say(bonne[1], { rate: 0.75 }).then(() => vocSuivant(t)), ok ? 200 : 500);
    } }, h('small', null, k + 1), h('span', { class: 'pe' }, o[0]), h('span', { class: 'pfr' }, o[3])))));
}

function vocBravo(panel, t) {
  const Q = UI.vquiz;
  const stars = Q.erreurs === 0 ? 3 : Q.erreurs <= 2 ? 2 : 1;
  vocSetStars(t.id, Q.niveau, stars);
  Sound.fx('win'); confetti();
  put(panel, h('div', { class: 'bravo' },
    h('div', { class: 'bravo-stars' }, [1, 2, 3].map(i => h('span', { class: 'ic big' + (i <= stars ? ' on' : ''), style: { animationDelay: (i * 0.18) + 's' }, html: ICON.star }))),
    h('h2', null, stars === 3 ? 'Bravo, parfait !' : stars === 2 ? 'Bravo, très bien !' : 'Bravo, continue !'),
    h('p', null, Q.erreurs === 0 ? 'Aucune erreur 🎯' : Q.erreurs + ' erreur' + (Q.erreurs > 1 ? 's' : '')),
    h('div', { class: 'bravo-actions' },
      h('button', { class: 'btn btn-light', onclick: () => vocStart(t, Q.niveau) }, 'Recommencer'),
      h('button', { class: 'btn btn-dark', onclick: () => { UI.vquiz = null; renderTheme(); } }, 'Voir les jeux'))));
}

/* Clavier : chiffres 1 à 4 pour répondre dans les jeux à choix */
document.addEventListener('keydown', e => {
  if (UI.view !== 'theme' || !UI.vquiz || e.target.closest('input, select, textarea')) return;
  const k = +e.key;
  if (k >= 1 && k <= 4) { const b = $$('.img-opt')[k - 1]; if (b) b.click(); }
});
