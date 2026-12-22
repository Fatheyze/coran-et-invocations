/* Révision (#/revision) : des questions courtes, une à la fois.
   Trois sortes, en alternance : « Écoute, puis touche la bonne lettre » (on entend le nom),
   « Quel son fait cette lettre ? » (on voit la lettre), et des mots déjà vus dans le vocabulaire :
   « Comment dit-on « maison » ? » (une image, trois mots arabes) et « Que veut dire ce mot ? »
   (un mot arabe, trois images). Une bonne réponse du premier coup donne une étoile. Une erreur donne
   un indice, sans perte de vie, et la lettre revient vite : elle passe en tête de la prochaine série.
   Les lettres révisées sont celles des étapes commencées, plus celles marquées « Je la connais ».
   Les mots viennent de Store « vocabSeen » (mots déjà ouverts dans Vocabulaire).
   Progression dans Store : « revision » (par lettre : boîte et date de la prochaine révision)
   et « revisionEtoiles » (total des étoiles). */
'use strict';

const Revision = {
  SIZE: 8,                        // questions par série
  DAY: 86400000,
  INTERVALLES: [1, 2, 4, 8, 16],  // jours avant la prochaine révision, boîtes 1 à 5
  run: null,
  lettresSeules: false,           // #/revision-lettres : quiz des lettres seulement, lancé depuis « Lettres et formes »

  route() {
    const h0 = location.hash;
    if (h0 !== '#/revision' && h0 !== '#/revision-lettres') { this.run = null; return false; }
    this.lettresSeules = h0 === '#/revision-lettres';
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

  // Mots déjà vus dans le vocabulaire, un par mot arabe, avec une image
  mots() {
    const vus = Store.state.vocabSeen || {};
    const tous = (typeof VOCAB_THEMES !== 'undefined' ? VOCAB_THEMES : []).flatMap(t => t.words).filter(w => w.img && w.ar && w.fr && vus[w.ar]);
    return [...new Map(tous.map(w => [w.ar, w])).values()];
  },

  start() {
    const pool = this.pool();
    if (!pool.length) { this.run = null; this.show(); return; }
    const fiches = this.fiches();
    // Les lettres dues (ou jamais revues) passent en premier, les plus anciennes d'abord
    const choisies = [...shuffle(pool)]
      .sort((a, b) => ((fiches[a] || {}).due || 0) - ((fiches[b] || {}).due || 0))
      .slice(0, this.SIZE);
    const mots = this.mots();
    const queue = shuffle(choisies.map((ch, i) => {
      if (this.lettresSeules) return this.question(ch, i % 2 === 1);
      if (i % 3 === 2 && mots.length >= 3) { const q = this.questionMot(mots); if (q) return q; }
      return this.question(ch, i % 3 === 1);
    }));
    this.run = { queue, idx: 0, gagnees: 0, fini: false, rate: [], msg: '' };
    this.ecouter();
    this.show();
  },

  // Trois choix distincts pour une question : des leurres pris parmi les mots vus, dont la clé diffère
  leurres(mots, w, cle) {
    const out = [];
    for (const x of shuffle(mots)) {
      if (x[cle] === w[cle] || out.some(y => y[cle] === x[cle])) continue;
      out.push(x);
      if (out.length === 2) break;
    }
    return out;
  },

  // Mot vu : « Comment dit-on… ? » (image → mot arabe) ou « Que veut dire ce mot ? » (mot arabe → image)
  questionMot(mots) {
    const w = pick(mots);
    if (Math.random() < 0.5) {
      const autres = this.leurres(mots, w, 'ar');
      if (autres.length < 2) return null;
      return { type: 'mot-image', w, cls: 'ar', bonne: w.ar, options: shuffle([w.ar, ...autres.map(x => x.ar)]),
        ok: w.ar + ' veut dire « ' + w.fr + ' ».', indice: 'Pas tout à fait. Regarde bien l\'image.', son: null };
    }
    const autres = this.leurres(mots, w, 'img');
    if (autres.length < 2) return null;
    return { type: 'mot-sens', w, cls: 'em', bonne: w.img, options: shuffle([w.img, ...autres.map(x => x.img)]),
      ok: w.ar + ' veut dire « ' + w.fr + ' ».', indice: 'Pas tout à fait. Écoute le mot et essaie encore.', son: () => Sound.say(w.ar, { rate: 0.7 }), auto: true };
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
      return { type: 'nom', ch, cls: 'tr', bonne: L.tr, options: shuffle([L.tr, ...autres.map(c => LETTERS[c].tr)]),
        ok: L.name + (L.tip ? ' : ' + L.tip : ''), indice: 'Pas tout à fait. Indice : ' + L.tip, son: null, lettre: ch };
    }
    // Les mauvaises réponses viennent de préférence des lettres déjà vues
    const vues = this.pool().filter(c => c !== ch);
    const reste = LETTER_ORDER.filter(c => c !== ch && !vues.includes(c));
    const leurres = [...shuffle(vues), ...shuffle(reste)].slice(0, 2);
    return { type: 'ecoute', ch, cls: 'ar', bonne: ch, options: shuffle([ch, ...leurres]),
      ok: L.name + (L.tip ? ' : ' + L.tip : ''), indice: 'Pas tout à fait. Réécoute la lettre et essaie encore.', son: () => sayName(ch), auto: true, lettre: ch };
  },

  // Enregistre une réponse de lettre : une bonne réponse du premier coup fait monter la lettre d'une boîte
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

  // Le son de la question se fait entendre tout de suite (lettre à écouter, mot arabe)
  ecouter() {
    const q = this.courante();
    if (q && q.auto && q.son) q.son();
  },

  answer(v) {
    const r = this.run;
    if (!r || r.fini) return;
    const q = this.courante();
    if (v === q.bonne) {
      const premier = !r.rate.length;
      r.fini = true;
      if (premier) {
        r.gagnees += 1;
        if (q.lettre) this.noter(q.lettre, true); else Store.set({ revisionEtoiles: this.etoiles() + 1 });
      } else if (q.lettre) this.noter(q.lettre, false);
      Sound.fx('good');
      r.msg = (premier ? 'Oui ! ' : 'Oui, c\'est ça. ') + q.ok;
      if (q.lettre) sayName(q.lettre); else if (q.w) Sound.say(q.w.ar, { rate: 0.7 });
    } else {
      r.rate.push(v);
      if (q.lettre) this.noter(q.lettre, false);
      Sound.fx('bad');
      r.msg = q.indice;
      if (q.auto && q.son) q.son();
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
      h('a', { class: 'retour-site', href: this.lettresSeules ? '#/lettres' : '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), this.lettresSeules ? 'Les lettres' : 'Accueil'));
    const intro = (titre, texte) => [h('h1', { class: 'section-title' }, titre), h('p', { class: 'section-sub' }, texte)];

    if (!r) {
      put(app, h('div', { class: 'rv-page' }, top, ...intro('Révision', 'Commence par les lettres : touche « Je la connais » dans Lettres et formes.'),
        h('a', { class: 'btn btn-primary wide', href: '#/lettres' }, 'Voir les lettres')));
      return;
    }

    if (r.idx >= r.queue.length) {
      put(app, h('div', { class: 'rv-page' }, top,
        h('div', { class: 'rv-em' }, '🌙'),
        h('h1', { class: 'section-title' }, 'Bravo, révision finie !'),
        h('p', { class: 'rv-fin' }, '⭐ ' + r.gagnees + ' étoile' + (r.gagnees > 1 ? 's' : '') + ' dans cette série'),
        h('p', { class: 'muted' }, 'Ce qui a été raté reviendra plus vite la prochaine fois.'),
        h('button', { class: 'btn btn-primary wide', onclick: () => this.restart() }, 'Rejouer')));
      return;
    }

    const q = this.courante();
    const sonBouton = () => h('button', { class: 'rv-son', 'aria-label': 'Réécouter', onclick: () => q.son() }, icon('sound'), ' Réécouter');
    const consigne = { ecoute: 'Écoute, puis touche la bonne lettre', nom: 'Quel son fait cette lettre ?',
      'mot-image': 'Comment dit-on « ' + q.w?.fr + ' » ?', 'mot-sens': 'Que veut dire ce mot ?' }[q.type];
    const contenu = {
      ecoute: () => sonBouton(),
      nom: () => h('div', { class: 'rv-big', lang: 'ar' }, q.ch),
      'mot-image': () => h('div', { class: 'rv-big rv-em' }, q.w.img),
      'mot-sens': () => h('div', null, h('div', { class: 'rv-big', lang: 'ar' }, q.w.ar), sonBouton()),
    }[q.type]();

    const couleur = q.lettre ? LETTERS[q.lettre].color : '#0B7A69';
    const boutons = q.options.map(v => {
      const bonne = r.fini && v === q.bonne;
      const rate = r.rate.includes(v);
      return h('button', {
        class: 'rv-opt ' + q.cls + (bonne ? ' ok' : '') + (rate ? ' no' : ''),
        style: { '--c': q.type === 'ecoute' ? LETTERS[v].color : couleur },
        lang: q.cls === 'ar' ? 'ar' : null,
        disabled: r.fini || rate,
        onclick: () => this.answer(v),
      }, v);
    });

    put(app, h('div', { class: 'rv-page' }, top,
      ...intro('Révision', 'Écoute, regarde, puis touche la bonne réponse.'),
      h('p', { class: 'rv-intro' }, '⭐ ' + this.etoiles() + ' · question ' + (r.idx + 1) + ' / ' + r.queue.length),
      h('div', { class: 'lf-track' }, h('div', { class: 'lf-fill', style: { width: (100 * r.idx / r.queue.length) + '%' } })),
      h('div', { class: 'rv-carte', style: { '--c': couleur } },
        h('p', { class: 'rv-consigne' }, consigne),
        contenu),
      h('div', { class: 'rv-opts' }, boutons),
      h('p', { class: 'rv-msg', 'aria-live': 'polite' }, r.msg),
      r.fini ? h('button', { class: 'lf-appris on rv-next', onclick: () => this.suivante() }, 'Suivant') : null));
  },
};

// Clavier : 1 à 3 pour répondre, R pour réécouter le son de la question
document.addEventListener('keydown', e => {
  const q = Revision.courante();
  if (UI.view !== 'revision' || !q || Revision.run.fini || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= q.options.length) Revision.answer(q.options[n - 1]);
  else if (e.key.toLowerCase() === 'r' && q.son) q.son();
});
