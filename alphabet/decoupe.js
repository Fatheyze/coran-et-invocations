/* Découpe de lettres (#/decoupe) : des lettres montent de bas en haut. Touche celles
   qui sont demandées, et seulement elles. Une lettre demandée qui sort en haut, ou une
   mauvaise lettre touchée, retire une vie (3 vies). 20 bonnes touches gagnent la partie.
   Le meilleur score est gardé dans Store (clé « decoupeBest »). */
'use strict';

const Decoupe = {
  LIVES: 3,
  WIN: 20,
  SPAWN_MS: 900,
  STEP_MS: 40,
  timers: [],
  run: null,

  letters() { return LETTER_ORDER.filter(c => c !== 'ا'); },

  stop() {
    this.timers.forEach(clearInterval);
    this.timers = [];
    if (this.run) this.run.over = true;
  },

  route() {
    if (location.hash !== '#/decoupe') { this.stop(); return false; }
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'decoupe';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.start();
    window.scrollTo(0, 0);
    return true;
  },

  start() {
    this.stop();
    const target = pick(this.letters());
    this.run = { lives: this.LIVES, good: 0, target, items: [], over: false };
    this.show();
    this.timers.push(setInterval(() => this.spawn(), this.SPAWN_MS));
    this.timers.push(setInterval(() => this.move(), this.STEP_MS));
    this.spawn();
  },

  spawn() {
    const r = this.run;
    if (!r || r.over) return;
    // Une lettre sur trois est la cible, pour qu'il y en ait assez à découper
    const ch = Math.random() < 0.35 ? r.target : pick(this.letters());
    const x = 8 + Math.random() * 74;
    const el = h('button', { class: 'dc-item', lang: 'ar', style: { left: x + '%', bottom: '0%' }, onclick: () => this.cut(item) }, ch);
    const item = { ch, y: 0, x, el, done: false };
    r.items.push(item);
    const play = $('#decoupe-field');
    if (play) play.append(el);
  },

  move() {
    const r = this.run;
    if (!r || r.over) return;
    const field = $('#decoupe-field');
    const fieldH = field ? field.clientHeight : 400;
    for (const it of r.items) {
      if (it.done) continue;
      it.y += 1.6 * (fieldH / 400) * 1; // vitesse indépendante de la taille
      it.el.style.bottom = (it.y / fieldH * 100) + '%';
      if (it.y > fieldH - 10) {
        it.done = true; it.el.remove();
        if (it.ch === r.target) this.lose('Une « ' + r.target + ' » est passée. Vie perdue.');
      }
    }
    r.items = r.items.filter(it => !it.done);
  },

  cut(it) {
    const r = this.run;
    if (!r || r.over || it.done) return;
    it.done = true; it.el.classList.add('cut'); setTimeout(() => it.el.remove(), 180);
    if (it.ch === r.target) {
      r.good += 1; Sound.fx('good'); Sound.say(it.ch); // la lettre découpée est prononcée
      if (r.good >= this.WIN) return this.end(true);
      this.show();
    } else {
      this.lose('Ce n\'est pas la bonne lettre.');
    }
  },

  lose(msg) {
    const r = this.run;
    r.lives -= 1; Sound.fx('bad');
    r.msg = msg;
    if (r.lives <= 0) return this.end(false);
    this.show();
  },

  end(won) {
    const r = this.run;
    this.stop();
    const best = Math.max(Store.state.decoupeBest || 0, r.good);
    Store.set({ decoupeBest: best });
    this.show({ over: true, won });
  },

  show(opts = {}) {
    const app = $('#app');
    app.replaceChildren();
    const r = this.run;
    const top = h('div', { class: 'dc-top' },
      h('a', { class: 'lf-back', href: '#/' }, '← Accueil'),
      h('span', null, 'Meilleur : ' + (Store.state.decoupeBest || 0)));
    if (opts.over) {
      put(app, h('div', { class: 'dc-page' }, top,
        h('h1', null, opts.won ? 'Bravo !' : 'Perdu'),
        h('p', { class: 'dc-score' }, r.good + ' lettre(s) découpée(s)'),
        h('button', { class: 'btn btn-primary wide', onclick: () => this.start() }, 'Rejouer')));
      return;
    }
    const field = h('div', { class: 'dc-field', id: 'decoupe-field' });
    put(app, h('div', { class: 'dc-page' }, top,
      h('div', { class: 'dc-stats' },
        h('span', null, '❤️'.repeat(Math.max(0, r.lives)) + '🖤'.repeat(Math.max(0, this.LIVES - r.lives))),
        h('span', null, r.good + ' / ' + this.WIN)),
      h('p', { class: 'dc-ask' }, 'Coupe toutes les ', h('b', { lang: 'ar', class: 'dc-target' }, r.target), ' et seulement elles.'),
      r.msg ? h('p', { class: 'dc-feedback' }, r.msg) : null,
      field));
    // Remet en place les lettres encore en vol
    r.items.forEach(it => { if (!it.done) field.append(it.el); });
  },
};
