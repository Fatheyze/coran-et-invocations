/* Iqra : logique de l'app */
'use strict';

/* ---------- Outils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ZWJ = '‍';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') { for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv; } }
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(k));
  return el;
}

const ICON = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".7" fill="currentColor"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>',
  trophy: '<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/></svg>',
  dots: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18" cy="12" r="1.4" fill="currentColor"/></svg>',
  dice: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z" fill="currentColor" stroke="none"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
};
const put = (el, ...kids) => { el.append(...kids.flat().filter(k => k != null && k !== false)); return el; };
const icon = name => h('span', { class: 'ic', html: ICON[name] });

/* ---------- Construction des syllabes et des mots ---------- */
function baseChar(ch, mark) {
  if (ch !== 'ا') return ch;
  if (!mark) return 'ا';
  return (mark === 'i' || mark === 'ii' || mark === 'in') ? 'إ' : 'أ';
}
function sylAr(s) {
  if (!s) return '';
  return baseChar(s.ch, s.mark) + (s.shadda ? SHADDA : '') + (s.mark ? MARKS[s.mark].ar : '');
}
function sylTr(s) {
  const c = LETTERS[s.ch].tr;
  if (!s.mark) return s.ch === 'ا' ? 'â' : c;
  return (s.shadda ? c + c : c) + MARKS[s.mark].tr;
}
function wordAr(sylls) { return sylls.map(sylAr).join(''); }
function wordTr(sylls) {
  const pieces = [];
  sylls.forEach((s, i) => {
    const c = LETTERS[s.ch].tr;
    if (s.mark === 'o' && pieces.length) { pieces[pieces.length - 1] += c; return; }
    if (s.shadda && pieces.length) { pieces[pieces.length - 1] += c; pieces.push(c + (s.mark ? MARKS[s.mark].tr : '')); return; }
    pieces.push(sylTr(s));
  });
  return pieces.join('-').replace(/^‘/, '‘');
}
const stripMarks = s => s.replace(/[ً-ْٰ]/g, '');
const lastBase = s => { const t = stripMarks(s); return t[t.length - 1]; };
const joinsNext = s => !NON_JOINING.has(lastBase(s));

// Nom de la lettre à prononcer, ou syllabe
// Alif : la voix arabe lit mal le nom « ألف » (« li oumi »). On prononce le son « a » (أَ) à la place.
// Lam : allongé à la demande (« laaam »), on écrit la voyelle longue dans le texte.
const nameAr = ch => ch === 'ا' ? 'أَ' : ch === 'ل' ? 'لَامْ' : LETTERS[ch].ar;
const sayName = ch => Sound.say(nameAr(ch), { rate: 0.8 });
const saySyl = s => Sound.say(sylAr(s), { rate: 0.7 });

/* ---------- Schéma de la bouche (dessin original, profil) ---------- */
function mouthSVG(zoneKey, color) {
  const z = ZONES[zoneKey] || ZONES.gencive;
  return `<svg class="mouth" viewBox="0 0 300 250" role="img" aria-label="${esc(z.label)}">
  <defs><radialGradient id="glow" r="0.5"><stop offset="0" stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
  <rect width="300" height="250" rx="22" fill="#FFF1E2"/>
  <path d="M96 0C86 26 84 44 76 58 68 72 52 86 46 98c-3 6 4 10 12 10 2 4 0 9-4 12-3 3-2 7 2 8-4 3-5 8-2 12 3 4 2 10-1 16-5 12 4 26 26 32 22 5 52 4 76 14 12 6 16 22 18 48h126V0z" fill="#F7C9A6"/>
  <path d="M72 96c36-14 88-22 132-6 6 3 8 10 4 14-34-10-84-8-132 2z" fill="#D9877F" opacity=".55"/>
  <path d="M62 118c32-12 70-20 108-18 22 1 34 12 38 30l10 120h-28l-4-96c-2-10-10-14-20-12-30 6-66 0-104-14z" fill="#5B2340"/>
  <path d="M78 113c30-11 64-17 96-14 14 2 22 6 26 12" fill="none" stroke="#F2A7B4" stroke-width="7" stroke-linecap="round"/>
  <path d="M190 104c6 4 8 12 4 18" fill="none" stroke="#F2A7B4" stroke-width="6" stroke-linecap="round"/>
  <path d="M80 136c18-16 54-24 92-18 14 3 20 12 20 26l-2 56c-30-8-60-30-110-58z" fill="#E7698A"/>
  <path d="M96 132c24-8 52-10 76-4" fill="none" stroke="#C94A6E" stroke-width="2" opacity=".6"/>
  <rect x="69" y="112" width="9" height="12" rx="3" fill="#fff"/>
  <rect x="69" y="135" width="9" height="11" rx="3" fill="#fff"/>
  <path d="M44 122c6-2 12-2 16 1M44 134c6 2 12 1 16-2" stroke="#D9706A" stroke-width="6" stroke-linecap="round" fill="none"/>
  <circle cx="${z.x}" cy="${z.y}" r="26" fill="url(#glow)" class="pulse"/>
  <circle cx="${z.x}" cy="${z.y}" r="7" fill="${color}" stroke="#fff" stroke-width="3"/>
  ${zoneKey === 'levres' || zoneKey === 'levreDent' ? '<path d="M22 120l10 3M20 128h11M22 136l10-3" stroke="#7A8CFF" stroke-width="2.5" stroke-linecap="round"/>' : ''}
</svg>`;
}

/* ---------- État de l'interface ---------- */
const UI = {
  view: 'home', step: 1, tab: 'atelier',
  atelier: null,
  quiz: null,
  tuto: null,
  open: {}, // blocs repliables ouverts sur l'accueil
};

function stepDef(n) { return STEPS[n - 1]; }
function isLetterStep(st) { return st.type === 'letters'; }
function isBuilderStep(st) { return ['letters', 'long', 'sukun', 'tanwin', 'shadda'].includes(st.type); }
function cumulativeLetters(n) {
  return STEPS.slice(0, Math.min(n, 9)).flatMap(s => s.letters || []);
}
function tileLetters(st) { return isLetterStep(st) ? st.letters : LETTER_ORDER; }
function stepMarks(st) { return st.marks || ['a', 'i', 'u']; }

