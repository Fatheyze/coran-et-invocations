/* Quiz d'une sourate (#/quiz-coran/N) : on lit un verset en arabe, il faut retrouver sa traduction
   parmi 4 propositions prises dans la même sourate. 5 questions tirées au hasard.
   Le meilleur score par sourate est gardé dans Store (clé « coranQuiz »). */
'use strict';

const CoranQuiz = {
  QUESTIONS: 5,
  OPTIONS: 4,
  run: null,

  route() {
    const m = location.hash.match(/^#\/quiz-coran\/(\d+)$/);
    if (!m) return false;
    const n = Math.max(1, Math.min(114, +m[1]));
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'quiz-coran';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.start(n);
    window.scrollTo(0, 0);
    return true;
  },

  async start(n) {
    this.show({ loading: true, n });
    let data;
    try { data = await Coran.charger(n); } catch (e) { this.show({ error: true, n }); return; }
    const versets = data.v.filter(v => v.fr && v.m && v.m.length);
    if (versets.length < 2) { this.show({ error: true, n, few: true }); return; }
    const picks = shuffle(versets).slice(0, Math.min(this.QUESTIONS, versets.length));
    this.run = { n, data: versets, picks, i: 0, score: 0, answered: false, sourate: data.nom };
    this.show();
  },

  // La question courante est tirée une seule fois, pour que l'affichage et la réponse concordent
  question() {
    const r = this.run;
    if (r.q && r.q.i === r.i) return r.q;
    const v = r.picks[r.i];
    // Un verset répété (refrain) ne doit pas donner deux propositions identiques
    const vus = new Set([v.fr]);
    const others = shuffle(r.data).filter(x => !vus.has(x.fr) && vus.add(x.fr)).slice(0, this.OPTIONS - 1);
    r.q = { i: r.i, verset: v, options: shuffle([v, ...others]) };
    return r.q;
  },

  answer(choice) {
    const r = this.run;
    if (!r || r.answered) return;
    r.answered = true;
    const q = this.question();
    if (choice === q.verset) { r.score += 1; Sound.fx('good'); } else { Sound.fx('bad'); }
    this.show({ reveal: true, chosen: choice });
  },

  next() {
    const r = this.run;
    r.i += 1; r.answered = false;
    if (r.i >= r.picks.length) return this.finish();
    this.show();
  },

  finish() {
    const r = this.run;
    const all = Store.state.coranQuiz || {};
    const key = String(r.n);
    const best = Math.max(all[key] || 0, r.score);
    Store.set({ coranQuiz: Object.assign({}, all, { [key]: best }) });
    this.show({ done: true });
  },

  show(opts = {}) {
    const app = $('#app');
    app.replaceChildren();
    const back = h('a', { class: 'lf-back', href: '#/coran/' + (opts.n || this.run.n) }, '← Sourate');
    if (opts.loading) { put(app, h('div', { class: 'cq-page' }, back, h('p', null, 'Chargement…'))); return; }
    if (opts.error) {
      put(app, h('div', { class: 'cq-page' }, back, h('p', null, opts.few ? 'Pas assez de versets pour ce quiz.' : 'Impossible de charger cette sourate.')));
      return;
    }
    const r = this.run;
    if (opts.done) {
      const best = (Store.state.coranQuiz || {})[String(r.n)] || 0;
      put(app, h('div', { class: 'cq-page' }, back,
        h('h1', null, 'Quiz terminé'),
        h('p', { class: 'cq-score' }, r.score + ' / ' + r.picks.length + ' · meilleur : ' + best),
        h('button', { class: 'btn btn-primary wide', onclick: () => this.start(r.n) }, 'Recommencer')));
      return;
    }
    const q = this.question();
    const ar = q.verset.m.map(w => w[0]).join(' ');
    const opts2 = q.options.map(o => {
      let cls = 'cq-opt';
      if (opts.reveal) {
        if (o === q.verset) cls += ' right';
        else if (o === opts.chosen) cls += ' wrong';
      }
      return h('button', { class: cls, disabled: !!opts.reveal, onclick: () => this.answer(o) }, o.fr);
    });
    const last = r.i === r.picks.length - 1;
    put(app, h('div', { class: 'cq-page' }, back,
      h('p', { class: 'cq-count' }, 'Question ' + (r.i + 1) + ' / ' + r.picks.length + ' · ' + r.sourate),
      h('div', { class: 'cq-ar', dir: 'rtl', lang: 'ar' }, ar),
      h('p', { class: 'cq-ask' }, 'Quelle est la traduction de ce verset ?'),
      h('div', { class: 'cq-opts' }, opts2),
      opts.reveal ? h('button', { class: 'btn btn-primary wide', onclick: () => this.next() }, last ? 'Voir le score' : 'Suivant') : null));
  },
};
