/* Révision des lettres (#/revision) : des questions courtes, une à la fois.
   Deux sortes : « Écoute et touche la bonne lettre » (on entend le nom) et « Quel son fait cette lettre ? »
   (on voit la lettre). Une bonne réponse du premier coup donne une étoile. Une erreur donne un indice,
   sans perte de vie, et la lettre revient vite : elle passe en tête de la prochaine série.
   Les lettres révisées sont celles des étapes commencées, plus celles marquées « Je la connais ».
   Progression dans Store : « revision » (par lettre : boîte et date de la prochaine révision)
   et « revisionEtoiles » (total des étoiles). */
'use strict';

const Revision = {
  SIZE: 8,                        // questions par série
  DAY: 86400000,
  INTERVALLES: [1, 2, 4, 8, 16],  // jours avant la prochaine révision, boîtes 1 à 5
  run: null,

  route() {
    if (location.hash !== '#/revision') { this.run = null; return false; }
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'revision';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.start();
    window.scrollTo(0, 0);
    return true;
  },

  etoiles() { return Store.state.revisionEtoiles || 0; },
  fiches() { return Store.state.revision || {}; },

  // Lettres à réviser : celles des étapes commencées, et celles marquées « Je la connais »
  pool() {
    const vues = STEPS.slice(0, Math.max(1, Store.state.currentStep || 1)).flatMap(s => s.letters || []);
    const apprises = Object.keys(Store.state.lettres || {});
    return [...new Set([...vues, ...apprises])].filter(ch => LETTERS[ch]);
  },

  start() {
    const pool = this.pool();
    if (!pool.length) { this.run = null; this.show(); return; }
    const fiches = this.fiches();
    // Les lettres dues (ou jamais revues) passent en premier, les plus anciennes d'abord
    const choisies = [...shuffle(pool)]
      .sort((a, b) => ((fiches[a] || {}).due || 0) - ((fiches[b] || {}).due || 0))
      .slice(0, this.SIZE);
    const queue = shuffle(choisies.map((ch, i) => this.question(ch, i % 2 === 1)));
    this.run = { queue, idx: 0, gagnees: 0, fini: false, rate: [], msg: '' };
    this.ecouter();
    this.show();
  },

  // Une question pour une lettre. « nom » : quel son (si la lettre a un son latin), sinon « écoute »
  question(ch, nom) {
    const L = LETTERS[ch];
    if (nom && L.tr) {
      const autres = [];
      for (const c of shuffle(LETTER_ORDER)) {
        if (c === ch || !LETTERS[c].tr || LETTERS[c].tr === L.tr || autres.some(x => LETTERS[x].tr === LETTERS[c].tr)) continue;
        autres.push(c);
        if (autres.length === 2) break;
      }
      return { type: 'nom', ch, bonne: L.tr, options: shuffle([L.tr, ...autres.map(c => LETTERS[c].tr)]) };
    }
    // Les mauvaises réponses viennent de préférence des lettres déjà vues
    const vues = this.pool().filter(c => c !== ch);
    const reste = LETTER_ORDER.filter(c => c !== ch && !vues.includes(c));
    const leurres = [...shuffle(vues), ...shuffle(reste)].slice(0, 2);
    return { type: 'ecoute', ch, bonne: ch, options: shuffle([ch, ...leurres]) };
  },

  // Enregistre une réponse : une bonne réponse du premier coup fait monter la lettre d'une boîte
  // et donne une étoile ; une erreur la remet en boîte 1, à réviser tout de suite.
  noter(ch, premierEssai) {
    const f = Object.assign({}, this.fiches());
    const boite = premierEssai ? Math.min(((f[ch] || {}).boite || 0) + 1, this.INTERVALLES.length) : 1;
    f[ch] = { boite, due: premierEssai ? Date.now() + this.INTERVALLES[boite - 1] * this.DAY : Date.now() };
    const patch = { revision: f };
    if (premierEssai) patch.revisionEtoiles = this.etoiles() + 1;
    Store.set(patch);
  },

  courante() { return this.run && this.run.queue[this.run.idx]; },

  // La lettre dont on cherche le nom se fait entendre
  ecouter() {
    const q = this.courante();
    if (q && q.type === 'ecoute') sayName(q.ch);
  },

  answer(v) {
    const r = this.run;
    if (!r || r.fini) return;
    const q = this.courante();
    const L = LETTERS[q.ch];
    if (v === q.bonne) {
      const premier = !r.rate.length;
      r.fini = true;
      this.noter(q.ch, premier);
      if (premier) r.gagnees += 1;
      Sound.fx('good');
      r.msg = (premier ? 'Oui ! ' : 'Oui, c\'est ça. ') + L.name + (L.tip ? ' : ' + L.tip : '');
      sayName(q.ch);
    } else {
      r.rate.push(v);
      this.noter(q.ch, false);
      Sound.fx('bad');
      r.msg = 'Pas tout à fait. ' + (q.type === 'ecoute' ? 'Réécoute la lettre et essaie encore.' : 'Indice : ' + L.tip);
      if (q.type === 'ecoute') sayName(q.ch);
    }
    this.show();
  },

  suivante() {
    const r = this.run;
    if (!r) return;
    r.idx += 1;
    r.fini = false;
    r.rate = [];
    r.msg = '';
    this.ecouter();
    this.show();
  },

  restart() { this.start(); },

  show() {
    const app = $('#app');
    app.replaceChildren();
    const r = this.run;
    const top = h('div', { class: 'rv-top' },
      h('a', { class: 'lf-back', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), ' Accueil'),
      h('span', { class: 'rv-etoiles' }, '⭐ ' + this.etoiles()));

    if (!r) {
      put(app, h('div', { class: 'rv-page' }, top,
        h('p', null, 'Commence par les lettres : touche « Je la connais » dans Lettres et formes.'),
        h('a', { class: 'btn btn-primary wide', href: '#/lettres' }, 'Voir les lettres')));
      return;
    }

    if (r.idx >= r.queue.length) {
      put(app, h('div', { class: 'rv-page' }, top,
        h('div', { class: 'rv-big' }, '🌙'),
        h('h1', { class: 'section-title' }, 'Bravo, révision finie !'),
        h('p', { class: 'rv-fin' }, '⭐ ' + r.gagnees + ' étoile' + (r.gagnees > 1 ? 's' : '') + ' dans cette série'),
        h('p', { class: 'muted' }, 'Ce qui a été raté reviendra plus vite la prochaine fois.'),
        h('button', { class: 'btn btn-primary wide', onclick: () => this.restart() }, 'Rejouer')));
      return;
    }

    const q = this.courante();
    const ecoute = q.type === 'ecoute';
    const consigne = ecoute ? 'Écoute, puis touche la bonne lettre' : 'Quel son fait cette lettre ?';
    const contenu = ecoute
      ? h('button', { class: 'rv-son', 'aria-label': 'Réécouter la lettre', onclick: () => sayName(q.ch) }, icon('sound'), ' Réécouter')
      : h('div', { class: 'rv-big', lang: 'ar' }, q.ch);

    const boutons = q.options.map(v => {
      const bonne = r.fini && v === q.bonne;
      const rate = r.rate.includes(v);
      return h('button', {
        class: 'rv-opt ' + (ecoute ? 'ar' : 'tr') + (bonne ? ' ok' : '') + (rate ? ' no' : ''),
        lang: ecoute ? 'ar' : null,
        disabled: r.fini || rate,
        onclick: () => this.answer(v),
      }, v);
    });

    put(app, h('div', { class: 'rv-page' }, top,
      h('div', { class: 'rv-track' }, h('div', { class: 'rv-fill', style: { width: (100 * r.idx / r.queue.length) + '%' } })),
      h('p', { class: 'muted' }, 'Question ' + (r.idx + 1) + ' / ' + r.queue.length),
      h('p', { class: 'rv-consigne' }, consigne),
      contenu,
      h('div', { class: 'rv-opts' }, boutons),
      h('p', { class: 'rv-msg', 'aria-live': 'polite' }, r.msg),
      r.fini ? h('button', { class: 'btn btn-primary rv-next', onclick: () => this.suivante() }, 'Suivant') : null));
  },
};

// Clavier : 1 à 3 pour répondre, R pour réécouter la lettre
document.addEventListener('keydown', e => {
  const q = Revision.courante();
  if (UI.view !== 'revision' || !q || Revision.run.fini || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= q.options.length) Revision.answer(q.options[n - 1]);
  else if (e.key.toLowerCase() === 'r' && q.type === 'ecoute') sayName(q.ch);
});