/* ---------- Routeur ---------- */
function go(hash) { if (location.hash !== hash) location.hash = hash; else render(); }
function parseHash() {
  let c = location.hash.match(/^#\/coran(?:\/(\d+)(?:\/(\d+))?)?/);
  if (c) return c[1] ? { view: 'sourate', sourate: Math.max(1, Math.min(114, +c[1])), page: +c[2] || 1 } : { view: 'coran' };
  const m = location.hash.match(/^#\/step\/(\d+)(?:\/(\w+))?/);
  if (m) {
    const n = Math.max(1, Math.min(16, +m[1]));
    if (!Store.stepUnlocked(n)) { toast('Termine le défi de l\'étape ' + (n - 1) + ' pour ouvrir celle-ci 🔒'); return { view: 'step', step: Store.state.currentStep, tab: 'atelier' }; }
    return { view: 'step', step: n, tab: m[2] || 'atelier' };
  }
  if (/^#\/alphabet\/?$/.test(location.hash)) return { view: 'alphabet' };
  return { view: 'home' };
}
window.addEventListener('hashchange', render);

function render() {
  document.body.classList.remove('g-mode');
  if (typeof Methode !== 'undefined' && Methode.route()) return; // La méthode, parcours guidé (methode.js)
  if (typeof Cours !== 'undefined' && Cours.route()) return; // Mes cours en ligne (cours.js)
  if (typeof Trad !== 'undefined' && Trad.route()) return; // Fiches de traduction (traduction.js)
  if (typeof Phrases !== 'undefined' && Phrases.route()) return; // Une phrase en arabe (phrases.js)
  if (typeof Vocab !== 'undefined' && Vocab.route()) return; // partie Vocabulaire (vocab.js)
  if (typeof CoranQuiz !== 'undefined' && CoranQuiz.route()) return; // quiz d'une sourate (coran-quiz.js)
  if (typeof Decoupe !== 'undefined' && Decoupe.route()) return; // découpe de lettres (decoupe.js)
  if (typeof Survie !== 'undefined' && Survie.route()) return; // mode survie (survie.js)
  if (typeof MotDuJour !== 'undefined' && MotDuJour.route()) return; // mot du jour (mot-du-jour.js)
  if (typeof AlphabetFormes !== 'undefined' && AlphabetFormes.route()) return; // lettres et formes (alphabet-formes.js)
  if (typeof Revision !== 'undefined' && Revision.route()) return; // révision (revision.js), aussi #/revision-lettres
  if (typeof Gram !== 'undefined' && Gram.handles(location.hash)) { UI.view = 'gram'; Sound.stop(); if (typeof Coran !== 'undefined') Coran.stop(); endTuto(false); return Gram.render(); }
  const r = parseHash();
  if (r.view === 'home' && typeof Onboarding !== 'undefined' && Onboarding.needed()) { UI.view = 'home'; Sound.stop(); return Onboarding.start(); } // parcours d'accueil (onboarding.js)
  const stepChanged = r.step !== UI.step || UI.view !== 'step';
  Object.assign(UI, r);
  Sound.stop();
  if (typeof Coran !== 'undefined') Coran.stop();
  endTuto(false);
  document.body.classList.remove('quiz-on');
  document.body.classList.toggle('wide', ['coran', 'sourate'].includes(UI.view));
  updateSoundBanner(Sound.current);
  if (UI.view === 'coran') renderCoranHome();
  else if (UI.view === 'sourate') renderSourate();
  else if (UI.view === 'alphabet') renderAlphabet();
  else if (UI.view === 'step') {
    if (stepChanged || !UI.atelier) UI.atelier = newAtelier();
    if (Store.state.currentStep !== UI.step) Store.set({ currentStep: UI.step });
    if (typeof Onboarding !== 'undefined') Onboarding.markPractice();
    if (UI.tab !== 'exos') UI.quiz = null;
    renderStep();
  } else {
    renderHome();
  }
  window.scrollTo(0, 0);
}

/* ---------- Accueil ----------
   Peu de choix à la fois : quatre portes pour apprendre, trois jeux, et le reste dans « Plus tard ». */
function homeTile(kind, href, emoji, titre, texte) {
  return h('a', { class: 'ac-tile ' + kind, href },
    h('span', { class: 'ac-emo', 'aria-hidden': 'true' }, emoji),
    h('b', null, titre),
    h('small', null, texte));
}
function homeRow(href, emoji, titre, texte) {
  return h('a', { class: 'ac-row', href },
    h('span', { class: 'ac-emo', 'aria-hidden': 'true' }, emoji),
    h('span', { class: 'ac-row-txt' }, h('b', null, titre), h('small', null, texte)),
    icon('arrowR'));
}
// Bloc repliable qui reste ouvert quand l'accueil se redessine (choix de la voix, compte…)
function homeDetails(key, titre, ...kids) {
  return h('details', { class: 'card install', open: !!UI.open[key], ontoggle: e => { UI.open[key] = e.target.open; } },
    h('summary', null, titre), kids);
}

function renderHome() {
  const app = $('#app');
  app.innerHTML = '';
  const total = Store.totalStars();
  const done = STEPS.filter(s => Store.defiDone(s.n)).length;
  const cur = Store.state.currentStep;

  put(app, 
    h('a', { class: 'retour-site', href: '../' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Accueil général'),
    h('header', { class: 'home-head' },
      h('div', { class: 'brand' },
        h('div', { class: 'logo' }, h('span', { class: 'ar' }, 'ح')),
        h('div', null, h('h1', null, 'Iqra'), h('p', null, 'Apprends à lire l\'arabe, lettre après lettre'))),
      h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', onclick: soundHelp, html: ICON.sound })),

    typeof Onboarding !== 'undefined' ? Onboarding.homeBanner() : null,
    Methode.homeCard(),
    h('section', { class: 'hero card' },
      h('div', { class: 'hero-ring', style: { '--p': (done / 16) } }, h('b', null, done), h('small', null, '/16')),
      h('div', { class: 'hero-txt' },
        h('h2', null, done === 16 ? 'Tes 16 étapes sont finies 🎉' : 'Lettre par lettre, en 16 étapes'),
        h('p', null, h('span', { class: 'star-pill', html: ICON.star + ' ' + total }), (total > 1 ? ' étoiles gagnées' : ' étoile gagnée') + ' · étape ', h('b', null, cur), ' en cours'),
        h('button', { class: 'btn btn-light', onclick: () => go('#/step/' + cur) }, done === 16 ? 'Revoir' : cur === 1 && total === 0 ? 'Étape 1' : 'Étape ' + cur, h('span', { class: 'ic', html: ICON.arrowR })))),

    h('h2', { class: 'section-title' }, 'Apprendre'),
    h('nav', { class: 'ac-grid', 'aria-label': 'Apprendre' },
      homeTile('lettres', '#/alphabet', '🔤', 'Lettres', 'L\'alphabet, pas à pas'),
      homeTile('vocab', '#/vocab', '🍎', 'Vocabulaire', 'Des mots en images'),
      homeTile('coran', '#/coran', '📖', 'Coran', 'Lire et écouter, mot à mot'),
      homeTile('revision', '#/revision', '🔁', 'Révision', 'Les lettres, à revoir')),

    h('h2', { class: 'section-title' }, 'Jouer'),
    h('nav', { class: 'ac-grid ac-jeux', 'aria-label': 'Jouer' },
      homeTile('decoupe', '#/decoupe', '🗡️', 'Découpe', 'Attrape la bonne lettre'),
      homeTile('survie', '#/survie', '❤️', 'Survie', '3 vies pour trouver le sens'),
      homeTile('mdj', '#/mot-du-jour', '☀️', 'Mot du jour', MotDuJour.day().solved ? '✓ Trouvé aujourd\'hui' : 'Un mot à deviner')),

    homeDetails('plusTard', '🌱 Plus tard',
      h('p', { class: 'muted' }, 'Quand tu sais lire tes premiers mots.'),
      h('div', { class: 'ac-liste' },
        homeRow('#/phrases', '💬', 'Une phrase en arabe', 'Décoder une phrase, mot après mot'),
        homeRow('#/traduction', '🇫🇷', 'Fiches de traduction', 'Passer du français à l\'arabe'),
        homeRow('#/gram', '✏️', 'Grammaire', '20 leçons courtes et des exercices'),
        homeRow('#/gram/conj', '🧩', 'Conjugaison', 'L\'atelier des verbes'),
        homeRow('../#revision', '🔁', 'Révision du Coran', 'Les cartes des mots du Coran à revoir'),
        homeRow('../#vocabulaire', '🕌', 'Les mots du Coran', 'Du plus fréquent au plus rare'))),

    homeDetails('installer', '📱 Installer l\'app',
      h('p', null, h('b', null, 'iPhone : '), 'ouvre cette page dans Safari, touche Partager puis « Sur l\'écran d\'accueil ».'),
      h('p', null, h('b', null, 'Mac : '), 'dans Safari, menu Fichier puis « Ajouter au Dock ». Dans Chrome, l\'icône d\'installation dans la barre d\'adresse.'),
      h('p', null, h('b', null, 'Android : '), 'menu ⋮ puis « Installer l\'application ».'),
      h('p', { class: 'muted' }, 'L\'app marche ensuite hors ligne. Ta progression est gardée sur chaque appareil.')),

    Account.enabled ? homeDetails('compte', '☁️ Compte et sauvegarde',
      accountSection()) : null,

    homeDetails('reglages', '⚙️ Réglages',
      h('label', { class: 'switch-row' },
        h('input', { type: 'checkbox', checked: Store.state.unlockAll, onchange: e => { Store.set({ unlockAll: e.target.checked }); renderHome(); } }),
        h('span', null, 'Ouvrir toutes les étapes (sans passer les défis)')),
      h('div', { class: 'voice-pick' },
        h('span', null, 'Voix des mots et des phrases'),
        h('div', { class: 'seg' },
          h('button', { class: 'btn small' + (Sound.voiceChoice() === 'homme' ? ' btn-dark' : ''), onclick: () => { Sound.setVoice('homme'); renderHome(); } }, 'Homme'),
          h('button', { class: 'btn small' + (Sound.voiceChoice() === 'femme' ? ' btn-dark' : ''), onclick: () => { Sound.setVoice('femme'); renderHome(); } }, 'Femme'))),
      typeof Onboarding !== 'undefined' ? Onboarding.settingsRow() : null,
      h('button', { class: 'btn btn-ghost small', onclick: () => { if (confirm('Effacer toute ta progression ?')) { Store.reset(); renderHome(); } } }, 'Remettre ma progression à zéro')),
  );
}

/* ---------- Lettres (#/alphabet) : les 16 étapes ---------- */
function renderAlphabet() {
  const app = $('#app');
  app.innerHTML = '';
  const cur = Store.state.currentStep;
  put(app,
    h('a', { class: 'retour-site', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Accueil'),
    h('h1', { class: 'section-title' }, 'Les lettres'),
    h('p', { class: 'section-sub' }, '16 étapes pour apprendre à lire. Réussis le défi d\'une étape pour ouvrir la suivante.'),
    AlphabetFormes.homeCard(),
    h('div', { class: 'steps-grid' }, STEPS.map(st => {
      const unlocked = Store.stepUnlocked(st.n);
      const stars = Store.stepStars(st.n);
      const hue = ['#FF6B4A', '#12B39A', '#4A6CFF', '#F5A300', '#B657F2', '#FF4F8B', '#1FA9E0', '#7CC23D'][(st.n - 1) % 8];
      return h('button', {
        class: 'step-card' + (unlocked ? '' : ' locked') + (st.n === cur ? ' current' : '') + (Store.defiDone(st.n) ? ' done' : ''),
        style: { '--c': hue },
        onclick: () => unlocked ? go('#/step/' + st.n) : toast('Termine le défi de l\'étape ' + (st.n - 1) + ' pour débloquer celle-ci 🔒'),
      },
        h('span', { class: 'step-n' }, 'Étape ' + st.n),
        st.letters ? h('span', { class: 'step-letters ar', dir: 'rtl' }, st.letters.join(' ')) : h('span', { class: 'step-title' }, st.title),
        h('span', { class: 'step-foot' },
          unlocked ? h('span', { class: 'mini-stars', html: ICON.star + ' ' + stars }) : h('span', { class: 'ic lock', html: ICON.lock }),
          Store.defiDone(st.n) ? h('span', { class: 'check' }, '✓') : null));
    })));
}

/* Compte email : connexion par code, déconnexion, suppression (account.js) */
function accountSection() {
  const A = Account, busy = A.loading;
  if (A.user) {
    return h('div', { class: 'acc' },
      h('p', null, h('b', null, 'Connecté : '), A.user.email, ' · ', A.ready ? 'progression sauvegardée' : 'sauvegarde en attente'),
      h('div', { class: 'acc-row' },
        h('button', { class: 'btn btn-ghost small', disabled: busy, onclick: () => { if (confirm('Se déconnecter ? La progression reste sur ton compte et sera effacée de cet appareil.')) A.signOut(); } }, 'Se déconnecter'),
        h('button', { class: 'btn btn-ghost small', disabled: busy, onclick: () => { if (confirm('Supprimer ton compte et toute ta progression en ligne ? C\'est définitif.')) A.deleteAccount(); } }, 'Supprimer mon compte')),
      A.msg ? h('p', { class: 'muted' }, A.msg) : null);
  }
  if (A.step === 'code') {
    return h('div', { class: 'acc' },
      h('p', { class: 'muted' }, A.msg),
      h('form', { class: 'acc-row', onsubmit: e => { e.preventDefault(); A.verifyCode(new FormData(e.target).get('code')); } },
        h('input', { name: 'code', inputmode: 'numeric', autocomplete: 'one-time-code', placeholder: 'Code à 6 chiffres', maxlength: '8', required: true }),
        h('button', { class: 'btn btn-primary small', type: 'submit', disabled: busy }, busy ? '…' : 'Valider')),
      h('button', { class: 'btn btn-ghost small', onclick: () => { A.step = 'email'; A.msg = ''; A._changed(); } }, 'Changer d\'adresse'));
  }
  return h('div', { class: 'acc' },
    h('p', { class: 'muted' }, 'Entre une adresse email pour retrouver ta progression sur ton téléphone et ton Mac. Pour un enfant, utilise l\'email d\'un parent. L\'app marche aussi sans compte.'),
    h('form', { class: 'acc-row', onsubmit: e => { e.preventDefault(); A.sendCode(new FormData(e.target).get('email')); } },
      h('input', { name: 'email', type: 'email', inputmode: 'email', autocomplete: 'email', placeholder: 'ton.email@exemple.fr', value: A.pendingEmail, required: true }),
      h('button', { class: 'btn btn-primary small', type: 'submit', disabled: busy }, busy ? '…' : 'Recevoir le code')),
    A.msg ? h('p', { class: 'muted' }, A.msg) : null);
}

/* ---------- Écran d'étape ---------- */
function renderStep() {
  const st = stepDef(UI.step);
  const app = $('#app');
  app.innerHTML = '';
  const stars = Store.stepStars(st.n);
  const exoDot = !Store.defiDone(st.n);

  put(app, 
    h('header', { class: 'top' },
      h('div', { class: 'step-badge' }, h('small', null, 'Étape'), h('b', null, st.n)),
      h('div', { class: 'top-title' },
        h('h1', null, 'Apprends à lire'),
        st.letters ? h('div', { class: 'ar top-letters', dir: 'rtl' }, st.letters.map(ch => h('span', { style: { color: LETTERS[ch].color } }, ch + ' '))) : h('div', { class: 'top-rule' }, st.title),
        h('small', null, 'Étape ' + st.n + ' sur 16')),
      h('div', { class: 'top-actions' },
        h('div', { class: 'top-icons' },
          h('button', { class: 'icon-btn', 'aria-label': 'Accueil', onclick: () => go('#/'), html: ICON.home }),
          h('button', { class: 'icon-btn sound-btn', 'aria-label': 'Activer le son', onclick: soundHelp, html: ICON.sound }),
          isBuilderStep(st) ? h('button', { class: 'icon-btn', 'aria-label': 'Revoir le tuto', onclick: () => { go('#/step/' + st.n + '/atelier'); setTimeout(startTuto, 250); }, html: ICON.help }) : null),
        h('button', { class: 'nosound', onclick: soundHelp }, 'Pas de son ? Touche ici'))),

    h('nav', { class: 'tabs' },
      h('button', { class: 'tab' + (UI.tab === 'atelier' ? ' on' : ''), onclick: () => go('#/step/' + st.n + '/atelier') }, icon('grid'), 'Atelier'),
      h('button', { class: 'tab' + (UI.tab === 'exos' ? ' on' : ''), onclick: () => go('#/step/' + st.n + '/exos') }, icon('trophy'), 'Exercices', h('span', { class: 'tab-stars', html: ICON.star + ' ' + stars }), exoDot ? h('i', { class: 'dot' }) : null),
      h('button', { class: 'tab tab-info' + (UI.tab === 'cours' ? ' on' : ''), 'aria-label': 'Cours en bref', onclick: () => go('#/step/' + st.n + '/cours'), html: ICON.info })),

    h('main', { class: 'card panel', id: 'panel' }),

    h('nav', { class: 'bottom-nav' },
      h('button', { class: 'round', 'aria-label': 'Étape précédente', disabled: st.n === 1, onclick: () => go('#/step/' + (st.n - 1) + '/' + UI.tab), html: ICON.arrowL }),
      h('button', { class: 'round', 'aria-label': 'Accueil', onclick: () => go('#/'), html: ICON.home }),
      h('button', { class: 'round', 'aria-label': 'Cours en bref', onclick: () => go('#/step/' + st.n + '/cours'), html: ICON.book }),
      h('button', { class: 'round' + (Store.stepUnlocked(st.n + 1) ? '' : ' dim'), 'aria-label': 'Étape suivante', disabled: st.n === 16, onclick: () => go('#/step/' + (st.n + 1)), html: ICON.arrowR })),
  );

  const panel = $('#panel');
  if (UI.tab === 'exos') renderExercises(panel, st);
  else if (UI.tab === 'cours') renderCourse(panel, st);
  else renderAtelier(panel, st);
}

/* =========================================================
   ATELIER
   ========================================================= */
function newAtelier() {
  return { tileMark: null, cases: [null, null, null], selected: null, heard: new Set(), revealed: new Set(), article: null };
}

function renderAtelier(panel, st) {
  panel.innerHTML = '';
  panel.className = 'card panel atelier';
  if (st.type === 'sun' || st.type === 'moon') return renderArticleAtelier(panel, st);
  if (st.type === 'read') return renderReadAtelier(panel, st);

  const A = UI.atelier;
  const letters = tileLetters(st);
  const marks = stepMarks(st);
  const many = letters.length > 4;
  const four = letters.length === 4;

  // Voyelles globales + tuiles
  const vowelBar = h('div', { class: 'vowel-bar' + (many || letters.length === 4 ? ' row' : '') },
    marks.map(m => h('button', {
      class: 'vowel-pill' + (A.tileMark === m ? ' on' : ''),
      onclick: () => { A.tileMark = A.tileMark === m ? null : m; Sound.fx('pop'); renderAtelier(panel, st); if (A.tileMark) toast(MARKS[m].label + ' : touche une lettre pour l\'entendre'); },
    }, h('span', { class: 'vp-ic ar' }, 'ـ' + MARKS[m].icon), MARKS[m].label)));

  const tiles = h('div', { class: 'tiles' + (many ? ' many' : ''), dir: 'rtl', id: 'tiles' },
    letters.map(ch => {
      const L = LETTERS[ch];
      const label = A.tileMark ? sylAr({ ch, mark: A.tileMark }) : ch;
      const t = h('button', {
        class: 'tile' + (A.selected === ch ? ' selected' : ''),
        style: { '--c': L.color },
        'data-ch': ch,
        'aria-label': L.name,
      }, h('span', { class: 'ar' }, label));
      attachDrag(t, ch, st);
      return t;
    }));

  if (!many) tiles.style.gridTemplateColumns = `repeat(${letters.length}, 1fr)`;
  const top = h('div', { class: 'atelier-top' + (many || four ? ' many' : '') }, vowelBar, tiles);

  const rtlHint = h('div', { class: 'rtl-hint' }, h('span', { class: 'ic', html: ICON.arrowL }), 'On lit de droite à gauche');

  // Cases
  const filled = A.cases;
  const nextEmpty = filled.findIndex(c => !c);
  const caseRow = h('div', { class: 'cases', dir: 'rtl', id: 'cases' });
  filled.forEach((c, i) => {
    if (i > 0) {
      const prev = filled[i - 1];
      const link = prev && c && joinsNext(sylAr(prev));
      caseRow.append(h('i', { class: 'link' + (link ? ' on' : ''), style: link ? { '--c1': LETTERS[prev.ch].color, '--c2': LETTERS[c.ch].color } : null }));
    }
    const box = h('div', {
      class: 'case' + (c ? ' full' : '') + (i === nextEmpty ? ' next' : ''),
      'data-i': i,
      style: c ? { '--c': LETTERS[c.ch].color } : null,
      onclick: () => onCaseTap(i, st),
    });
    if (c) {
      const prev = filled[i - 1], next = filled[i + 1];
      const s = sylAr(c);
      const txt = (prev && joinsNext(sylAr(prev)) ? ZWJ : '') + s + (next && joinsNext(s) ? ZWJ : '');
      attachCaseDrag(box, i, st);
      box.append(h('span', { class: 'ar case-letter' }, txt),
        h('button', { class: 'case-x', 'aria-label': 'Retirer', onclick: e => { e.stopPropagation(); A.cases[i] = null; Sound.fx('pop'); renderAtelier(panel, st); }, html: ICON.close }));
    } else {
      box.append(h('small', null, i + 1), h('span', { class: 'plus' }, '+'));
    }
    caseRow.append(box);
  });

  // Choix de voyelle par case
  const vowelRows = h('div', { class: 'case-vowels', dir: 'rtl', id: 'case-vowels' });
  filled.forEach((c, i) => {
    const row = h('div', { class: 'cv' + (c ? '' : ' empty'), style: c ? { '--c': LETTERS[c.ch].color } : null });
    if (c) {
      const order = marks.length === 3 ? ['a', 'u', 'i'] : marks;
      order.forEach(m => row.append(h('button', {
        class: 'cv-btn' + (c.mark === m ? ' on' : ''), 'aria-label': MARKS[m].label, title: MARKS[m].label,
        onclick: () => { c.mark = c.mark === m ? null : m; if (c.mark) saySyl(c); tutoProgress(); renderAtelier(panel, st); },
      }, h('span', { class: 'ar' }, 'ـ' + MARKS[m].icon))));
      if (st.shadda) row.append(h('button', {
        class: 'cv-btn shadda' + (c.shadda ? ' on' : ''), title: 'Chadda',
        onclick: () => { c.shadda = !c.shadda; if (c.shadda && c.mark === 'o') c.mark = 'a'; renderAtelier(panel, st); },
      }, h('span', { class: 'ar' }, 'ـ' + SHADDA)));
    }
    vowelRows.append(row);
  });

  // Mot attaché
  const sylls = filled.filter(Boolean);
  const word = h('div', { class: 'word-zone' });
  if (sylls.length) {
    const big = h('div', { class: 'big-word ar', dir: 'rtl', id: 'big-word', onclick: readWord });
    sylls.forEach((s, k) => {
      const prev = sylls[k - 1];
      const str = sylAr(s);
      const txt = (prev && joinsNext(sylAr(prev)) ? ZWJ : '') + str + (sylls[k + 1] && joinsNext(str) ? ZWJ : '');
      big.append(h('span', { style: { color: LETTERS[s.ch].color }, 'data-k': k }, txt));
    });
    word.append(big, h('div', { class: 'translit' }, wordTr(sylls)));
  } else {
    word.append(h('div', { class: 'empty-word' }, h('b', null, 'Crée ton mot'), h('span', null, 'Fais glisser une lettre dans une case, ou touche une lettre puis une case ↑')));
  }

  const actions = h('div', { class: 'actions' },
    h('button', { class: 'btn btn-dark', onclick: readWord }, icon('play'), 'Lire le mot'),
    h('button', { class: 'btn btn-light', onclick: readSyllables }, icon('dots'), 'Syllabe par syllabe'),
    h('button', { class: 'btn btn-light', onclick: () => { randomWord(st); renderAtelier(panel, st); setTimeout(readWord, 250); } }, icon('dice'), 'Au hasard'),
    h('button', { class: 'btn btn-light', onclick: () => { A.cases = [null, null, null]; Sound.fx('pop'); renderAtelier(panel, st); } }, icon('trash'), 'Effacer'));

  put(panel, 
    st.type !== 'letters' ? ruleBanner(st) : null,
    top, rtlHint, caseRow, vowelRows, word, actions,
    h('button', { class: 'btn btn-primary wide', onclick: () => go('#/step/' + st.n + '/exos') }, 'Passer aux exercices', icon('arrowR')),
    h('div', { class: 'mouth-pop', id: 'mouth-pop', hidden: true }),
  );

  if (!Store.state.tutoDone && st.type === 'letters' && !UI.tuto && !UI._tutoAsked) {
    UI._tutoAsked = true;
    setTimeout(startTuto, 500);
  }
}

function ruleBanner(st) {
  const L = LESSONS[st.type];
  return h('div', { class: 'rule-banner' },
    h('p', null, L.intro),
    h('div', { class: 'rule-ex' }, L.points.map(([ar, tr]) => h('button', { class: 'chip', onclick: () => Sound.say(ar) }, h('span', { class: 'ar' }, ar), h('small', null, tr)))));
}

function onTileTap(ch, st, el) {
  const A = UI.atelier;
  Sound.unlock();
  A.selected = ch;
  A.heard.add(ch);
  $$('.tile').forEach(t => t.classList.toggle('selected', t.dataset.ch === ch));
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  if (A.tileMark) saySyl({ ch, mark: A.tileMark }); else sayName(ch);
  showMouth(ch, el);
  tutoProgress();
}

function onCaseTap(i, st) {
  const A = UI.atelier;
  if (Date.now() - (UI._dragEnd || 0) < 350) return;
  if (A.selected && !A.cases[i]) {
    placeLetter(i, A.selected, st);
  } else if (A.cases[i]) {
    const c = A.cases[i];
    c.mark ? saySyl(c) : sayName(c.ch);
  } else {
    toast('Touche d\'abord une lettre, puis cette case');
  }
}

function placeLetter(i, ch, st) {
  const A = UI.atelier;
  A.cases[i] = { ch, mark: A.tileMark || null, shadda: false };
  Sound.fx('pop');
  hideMouth();
  renderAtelier($('#panel'), st);
  const box = $(`.case[data-i="${i}"]`);
  if (box) box.classList.add('drop-in');
  const c = A.cases[i];
  c.mark ? saySyl(c) : sayName(ch);
  tutoProgress();
}

function readWord() {
  const sylls = UI.atelier.cases.filter(Boolean);
  if (!sylls.length) return toast('Place d\'abord des lettres dans les cases');
  const big = $('#big-word');
  if (big) { big.classList.remove('read'); void big.offsetWidth; big.classList.add('read'); }
  Sound.say(wordAr(sylls), { rate: 0.7 });
}

async function readSyllables() {
  const A = UI.atelier;
  const sylls = A.cases.filter(Boolean);
  if (!sylls.length) return toast('Place d\'abord des lettres dans les cases');
  const token = (UI._sylToken = Symbol());
  for (let k = 0; k < sylls.length; k++) {
    if (UI._sylToken !== token) return;
    $$('#big-word span').forEach(s => s.classList.toggle('hl', +s.dataset.k === k));
    const idx = A.cases.indexOf(sylls[k]);
    $$('.case').forEach(c => c.classList.toggle('hl', +c.dataset.i === idx));
    await (sylls[k].mark ? saySyl(sylls[k]) : sayName(sylls[k].ch));
    await sleep(350);
  }
  $$('#big-word span, .case').forEach(s => s.classList.remove('hl'));
  if (UI._sylToken === token) readWord();
}

function randomWord(st) {
  const A = UI.atelier;
  const letters = tileLetters(st).filter(c => st.type === 'letters' || c !== 'ا');
  A.cases = genWord(st, 3, letters);
}

/* Génère un mot (liste de syllabes) qui respecte la règle de l'étape */
function genWord(st, len, letters) {
  letters = letters || (isLetterStep(st) ? cumulativeLetters(st.n) : LETTER_ORDER.filter(c => c !== 'ا'));
  const main = isLetterStep(st) ? st.letters : letters;
  const sylls = [];
  for (let k = 0; k < len; k++) {
    const ch = Math.random() < 0.7 ? pick(main) : pick(letters);
    sylls.push({ ch, mark: pick(['a', 'i', 'u']), shadda: false });
  }
  if (isLetterStep(st) && st.letters.includes('ا')) {
    // l'alif ne se place qu'au début d'un mot
    sylls.forEach((s, k) => { if (k > 0 && s.ch === 'ا') s.ch = pick(st.letters.filter(c => c !== 'ا')); });
  }
  if (st.type === 'long') {
    const k = Math.floor(Math.random() * len);
    sylls[k].mark = pick(['aa', 'ii', 'uu']);
    if (Math.random() < 0.4) { const j = (k + 1) % len; sylls[j].mark = pick(['aa', 'ii', 'uu']); }
  } else if (st.type === 'sukun') {
    const k = 1 + Math.floor(Math.random() * (len - 1));
    sylls[k].mark = 'o';
  } else if (st.type === 'tanwin') {
    sylls[len - 1].mark = pick(['an', 'in', 'un']);
  } else if (st.type === 'shadda') {
    const k = 1 + Math.floor(Math.random() * (len - 1));
    sylls[k].shadda = true;
    if (sylls[k - 1].mark === 'o') sylls[k - 1].mark = 'a';
  }
  return sylls;
}

/* ---------- Glisser-déposer (doigt et souris) ---------- */
// Rend un élément déplaçable vers les cases. Marche au doigt (iPhone) et à la souris (Mac).
// opts : ghost() -> élément fantôme, onDrop(index de case ou null), onTap(), onStart(), onCancel(), ignore (sélecteur)
function makeDraggable(el, opts) {
  let sx, sy, dragging = false, ghost = null, overIdx = null, pid = null;
  el.addEventListener('pointerdown', e => {
    if (e.button > 0 || (opts.ignore && e.target.closest(opts.ignore))) return;
    sx = e.clientX; sy = e.clientY; dragging = false; pid = e.pointerId;
    try { el.setPointerCapture(pid); } catch (er) {}
  });
  el.addEventListener('pointermove', e => {
    if (pid !== e.pointerId || sx == null) return;
    if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) {
      dragging = true;
      Sound.unlock();
      hideMouth();
      ghost = opts.ghost();
      document.body.append(ghost);
      el.classList.add('lifting');
      if (opts.onStart) opts.onStart();
    }
    if (dragging) {
      e.preventDefault();
      ghost.style.transform = `translate(${e.clientX - 34}px, ${e.clientY - 34}px) rotate(-6deg)`;
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const box = hit && hit.closest('.case');
      const idx = box ? +box.dataset.i : null;
      if (idx !== overIdx) { $$('.case').forEach(c => c.classList.toggle('over', +c.dataset.i === idx)); overIdx = idx; }
    }
  });
  const end = e => {
    if (pid !== e.pointerId) return;
    pid = null;
    if (dragging) {
      if (ghost) ghost.remove();
      el.classList.remove('lifting');
      $$('.case').forEach(c => c.classList.remove('over'));
      UI._dragEnd = Date.now();
      if (e.type === 'pointerup') opts.onDrop(overIdx);
      else if (opts.onCancel) opts.onCancel();
    } else if (e.type === 'pointerup' && sx != null && opts.onTap) {
      opts.onTap();
    }
    sx = null; dragging = false; overIdx = null; ghost = null;
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

const ghostOf = (label, ch) => h('div', { class: 'ghost', style: { '--c': LETTERS[ch].color } }, h('span', { class: 'ar' }, label));

// Tuiles du haut : glisser vers une case, ou toucher pour écouter.
// À la souris (Mac), survoler une lettre montre aussi d'où sort le son.
function attachDrag(tile, ch, st) {
  makeDraggable(tile, {
    ghost: () => ghostOf(UI.atelier.tileMark ? sylAr({ ch, mark: UI.atelier.tileMark }) : ch, ch),
    onDrop: idx => { if (idx != null) placeLetter(idx, ch, st); },
    onTap: () => onTileTap(ch, st, tile),
  });
  let hoverTimer;
  tile.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showMouth(ch, tile, true), 220);
  });
  tile.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    if (UI._mouthHover === ch) hideMouth();
  });
  tile.addEventListener('pointerdown', () => clearTimeout(hoverTimer));
}

// Lettre déjà posée : la glisser vers une autre case échange les deux, la glisser hors des cases la retire.
function attachCaseDrag(box, i, st) {
  const A = UI.atelier;
  makeDraggable(box, {
    ignore: '.case-x',
    ghost: () => ghostOf(sylAr(A.cases[i]), A.cases[i].ch),
    onStart: () => box.classList.add('leaving'),
    onCancel: () => box.classList.remove('leaving'),
    onDrop: idx => {
      if (idx === i) { box.classList.remove('leaving'); return; }
      if (idx == null) A.cases[i] = null;
      else [A.cases[i], A.cases[idx]] = [A.cases[idx], A.cases[i]];
      Sound.fx('pop');
      renderAtelier($('#panel'), st);
      if (idx != null) { const b = $(`.case[data-i="${idx}"]`); if (b) b.classList.add('drop-in'); }
    },
  });
}

/* ---------- Bulle « schéma de la bouche » ---------- */
let mouthTimer;
function showMouth(ch, tileEl, hover) {
  const pop = $('#mouth-pop');
  if (!pop) return;
  const L = LETTERS[ch];
  const panel = $('#panel');
  const pr = panel.getBoundingClientRect(), tr = tileEl.getBoundingClientRect();
  pop.innerHTML = '';
  pop.style.setProperty('--c', L.color);
  pop.append(
    h('div', { class: 'mp-arrow', style: { left: (tr.left + tr.width / 2 - pr.left) + 'px' } }),
    h('div', { class: 'mp-body', html: mouthSVG(L.zone, L.color) }),
    h('div', { class: 'mp-cap' },
      h('span', { class: 'ar mp-letter', style: { color: L.color } }, ch),
      h('span', null, h('b', null, L.name + ' '), h('span', { class: 'ar' }, L.ar), h('br'), h('small', null, ZONES[L.zone].label))),
    h('button', { class: 'mp-close', 'aria-label': 'Fermer', onclick: hideMouth, html: ICON.close }));
  pop.style.top = (tr.bottom - pr.top + 12) + 'px';
  pop.hidden = false;
  // Bulle centrée sous la lettre (sans sortir du cadre), flèche pointée sur la lettre
  const w = pop.offsetWidth, mid = tr.left + tr.width / 2 - pr.left;
  const left = Math.max(12, Math.min(pr.width - w - 12, mid - w / 2));
  pop.style.left = left + 'px'; pop.style.right = 'auto'; pop.style.margin = '0';
  pop.querySelector('.mp-arrow').style.left = (mid - left) + 'px';
  pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
  clearTimeout(mouthTimer);
  UI._mouthHover = hover ? ch : null;
  if (!hover) mouthTimer = setTimeout(hideMouth, 4200);
}
function hideMouth() { UI._mouthHover = null; clearTimeout(mouthTimer); const p = $('#mouth-pop'); if (p) p.hidden = true; }

/* ---------- Atelier des étapes 14 et 15 (article) ---------- */
function renderArticleAtelier(panel, st) {
  const A = UI.atelier;
  const focus = st.type === 'sun' ? SUN : MOON;
  const grid = h('div', { class: 'tiles many sunmoon', dir: 'rtl' },
    LETTER_ORDER.slice().sort((a, b) => 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.indexOf(a) - 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.indexOf(b)).map(ch => {
      const sun = SUN.includes(ch);
      return h('button', {
        class: 'tile' + (focus.includes(ch) ? '' : ' faded') + (A.article === ch ? ' selected' : ''),
        style: { '--c': sun ? '#F59E0B' : '#6366F1' },
        onclick: () => { A.article = ch; Sound.say(ARTICLE_WORDS[ch][0]); renderAtelier(panel, st); },
      }, h('span', { class: 'ar' }, ch), h('i', { class: 'sm' }, sun ? '☀️' : '🌙'));
    }));

  let card;
  if (A.article) {
    const ch = A.article, [ar, tr, fr] = ARTICLE_WORDS[ch], sun = SUN.includes(ch);
    let cut = 2; while (/[\u064B-\u0652]/.test(ar[cut])) cut++;
    card = h('div', { class: 'article-card ' + (sun ? 'is-sun' : 'is-moon') },
      h('div', { class: 'art-tag' }, sun ? '☀️ Lettre solaire' : '🌙 Lettre lunaire'),
      h('button', { class: 'big-word ar', dir: 'rtl', onclick: () => Sound.say(ar) },
        h('span', { class: 'al' + (sun ? ' silent' : '') }, ar.slice(0, cut) + ZWJ), h('span', { style: { color: sun ? '#D97706' : '#4F46E5' } }, ZWJ + ar.slice(cut))),
      h('div', { class: 'translit' }, tr, ' · ', h('i', null, fr)),
      h('p', null, sun ? `Le ل ne se prononce pas : on double le ${LETTERS[ch].name} (chadda).` : 'Le ل se prononce bien : « al- ».'));
  } else {
    card = h('div', { class: 'empty-word' }, h('b', null, 'Touche une lettre'), h('span', null, 'Tu entends le mot avec l\'article ال, et tu vois si le ل se prononce.'));
  }

  put(panel, 
    ruleBanner(st),
    h('div', { class: 'legend' }, h('span', null, '☀️ Solaires : le ل se tait'), h('span', null, '🌙 Lunaires : on dit « al »')),
    grid, card,
    h('button', { class: 'btn btn-primary wide', onclick: () => go('#/step/' + st.n + '/exos') }, 'Passer aux exercices', icon('arrowR')));
}

/* ---------- Atelier de l'étape 16 (lecture) ---------- */
function renderReadAtelier(panel, st) {
  const A = UI.atelier;
  put(panel, 
    ruleBanner(st),
    h('p', { class: 'muted center' }, 'Lis le mot dans ta tête, puis touche-le pour vérifier. ', h('b', null, A.revealed.size + ' / ' + READ_WORDS.length), ' mots lus'),
    h('div', { class: 'read-grid' }, READ_WORDS.map(([ar, tr, fr], k) => h('button', {
      class: 'read-card' + (A.revealed.has(k) ? ' open' : ''),
      style: { '--c': PALETTE[k % PALETTE.length] },
      onclick: () => { A.revealed.add(k); Sound.say(ar); renderAtelier(panel, st); },
    }, h('span', { class: 'ar' }, ar), h('small', null, A.revealed.has(k) ? tr + ' · ' + fr : 'Touche pour vérifier')))),
    h('button', { class: 'btn btn-light wide', onclick: () => { A.revealed = new Set(); renderAtelier(panel, st); } }, 'Tout recacher'),
    h('button', { class: 'btn btn-primary wide', onclick: () => go('#/step/' + st.n + '/exos') }, 'Passer aux exercices', icon('arrowR')));
}

/* =========================================================
   TUTO GUIDÉ (3 étapes)
   ========================================================= */
const TUTO = [
  { title: 'Écoute les lettres', text: '<b>Touche chaque lettre</b>, une par une, pour entendre son nom.', target: '#tiles', hand: 'tap' },
  { title: 'Crée ton mot', text: '<b>Fais glisser chaque lettre</b>, une par une, dans une case. Tu peux aussi toucher une lettre puis une case.', target: '.atelier-top, #cases', hand: 'drag' },
  { title: 'Choisis les voyelles', text: '', target: '#case-vowels', hand: 'tapv' },
];

function startTuto() {
  const st = stepDef(UI.step);
  if (UI.view !== 'step' || UI.tab !== 'atelier' || !isBuilderStep(st)) return;
  endTuto(false);
  UI.atelier.cases = [null, null, null];
  UI.atelier.tileMark = null;
  UI.atelier.heard = new Set();
  renderAtelier($('#panel'), st);
  UI.tuto = { i: 0 };
  document.body.append(h('div', { class: 'tuto-dim', id: 'tuto-dim' }), h('div', { class: 'tuto-frame', id: 'tuto-frame' }),
    h('div', { class: 'tuto-hand', id: 'tuto-hand' }, '👆'), h('div', { class: 'tuto-bubble', id: 'tuto-bubble' }));
  showTutoStep();
  window.addEventListener('resize', placeTuto);
  window.addEventListener('scroll', placeTuto, { passive: true });
}

function tutoCount() {
  const T = UI.tuto; if (!T) return 0;
  const A = UI.atelier;
  if (T.i === 0) return Math.min(3, A.heard.size);
  if (T.i === 1) return A.cases.filter(Boolean).length;
  return A.cases.filter(c => c && c.mark).length;
}

function showTutoStep() {
  const T = UI.tuto; if (!T) return;
  const s = TUTO[T.i];
  let text = s.text;
  if (T.i === 2) {
    const c = UI.atelier.cases;
    const nm = k => c[k] ? `<span class="ar">${c[k].ch}</span>` : '';
    text = `Sous ${nm(0)} la <b>fatha</b>, sous ${nm(1)} la <b>damma</b>, sous ${nm(2)} la <b>kasra</b> : tu lis <b>${c[0] ? sylTr({ ch: c[0].ch, mark: 'a' }) : ''}, ${c[1] ? sylTr({ ch: c[1].ch, mark: 'u' }) : ''}, ${c[2] ? sylTr({ ch: c[2].ch, mark: 'i' }) : ''}</b>.`;
  }
  const n = tutoCount();
  $('#tuto-bubble').innerHTML = `<small class="tb-step">Étape ${T.i + 1} sur 3</small><h3>${s.title}</h3><p>${text}</p>
    <div class="tb-foot"><button class="tb-skip">Passer le tuto</button><span class="tb-count"><i></i>À toi ! ${n} / 3</span></div>`;
  $('.tb-skip').onclick = () => endTuto(true);
  setTimeout(() => {
    const target = $(s.target.split(',')[0].trim());
    if (target) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(placeTuto, 350);
  }, 30);
  placeTuto();
}

function placeTuto() {
  const T = UI.tuto; if (!T) return;
  const s = TUTO[T.i];
  const rects = s.target.split(',').map(sel => $(sel.trim())).filter(Boolean).map(e => e.getBoundingClientRect());
  if (!rects.length) return;
  const r = { left: Math.min(...rects.map(x => x.left)), top: Math.min(...rects.map(x => x.top)), right: Math.max(...rects.map(x => x.right)), bottom: Math.max(...rects.map(x => x.bottom)) };
  const pad = 8;
  const f = $('#tuto-frame');
  Object.assign(f.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.right - r.left + pad * 2 + 'px', height: r.bottom - r.top + pad * 2 + 'px' });
  const b = $('#tuto-bubble');
  const bw = Math.min(360, innerWidth - 24);
  b.style.width = bw + 'px';
  b.style.left = Math.max(12, Math.min(innerWidth - bw - 12, (r.left + r.right) / 2 - bw / 2)) + 'px';
  const below = r.bottom + pad + 14;
  const bh = b.offsetHeight || 170;
  b.style.top = (below + bh < innerHeight ? below : Math.max(12, r.top - pad - 14 - bh)) + 'px';
  // main animée
  const hand = $('#tuto-hand');
  hand.className = 'tuto-hand ' + s.hand;
  let hx, hy;
  if (T.i === 0) {
    const tiles = $$('.tile'); const k = Math.min(tutoCount(), tiles.length - 1);
    const tr = tiles[k] && tiles[k].getBoundingClientRect();
    if (tr) { hx = tr.left + tr.width / 2; hy = tr.top + tr.height * 0.65; }
  } else if (T.i === 1) {
    const tiles = $$('.tile'); const k = Math.min(tutoCount(), tiles.length - 1);
    const tr = tiles[k] && tiles[k].getBoundingClientRect();
    const empty = $$('.case').find(c => !c.classList.contains('full'));
    const cr = empty && empty.getBoundingClientRect();
    if (tr) { hx = tr.left + tr.width / 2; hy = tr.top + tr.height * 0.6; }
    if (tr && cr) { hand.style.setProperty('--dx', (cr.left + cr.width / 2 - hx) + 'px'); hand.style.setProperty('--dy', (cr.top + cr.height / 2 - hy) + 'px'); }
  } else {
    const btn = $$('.cv:not(.empty) .cv-btn')[0];
    const br = btn && btn.getBoundingClientRect();
    if (br) { hx = br.left + br.width / 2; hy = br.top + br.height * 0.6; }
  }
  if (hx != null) { hand.style.left = hx - 16 + 'px'; hand.style.top = hy - 6 + 'px'; hand.hidden = false; } else hand.hidden = true;
}

function tutoProgress() {
  const T = UI.tuto; if (!T) return;
  const n = tutoCount();
  const c = $('.tb-count'); if (c) c.innerHTML = `<i></i>À toi ! ${n} / 3`;
  if (n >= 3) {
    const step = T.i;
    T.i = -1; // évite les doubles déclenchements
    setTimeout(() => {
      if (!UI.tuto) return;
      if (step >= 2) {
        endTuto(true);
        confetti();
        toast('Bravo, tu as lu ton premier mot ! 🎉');
        setTimeout(readWord, 400);
      } else { UI.tuto.i = step + 1; Sound.fx('good'); showTutoStep(); }
    }, 700);
  } else {
    setTimeout(placeTuto, 60);
  }
}

function endTuto(markDone) {
  if (!UI.tuto) return;
  UI.tuto = null;
  ['#tuto-dim', '#tuto-frame', '#tuto-hand', '#tuto-bubble'].forEach(s => { const e = $(s); if (e) e.remove(); });
  window.removeEventListener('resize', placeTuto);
  window.removeEventListener('scroll', placeTuto);
  if (markDone) Store.set({ tutoDone: true });
}

/* =========================================================
   COURS EN BREF
   ========================================================= */
function renderCourse(panel, st) {
  panel.innerHTML = '';
  panel.className = 'card panel course';
  put(panel, h('h2', null, '📘 Cours en bref'));
  if (st.type === 'letters') {
    put(panel, h('p', { class: 'muted' }, 'L\'arabe se lit de droite à gauche. Chaque lettre change un peu de forme selon sa place dans le mot. Les petites voyelles se posent dessus (fatha, damma) ou dessous (kasra).'));
    st.letters.forEach(ch => {
      const L = LETTERS[ch];
      const joins = !NON_JOINING.has(ch);
      const forms = joins ? [['Seule', ch], ['Début', ch + ZWJ], ['Milieu', ZWJ + ch + ZWJ], ['Fin', ZWJ + ch]] : [['Seule', ch], ['Fin', ZWJ + ch]];
      put(panel, h('section', { class: 'letter-card', style: { '--c': L.color } },
        h('div', { class: 'lc-head' },
          h('button', { class: 'tile', style: { '--c': L.color }, onclick: () => sayName(ch) }, h('span', { class: 'ar' }, ch)),
          h('div', null, h('h3', null, L.name, ' ', h('span', { class: 'ar' }, L.ar)), h('p', null, L.tip))),
        h('div', { class: 'lc-body' },
          h('div', { class: 'lc-mouth', html: mouthSVG(L.zone, L.color) }),
          h('div', null,
            h('small', { class: 'muted' }, '📍 ' + ZONES[L.zone].label),
            h('div', { class: 'lc-syl' }, ['a', 'i', 'u'].map(m => h('button', { class: 'chip', onclick: () => saySyl({ ch, mark: m }) }, h('span', { class: 'ar' }, sylAr({ ch, mark: m })), h('small', null, sylTr({ ch, mark: m }))))),
            h('div', { class: 'lc-forms', dir: 'rtl' }, forms.map(([lab, f]) => h('span', null, h('b', { class: 'ar' }, f), h('small', null, lab)))),
            !joins ? h('small', { class: 'muted' }, 'Cette lettre ne s\'attache jamais à la lettre qui suit.') : null))));
    });
  } else {
    const L = LESSONS[st.type];
    put(panel, h('p', null, L.intro),
      h('div', { class: 'lesson-points' }, L.points.map(([ar, tr, ex]) => h('button', { class: 'lesson-pt', onclick: () => Sound.say(ar) },
        h('span', { class: 'ar' }, ar), h('b', null, tr), h('small', null, ex), icon('sound')))));
    if (st.type === 'sun' || st.type === 'moon') {
      put(panel, 
        h('h3', null, '☀️ Les 14 lettres solaires'), h('p', { class: 'ar letter-list', dir: 'rtl' }, SUN.join('  ')),
        h('h3', null, '🌙 Les 14 lettres lunaires'), h('p', { class: 'ar letter-list', dir: 'rtl' }, MOON.join('  ')),
        h('p', { class: 'muted' }, 'Astuce : dans ash-shams (le soleil), le ل disparaît ; dans al-qamar (la lune), on l\'entend.'));
    }
  }
  put(panel, h('button', { class: 'btn btn-primary wide', onclick: () => go('#/step/' + st.n + '/atelier') }, 'Aller à l\'atelier', icon('arrowR')));
}

/* =========================================================
   EXERCICES
   ========================================================= */
function levelsFor(st) {
  if (st.type === 'letters') return [
    ['noms', 'Le nom des lettres'], ['voyelles', 'Les voyelles'], ['lettres', 'Les lettres'], ['syllabes', `Les ${st.letters.length * 3} syllabes`],
    ['mots2', 'Mots de 2 lettres'], ['mots3', 'Mots de 3 lettres'], ['lis', 'Je lis tout seul'], ['dictee', 'Dictée']];
  if (st.type === 'sun' || st.type === 'moon') return [['sunmoon', 'Soleil ou lune ?'], ['ecoute', 'Écoute et trouve'], ['lis', 'Je lis tout seul']];
  if (st.type === 'read') return [['ecoute', 'Écoute et trouve'], ['lis', 'Je lis tout seul']];
  const l = [['mots2', 'Mots de 2 lettres'], ['mots3', 'Mots de 3 lettres'], ['lis', 'Je lis tout seul'], ['dictee', 'Dictée']];
  if (st.type !== 'shadda' && st.type !== 'sukun') l.unshift(['syllabes', 'Les syllabes']);
  return l;
}

function renderExercises(panel, st) {
  panel.innerHTML = '';
  document.body.classList.toggle('quiz-on', !!UI.quiz);
  panel.className = 'card panel exos';
  if (UI.quiz) return renderQuiz(panel);
  const defiStars = Store.getStars(st.n, 'defi');
  const levels = levelsFor(st);
  const open = Store.defiDone(st.n);
  put(panel, 
    h('div', { class: 'exos-head' }, h('h2', null, 'Exercices'), h('span', { class: 'star-pill', html: ICON.star + ' ' + Store.stepStars(st.n) + ' / ' + (levels.length + 1) * 3 })),
    h('p', { class: 'muted' }, open ? 'Bravo, la suite est ouverte ! Gagne 3 étoiles à chaque niveau.' : 'Termine ce court défi pour débloquer la suite : 8 questions, 2 minutes.'),
    h('button', { class: 'defi-card' + (defiStars ? ' done' : ''), onclick: () => startQuiz(st, 'defi') },
      h('span', { class: 'defi-ic' }, '🎯'),
      h('span', { class: 'defi-txt' }, h('b', null, 'Défi découverte'), h('small', null, '8 questions · 2 minutes · ' + (open ? 'réussi !' : 'termine-le pour débloquer la suite')), starRow(defiStars)),
      h('span', { class: 'ic', html: ICON.play })),
    h('p', { class: 'levels-label' }, open ? 'Les niveaux :' : 'Termine le défi pour débloquer la suite et tous ces niveaux :'),
    h('div', { class: 'levels' }, levels.map(([id, name], k) => {
      const s = Store.getStars(st.n, id);
      return h('button', {
        class: 'level' + (open ? '' : ' locked') + (s ? ' done' : ''),
        style: { '--c': PALETTE[k % PALETTE.length] },
        onclick: () => open ? startQuiz(st, id) : toast('Termine d\'abord le défi découverte 🎯'),
      }, h('span', { class: 'lv-ic' }, open ? String(k + 1) : h('span', { class: 'ic', html: ICON.lock })), h('span', { class: 'lv-txt' }, h('b', null, name), open ? starRow(s) : null));
    })),
  );
}

function starRow(n) {
  return h('span', { class: 'stars' }, [1, 2, 3].map(i => h('span', { class: 'ic' + (i <= n ? ' on' : ''), html: ICON.star })));
}

/* ---------- Générateurs de questions ---------- */
const sylOf = (ch, mark) => ({ ch, mark, shadda: false });
function distinctOptions(target, makeOther, keyFn, n = 3) {
  const opts = [target]; const keys = new Set([keyFn(target)]);
  let guard = 0;
  while (opts.length < n && guard++ < 200) {
    const o = makeOther(); const k = keyFn(o);
    if (!keys.has(k)) { keys.add(k); opts.push(o); }
  }
  return shuffle(opts);
}
function variantWord(st, sylls, pool) {
  const w = sylls.map(s => Object.assign({}, s));
  const k = Math.floor(Math.random() * w.length);
  const r = Math.random();
  if (st.type === 'long' && r < 0.6) {
    const map = { a: 'aa', i: 'ii', u: 'uu', aa: 'a', ii: 'i', uu: 'u' };
    const j = w.findIndex(s => ['aa', 'ii', 'uu'].includes(s.mark));
    const t = r < 0.3 && j >= 0 ? j : k; w[t].mark = map[w[t].mark] || 'a';
  } else if (st.type === 'sukun' && r < 0.6) {
    const j = w.findIndex(s => s.mark === 'o'); if (j >= 0) w[j].mark = pick(['a', 'i', 'u']); else w[k].mark = pick(['a', 'i', 'u']);
  } else if (st.type === 'tanwin' && r < 0.6) {
    const last = w[w.length - 1]; last.mark = pick(['an', 'in', 'un', 'a', 'i', 'u'].filter(m => m !== last.mark));
  } else if (st.type === 'shadda' && r < 0.5) {
    const j = w.findIndex(s => s.shadda); if (j >= 0) w[j].shadda = false; else w[k].mark = pick(['a', 'i', 'u']);
  } else if (r < 0.75) {
    const ok = ['a', 'i', 'u'].filter(m => m !== w[k].mark);
    if (MARKS[w[k].mark] && ['a', 'i', 'u'].includes(w[k].mark)) w[k].mark = pick(ok); else w[k].ch = pick(pool.filter(c => c !== w[k].ch && c !== 'ا'));
  } else {
    w[k].ch = pick(pool.filter(c => c !== w[k].ch && (k === 0 || c !== 'ا')));
  }
  return w;
}

function makeQuestion(st, level) {
  const cum = isLetterStep(st) ? cumulativeLetters(st.n) : LETTER_ORDER.filter(c => c !== 'ا');
  const main = isLetterStep(st) ? st.letters : cum;
  const others = (t, n) => {
    const pool = shuffle([...main.filter(c => c !== t), ...shuffle(cum.filter(c => c !== t && !main.includes(c)))]);
    return pool.slice(0, n);
  };
  const letterOpt = ch => ({ key: ch, label: ch, ar: true, color: LETTERS[ch].color });
  const sylOpt = s => ({ key: sylAr(s), label: sylAr(s), ar: true, color: LETTERS[s.ch].color });
  const wordOpt = w => ({ key: wordAr(w), label: wordAr(w), ar: true });

  switch (level) {
    case 'noms': {
      const t = pick(main);
      return { tag: 'Les lettres', prompt: 'Écoute le nom et trouve la lettre', say: nameAr(t), rate: 0.8, answer: t,
        options: shuffle([t, ...others(t, 2)]).map(letterOpt) };
    }
    case 'voyelles': {
      const t = pick(main), m = pick(['a', 'i', 'u']);
      return { tag: 'Les voyelles', prompt: 'Écoute et trouve la bonne voyelle', say: sylAr(sylOf(t, m)), answer: sylAr(sylOf(t, m)),
        options: shuffle(['a', 'i', 'u']).map(x => sylOpt(sylOf(t, x))) };
    }
    case 'lettres': {
      const t = pick(main), m = pick(['a', 'i', 'u']);
      return { tag: 'Les lettres', prompt: 'Écoute et trouve la lettre', say: sylAr(sylOf(t, m)), answer: sylAr(sylOf(t, m)),
        options: shuffle([t, ...others(t, 2)]).map(c => sylOpt(sylOf(c, m))) };
    }
    case 'syllabes': {
      const marks = st.type === 'letters' ? ['a', 'i', 'u'] : st.focus.concat(['a', 'i', 'u']);
      const letters = isLetterStep(st) ? main : shuffle(cum).slice(0, 4);
      const all = letters.flatMap(c => marks.map(m => sylOf(c, m)));
      const t = isLetterStep(st) ? pick(all) : sylOf(pick(letters), pick(st.focus));
      const sameLetter = all.filter(s => s.ch === t.ch);
      const opts = distinctOptions(t, () => (Math.random() < 0.6 ? pick(sameLetter) : pick(all)), sylAr);
      return { tag: 'Les syllabes', prompt: 'Écoute et trouve la syllabe', say: sylAr(t), answer: sylAr(t), options: opts.map(sylOpt) };
    }
    case 'mots2': case 'mots3': case 'mots': {
      const len = level === 'mots3' ? 3 : 2;
      const w = genWord(st, len);
      const opts = distinctOptions(w, () => variantWord(st, w, cum), wordAr);
      return { tag: 'Les mots', prompt: 'Écoute et trouve le mot', say: wordAr(w), answer: wordAr(w), options: opts.map(wordOpt) };
    }
    case 'lis': {
      if (st.type === 'sun' || st.type === 'moon' || st.type === 'read') {
        const pool = st.type === 'read' ? READ_WORDS : Object.entries(ARTICLE_WORDS).filter(([c]) => (st.type === 'sun' ? SUN : MOON).includes(c) || Math.random() < 0.3).map(([, v]) => v);
        const t = pick(pool);
        const opts = distinctOptions(t, () => pick(pool), x => x[1]);
        return { tag: 'Je lis tout seul', prompt: 'Lis le mot et choisis sa prononciation', show: t[0], say: t[0], answer: t[1], sayAfter: true,
          options: opts.map(o => ({ key: o[1], label: o[1], ar: false })) };
      }
      const w = genWord(st, Math.random() < 0.5 ? 2 : 3);
      const opts = distinctOptions(w, () => variantWord(st, w, cum), wordTr);
      return { tag: 'Je lis tout seul', prompt: 'Lis le mot et choisis sa prononciation', show: wordAr(w), showSylls: w, say: wordAr(w), answer: wordTr(w), sayAfter: true,
        options: opts.map(o => ({ key: wordTr(o), label: wordTr(o), ar: false })) };
    }
    case 'dictee': {
      const w = genWord(st, Math.random() < 0.5 ? 2 : 3);
      const extra = [];
      let guard = 0;
      while (extra.length < 3 && guard++ < 50) {
        const v = variantWord(st, w, cum)[Math.floor(Math.random() * w.length)];
        if (!w.concat(extra).some(s => sylAr(s) === sylAr(v))) extra.push(v);
      }
      return { kind: 'build', tag: 'Dictée', prompt: 'Écoute et écris le mot avec les syllabes', say: wordAr(w), answer: wordAr(w), target: w,
        pieces: shuffle(w.concat(extra)).map(s => ({ key: sylAr(s), label: sylAr(s), color: LETTERS[s.ch].color })) };
    }
    case 'sunmoon': {
      const ch = pick(Math.random() < 0.65 ? (st.type === 'sun' ? SUN : MOON) : LETTER_ORDER);
      const [ar] = ARTICLE_WORDS[ch];
      return { kind: 'sunmoon', tag: 'Soleil ou lune ?', prompt: 'Ce mot commence par une lettre…', show: ar, say: ar, sayAfter: true, answer: SUN.includes(ch) ? 'sun' : 'moon',
        options: [{ key: 'sun', label: '☀️ Solaire', ar: false }, { key: 'moon', label: '🌙 Lunaire', ar: false }] };
    }
    case 'ecoute': {
      const pool = st.type === 'read' ? READ_WORDS : Object.values(ARTICLE_WORDS);
      const t = pick(st.type === 'read' ? pool : Object.entries(ARTICLE_WORDS).filter(([c]) => (st.type === 'sun' ? SUN : MOON).includes(c)).map(([, v]) => v));
      const opts = distinctOptions(t, () => pick(pool), x => x[0]);
      return { tag: 'Écoute et trouve', prompt: 'Écoute et trouve le mot', say: t[0], answer: t[0], options: opts.map(o => ({ key: o[0], label: o[0], ar: true })) };
    }
  }
}

function buildQuestions(st, level) {
  const n = level === 'dictee' ? 6 : 8;
  let plan;
  if (level === 'defi') {
    const lv = levelsFor(st).map(l => l[0]).filter(l => l !== 'dictee');
    if (st.type === 'letters') plan = ['noms', 'noms', 'voyelles', 'noms', 'lettres', 'voyelles', 'syllabes', 'mots2'];
    else plan = Array.from({ length: 8 }, (_, i) => lv[i % lv.length]);
  } else plan = Array(n).fill(level);
  const qs = []; const seen = new Set();
  plan.forEach(l => {
    let q, guard = 0;
    do { q = makeQuestion(st, l); } while (seen.has(q.say + q.answer) && guard++ < 10);
    seen.add(q.say + q.answer);
    qs.push(q);
  });
  return qs;
}

function startQuiz(st, level) {
  Sound.unlock();
  const name = level === 'defi' ? 'Défi découverte' : (levelsFor(st).find(l => l[0] === level) || [])[1];
  UI.quiz = { step: st.n, level, name, qs: buildQuestions(st, level), i: 0, errors: 0, good: 0, streak: 0, best: 0, answered: false, built: [] };
  renderExercises($('#panel'), st);
}

function renderQuiz(panel) {
  const Q = UI.quiz;
  document.body.classList.add('quiz-on');
  const st = stepDef(Q.step);
  panel.innerHTML = '';
  if (Q.i >= Q.qs.length) return renderBravo(panel, st);
  const q = Q.qs[Q.i];
  Q.answered = false; Q.built = [];

  const head = h('div', { class: 'quiz-head' },
    h('button', { class: 'round small', 'aria-label': 'Quitter', onclick: () => { UI.quiz = null; renderExercises(panel, st); }, html: ICON.close }),
    h('div', { class: 'progress' }, h('i', { style: { width: (Q.i / Q.qs.length * 100) + '%' } })),
    h('span', { class: 'streak' + (Q.streak >= 2 ? ' hot' : '') }, '🔥 ', Q.streak));

  const body = h('div', { class: 'quiz-body' },
    h('small', { class: 'quiz-tag' }, (Q.level === 'defi' ? 'Défi découverte · ' : '') + q.tag),
    h('h2', null, q.prompt));

  if (q.show) {
    const shown = h('button', { class: 'show-word ar', dir: 'rtl', onclick: () => Q.answered && Sound.say(q.say) });
    if (q.showSylls) q.showSylls.forEach((s, k) => {
      const prev = q.showSylls[k - 1], next = q.showSylls[k + 1], str = sylAr(s);
      shown.append(h('span', { style: { color: LETTERS[s.ch].color } }, (prev && joinsNext(sylAr(prev)) ? ZWJ : '') + str + (next && joinsNext(str) ? ZWJ : '')));
    }); else shown.textContent = q.show;
    body.append(shown);
  } else {
    body.append(h('button', { class: 'listen', onclick: () => playQ(q) }, h('span', { class: 'ic', html: ICON.sound }), h('small', null, 'Appuie pour écouter')));
  }

  if (q.kind === 'build') {
    const slots = h('div', { class: 'build-slots', dir: 'rtl', id: 'slots' });
    const pieces = h('div', { class: 'build-pieces', dir: 'rtl' }, q.pieces.map((p, k) => h('button', {
      class: 'piece', style: { '--c': p.color }, 'data-k': k,
      onclick: e => { if (Q.answered || e.currentTarget.disabled) return; e.currentTarget.disabled = true; Q.built.push(k); Sound.fx('pop'); drawSlots(q); if (Q.built.length === q.target.length) checkBuild(q); },
    }, h('span', { class: 'ar' }, p.label))));
    body.append(slots, pieces);
    setTimeout(() => drawSlots(q));
  } else {
    body.append(h('div', { class: 'options' + (q.options.length === 2 ? ' two' : '') + (q.options[0].ar ? '' : ' latin-list') }, q.options.map((o, k) => h('button', {
      class: 'opt' + (o.ar ? '' : ' latin'), 'data-key': o.key,
      onclick: e => answer(q, o, e.currentTarget),
    }, h('small', null, k + 1), h('span', { class: o.ar ? 'ar' : '' }, o.label)))));
  }

  put(panel, head, body);
  if (!q.show) setTimeout(() => { if (UI.quiz === Q && Sound.unlocked) playQ(q); }, 350);
}

function playQ(q) {
  const b = $('.listen'); if (b) { b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }
  return Sound.say(q.say, { rate: q.rate || 0.7 });
}

function drawSlots(q) {
  const Q = UI.quiz, slots = $('#slots'); if (!slots) return;
  slots.innerHTML = '';
  q.target.forEach((_, i) => {
    const k = Q.built[i];
    const p = k != null ? q.pieces[k] : null;
    slots.append(h('button', {
      class: 'slot' + (p ? ' full' : ''), style: p ? { '--c': p.color } : null,
      onclick: () => { if (Q.answered || k == null) return; Q.built.splice(i, 1); const el = $(`.piece[data-k="${k}"]`); if (el) el.disabled = false; drawSlots(q); },
    }, p ? h('span', { class: 'ar' }, p.label) : h('small', null, i + 1)));
  });
}

function checkBuild(q) {
  const Q = UI.quiz;
  const got = Q.built.map(k => q.pieces[k].key).join('');
  const ok = got === q.answer;
  $('#slots').classList.add(ok ? 'good' : 'bad');
  if (!ok) $('#slots').after(h('div', { class: 'correction' }, 'La bonne réponse : ', h('span', { class: 'ar' }, q.answer)));
  scoreAnswer(ok, q);
  if (ok) cheer(true, $('#slots'), $('.build-pieces'));
}

function answer(q, o, el) {
  const Q = UI.quiz;
  if (Q.answered) return;
  const ok = o.key === q.answer;
  el.classList.add(ok ? 'good' : 'bad');
  if (!ok) $$('.opt').forEach(b => { if (b.dataset.key === q.answer) b.classList.add('good', 'reveal'); });
  scoreAnswer(ok, q);
  cheer(ok, ok ? el : $('.opt.reveal'), $('.options'));
}

const PRAISE = ['Génial !', 'Bravo !', 'Super !', 'Excellent !', 'Parfait !', 'Bien joué !'];
// +1 qui s'envole, confettis sur la bonne réponse, et un mot sous les réponses
function cheer(ok, target, after) {
  if (!after) return;
  const Q = UI.quiz;
  const msg = ok ? (Q && Q.streak >= 3 ? Q.streak + ' de suite, ' + pick(PRAISE).toLowerCase() : pick(PRAISE)) : 'Presque ! Écoute bien la bonne réponse';
  const old = $('.praise'); if (old) old.remove();
  after.after(h('div', { class: 'praise ' + (ok ? 'ok' : 'ko') }, msg));
  if (!ok || !target) return;
  target.append(h('b', { class: 'plus-one' }, '+1'));
  const colors = ['#FF6B4A', '#12B39A', '#4A6CFF', '#F5A300', '#B657F2', '#FF4F8B'];
  const burst = h('span', { class: 'burst', 'aria-hidden': 'true' });
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 46;
    burst.append(h('i', { style: { background: pick(colors), '--x': Math.cos(a) * d + 'px', '--y': Math.sin(a) * d - 20 + 'px', '--r': Math.random() * 360 + 'deg' } }));
  }
  target.append(burst);
}

function scoreAnswer(ok, q) {
  const Q = UI.quiz;
  Q.answered = true;
  if (ok) { Q.good++; Q.streak++; Q.best = Math.max(Q.best, Q.streak); Sound.fx('good'); }
  else { Q.errors++; Q.streak = 0; Sound.fx('bad'); }
  const s = $('.streak'); if (s) { s.lastChild.textContent = Q.streak; s.classList.toggle('hot', Q.streak >= 2); if (ok) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } }
  const bar = $('.progress i'); if (bar) bar.style.width = ((Q.i + 1) / Q.qs.length * 100) + '%';
  const next = () => { if (UI.quiz !== Q) return; Q.i++; renderQuiz($('#panel')); };
  const wait = ok ? 950 : 1900;
  if (q.sayAfter || !ok) setTimeout(() => Sound.say(q.say, { rate: 0.7 }).then(() => setTimeout(next, 500)), 450);
  else setTimeout(next, wait);
}

function renderBravo(panel, st) {
  const Q = UI.quiz;
  const total = Q.qs.length;
  const stars = Q.errors === 0 ? 3 : Q.errors <= 2 ? 2 : 1;
  const firstDefi = Q.level === 'defi' && !Store.defiDone(st.n);
  Store.setStars(st.n, Q.level, stars);
  Sound.fx('win');
  confetti();
  const next = st.n < 16 ? st.n + 1 : null;
  put(panel, h('div', { class: 'bravo' },
    h('div', { class: 'bravo-stars' }, [1, 2, 3].map(i => h('span', { class: 'ic big' + (i <= stars ? ' on' : ''), style: { animationDelay: (i * 0.18) + 's' }, html: ICON.star }))),
    h('h2', null, stars === 3 ? 'Bravo, parfait !' : stars === 2 ? 'Bravo, très bien !' : 'Bravo, continue !'),
    h('p', null, `${Q.good} bonnes réponses sur ${total} · meilleure série 🔥 ${Q.best}`),
    firstDefi && next ? h('p', { class: 'unlock' }, '🔓 L\'étape ' + next + ' et tous les niveaux sont débloqués !') : null,
    h('div', { class: 'bravo-actions' },
      h('button', { class: 'btn btn-light', onclick: () => startQuiz(st, Q.level) }, 'Recommencer'),
      h('button', { class: 'btn btn-dark', onclick: () => { UI.quiz = null; renderStep(); } }, 'Voir les niveaux'),
      firstDefi && next ? h('button', { class: 'btn btn-primary', onclick: () => go('#/step/' + next) }, 'Étape ' + next, icon('arrowR')) : null)));
  // met à jour le compteur d'étoiles de l'onglet
  const ts = $('.tab-stars'); if (ts) ts.innerHTML = ICON.star + ' ' + Store.stepStars(st.n);
  const dot = $('.tab .dot'); if (dot && Store.defiDone(st.n)) dot.remove();
}

/* ---------- Clavier (Mac) : 1 à 4 = répondre, R = réécouter, Retour = effacer, Échap = quitter ---------- */
document.addEventListener('keydown', e => {
  if (UI.view !== 'step' || UI.tab !== 'exos' || !UI.quiz || e.metaKey || e.ctrlKey || e.altKey) return;
  const Q = UI.quiz, q = Q.qs[Q.i];
  if (e.key === 'Escape') { UI.quiz = null; renderExercises($('#panel'), stepDef(Q.step)); return; }
  if (!q || Q.answered) return;
  if (e.key === 'r' || e.key === 'R') { e.preventDefault(); Sound.say(q.say, { rate: q.rate || 0.7 }); return; }
  if (/^[1-9]$/.test(e.key)) {
    const b = q.kind === 'build' ? $$('.piece')[+e.key - 1] : $$('.opt')[+e.key - 1];
    if (b) { e.preventDefault(); b.click(); }
  }
  if (q.kind === 'build' && e.key === 'Backspace') { e.preventDefault(); const last = $$('#slots .slot.full').pop(); if (last) last.click(); }
});

/* ---------- Petits effets ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

function confetti() {
  const colors = ['#FF6B4A', '#12B39A', '#4A6CFF', '#F5A300', '#B657F2', '#FF4F8B'];
  const wrap = h('div', { class: 'confetti' });
  for (let i = 0; i < 60; i++) {
    wrap.append(h('i', { style: { left: Math.random() * 100 + 'vw', background: pick(colors), animationDelay: Math.random() * 0.4 + 's', animationDuration: 1.6 + Math.random() * 1.2 + 's', transform: `rotate(${Math.random() * 360}deg)` } }));
  }
  document.body.append(wrap);
  setTimeout(() => wrap.remove(), 3200);
}

/* ---------- Son : bandeau et aide ---------- */
function updateSoundBanner(status) {
  const b = $('#sound-banner');
  if (!b) return;
  b.className = 'sound-banner';
  if (status === 'locked') {
    b.innerHTML = '🔇 Son bloqué : touche ici pour l\'activer';
    b.hidden = false;
  } else if (status === 'novoice' && !UI._noVoiceDismissed && !['coran', 'sourate'].includes(UI.view)) {
    b.classList.add('warn');
    b.innerHTML = '🗣️ Pas de voix arabe trouvée. Touche ici pour savoir l\'installer';
    b.hidden = false;
  } else if (status === 'unsupported') {
    b.classList.add('warn');
    b.innerHTML = 'Ce navigateur ne sait pas lire à voix haute. Essaie Safari ou Chrome.';
    b.hidden = false;
  } else b.hidden = true;
}

function soundHelp() {
  Sound.unlock();
  Sound.say('أَهْلًا وَسَهْلًا', { rate: 0.8 });
  if (Sound.current === 'novoice' || Sound.current === 'unsupported') showVoiceHelp();
  else toast('🔊 Tu dois entendre « ahlan wa sahlan ». Sinon, vérifie que le mode silencieux est coupé.');
}

function showVoiceHelp() {
  UI._noVoiceDismissed = true;
  const m = h('div', { class: 'modal', onclick: e => { if (e.target === m) m.remove(); } },
    h('div', { class: 'modal-card' },
      h('h3', null, '🗣️ Installer la voix arabe'),
      h('p', null, h('b', null, 'iPhone : '), 'Réglages › Accessibilité › Contenu énoncé › Voix › Arabe, puis télécharge « Maged » ou « Majed ».'),
      h('p', null, h('b', null, 'Mac : '), 'Réglages Système › Accessibilité › Contenu énoncé › Voix du système › Gérer les voix › Arabe.'),
      h('p', null, h('b', null, 'Android : '), 'Paramètres › Synthèse vocale › Moteur Google › Installer les données vocales › Arabe.'),
      h('p', { class: 'muted' }, 'Pense aussi à couper le mode silencieux de l\'iPhone. Puis recharge l\'app.'),
      h('button', { class: 'btn btn-dark wide', onclick: () => { m.remove(); updateSoundBanner(Sound.current); } }, 'Compris')));
  document.body.append(m);
}

/* ---------- Démarrage ---------- */
Store.init();
Account.init();
window.addEventListener('account-change', () => { if (UI.view === 'home') renderHome(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) Account.refresh(); });
Sound.onStatus = updateSoundBanner;
$('#sound-banner').addEventListener('click', () => {
  if (Sound.current === 'novoice') return showVoiceHelp();
  Sound.unlock(); Sound.say('بَ');
});
// Le premier geste, n'importe où, débloque le son (obligatoire sur iPhone)
document.addEventListener('pointerdown', () => Sound.unlock(), { once: true, capture: true });
Sound.init();
window.addEventListener("DOMContentLoaded", render);
