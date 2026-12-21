/* Mode survie (#/survie) : un mot arabe apparaît, il faut choisir son sens avant la fin du chrono.
   3 vies : une mauvaise réponse ou un temps écoulé en retire une. Toutes les 5 bonnes réponses,
   une « vague » est passée : +2 trophées. Les trophées sont gardés dans Store (clé « survieTrophees »).
   Les mots viennent du vocabulaire (VOCAB_THEMES), comme le mot du jour. */
'use strict';

const Survie = {
  LIVES: 3,
  TIME: 8,        // secondes par question
  WAVE: 5,        // bonnes réponses par vague
  TROPHY_WAVE: 2, // trophées gagnés par vague

  timer: null,
  run: null,

  pool() {
    return (typeof VOCAB_THEMES !== 'undefined' ? VOCAB_THEMES : []).flatMap(t => t.words).filter(w => w.fr && w.ar);
  },
  trophies() { return Store.state.survieTrophees || 0; },

  stopTimer() { clearInterval(this.timer); this.timer = null; },

  route() {
    if (location.hash !== '#/survie') { this.stopTimer(); this.run = null; return false; }
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'survie';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.start();
    window.scrollTo(0, 0);
    return true;
  },

  start() {
    const pool = this.pool();
    if (pool.length < 4) { this.show(null); return; }
    this.run = { lives: this.LIVES, score: 0, wave: 0, streak: 0, word: null, options: [], answered: false, left: this.TIME, pool };
    this.next();
  },

  // Tire un mot et ses 4 sens (le bon et 3 autres)
  next() {
    const r = this.run;
    const word = pick(r.pool);
    const others = shuffle(r.pool.filter(w => w.fr !== word.fr)).slice(0, 3);
    r.word = word;
    r.options = shuffle([word, ...others]);
    r.answered = false;
    r.left = this.TIME;
    this.show();
    this.stopTimer();
    this.timer = setInterval(() => this.tick(), 1000);
  },

  tick() {
    const r = this.run;
    if (!r || r.answered) return;
    r.left -= 1;
    if (r.left <= 0) { this.miss(); return; }
    this.refreshTimer();
  },

  miss() {
    const r = this.run;
    r.answered = true;
    r.lives -= 1;
    r.streak = 0;
    Sound.fx('bad');
    this.stopTimer();
    this.show({ reveal: true, text: 'Temps écoulé ! C\'était « ' + r.word.fr + ' ».' });
    this.afterAnswer();
  },

  answer(w) {
    const r = this.run;
    if (!r || r.answered) return;
    r.answered = true;
    this.stopTimer();
    if (w.fr === r.word.fr) {
      r.score += 1;
      r.streak += 1;
      Sound.fx('good');
      if (r.score % this.WAVE === 0) {
        r.wave += 1;
        Store.set({ survieTrophees: this.trophies() + this.TROPHY_WAVE });
        this.show({ reveal: true, text: 'Vague ' + r.wave + ' passée ! +' + this.TROPHY_WAVE + ' trophées 🏆' });
      } else {
        this.show({ reveal: true, text: 'Bonne réponse !' });
      }
    } else {
      r.lives -= 1;
      r.streak = 0;
      Sound.fx('bad');
      this.show({ reveal: true, text: 'Raté. C\'était « ' + r.word.fr + ' ».' });
    }
    this.afterAnswer();
  },

  // Après une réponse : fin de partie si plus de vies, sinon mot suivant après une courte pause
  afterAnswer() {
    const r = this.run;
    if (r.lives <= 0) { this.stopTimer(); setTimeout(() => this.show({ over: true }), 900); return; }
    setTimeout(() => { if (this.run && location.hash === '#/survie') this.next(); }, 1100);
  },

  restart() { this.start(); },

  refreshTimer() {
    const el = $('#survie-chrono');
    if (el && this.run) el.textContent = this.run.left + ' s';
    const bar = $('#survie-bar');
    if (bar && this.run) bar.style.width = (100 * this.run.left / this.TIME) + '%';
  },

  show(opts = {}) {
    const app = $('#app');
    app.replaceChildren();
    const r = this.run;
    const head = h('div', { class: 'sv-top' },
      h('a', { class: 'lf-back', href: '#/' }, '← Accueil'),
      h('span', { class: 'sv-trophy' }, '🏆 ' + this.trophies()));
    if (!r) { put(app, h('div', { class: 'sv-page' }, head, h('p', null, 'Il faut au moins quatre mots de vocabulaire pour jouer.'))); return; }

    if (opts.over) {
      put(app, h('div', { class: 'sv-page' }, head,
        h('h1', null, 'Partie finie'),
        h('p', { class: 'sv-score' }, r.score + ' bonne(s) réponse(s) · ' + r.wave + ' vague(s)'),
        h('button', { class: 'btn btn-primary wide', onclick: () => this.restart() }, 'Rejouer')));
      return;
    }

    const lives = h('span', { class: 'sv-lives', 'aria-label': r.lives + ' vies' }, '❤️'.repeat(Math.max(0, r.lives)) + '🖤'.repeat(Math.max(0, this.LIVES - r.lives)));
    const bar = h('div', { class: 'sv-track' }, h('div', { class: 'sv-fill', id: 'survie-bar', style: { width: (100 * r.left / this.TIME) + '%' } }));
    const opts2 = r.options.map(w => h('button', {
      class: 'sv-opt' + (opts.reveal ? (w.fr === r.word.fr ? ' right' : '') : ''),
      disabled: !!opts.reveal,
      onclick: () => this.answer(w),
    }, w.fr));

    put(app, h('div', { class: 'sv-page' }, head,
      h('div', { class: 'sv-stats' }, lives, h('span', { id: 'survie-chrono' }, r.left + ' s'), h('span', null, 'Score ' + r.score)),
      bar,
      h('div', { class: 'sv-word', lang: 'ar', dir: 'rtl' }, r.word.ar),
      h('p', { class: 'sv-tr' }, r.word.tr),
      opts.text ? h('p', { class: 'sv-feedback' }, opts.text) : null,
      h('div', { class: 'sv-opts' }, opts2)));
  },
};
