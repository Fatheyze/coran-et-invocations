/* Mot du jour (#/mot-du-jour) : un mot arabe par jour, à deviner parmi 4 sens.
   Le mot change à minuit (heure locale). Deux indices : l'image, puis la première lettre du sens.
   La série de jours et les mots trouvés sont gardés dans Store (clé « mdj »), comme le reste. */
'use strict';

const MotDuJour = {
  HINT_COUNT: 2,

  // Jour local « AAAA-MM-JJ »
  dayKey(d = new Date()) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },
  yesterdayKey() { return this.dayKey(new Date(Date.now() - 86400000)); },

  pool() {
    return (typeof VOCAB_THEMES !== 'undefined' ? VOCAB_THEMES : []).flatMap(t => t.words).filter(w => w.fr && w.ar);
  },
  // Numéro du mot, stable pour une date donnée : le même mot toute la journée
  seedOf(key) {
    let s = 7;
    for (const c of key) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    return s;
  },
  // Le mot du jour et ses 3 sens proposés (le bon + 3 autres, mélangés de façon stable)
  puzzle(key = this.dayKey()) {
    const p = this.pool();
    if (!p.length) return null;
    const s = this.seedOf(key);
    const word = p[s % p.length];
    const options = [word];
    for (let k = 1; options.length < 4 && k < p.length; k++) {
      const cand = p[(s + 37 * k) % p.length];
      if (!options.some(o => o.fr === cand.fr)) options.push(cand);
    }
    const mixed = options
      .map((o, i) => ({ o, r: this.seedOf(key + i) }))
      .sort((a, b) => a.r - b.r)
      .map(x => x.o);
    return { word, options: mixed, number: this.number(key) };
  },
  // Numéro du jour depuis le 1er janvier 2026
  number(key) {
    const [y, m, d] = key.split('-').map(Number);
    const start = Date.UTC(2026, 0, 1);
    return Math.max(1, Math.floor((Date.UTC(y, m - 1, d) - start) / 86400000) + 1);
  },

  // --- État (Store.state.mdj) ---
  data() { return Store.state.mdj || { days: {}, streak: 0, last: null }; },
  day(key = this.dayKey()) { return (this.data().days || {})[key] || { solved: false, hints: 0, tries: 0 }; },
  saveDay(key, patch) {
    const data = this.data();
    const days = Object.assign({}, data.days, { [key]: Object.assign({}, this.day(key), patch) });
    Store.set({ mdj: Object.assign({}, data, { days }) });
  },
  solve(key) {
    const data = this.data();
    let streak = 1;
    if (data.last === key) streak = data.streak;
    else if (data.last === this.yesterdayKey()) streak = (data.streak || 0) + 1;
    this.saveDay(key, { solved: true });
    Store.set({ mdj: Object.assign({}, this.data(), { streak, last: key }) });
  },
  streak() {
    const d = this.data();
    const k = this.dayKey();
    // La série compte encore si la dernière trouvaille est d'aujourd'hui ou d'hier
    return d.last === k || d.last === this.yesterdayKey() ? d.streak : 0;
  },

  // --- Accueil : carte du jour ---
  homeCard() {
    const key = this.dayKey();
    const pz = this.puzzle(key);
    if (!pz) return null;
    const solved = this.day(key).solved;
    return h('a', { class: 'card link-card mdj-card', href: '#/mot-du-jour' },
      h('span', { class: 'emoji' }, '☀️'),
      h('span', null,
        h('b', null, 'Mot du jour #' + pz.number),
        h('small', null, solved ? '✓ Trouvé aujourd\'hui · 🔥 ' + this.streak() + ' jour(s) de suite' : 'Devine le mot arabe du jour. Commence ta série !')),
      h('span', { class: 'ic', html: ICON.arrowR }));
  },

  // --- Route ---
  route() {
    if (location.hash !== '#/mot-du-jour') return false;
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'mot-du-jour';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.show();
    window.scrollTo(0, 0);
    return true;
  },

  show(flash) {
    const key = this.dayKey();
    const pz = this.puzzle(key);
    const app = $('#app');
    app.innerHTML = '';
    if (!pz) { put(app, h('p', null, 'Pas de mot pour le moment.')); return; }
    const d = this.day(key);
    const streak = this.streak();
    const w = pz.word;
    const hint1 = d.hints >= 1 ? h('div', { class: 'mdj-hint' }, h('span', { class: 'mdj-hint-emo', 'aria-hidden': 'true' }, w.img || '❔')) : null;
    const hint2 = d.hints >= 2 ? h('div', { class: 'mdj-hint' }, 'Commence par « ' + w.fr.charAt(0).toUpperCase() + ' »') : null;

    const answer = o => h('button', {
      class: 'mdj-choice' + (d.solved && o.fr === w.fr ? ' good' : ''),
      disabled: d.solved,
      onclick: () => this.answer(key, o, pz),
    }, o.fr);

    put(app,
      h('a', { class: 'retour-site', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Accueil'),
      h('header', { class: 'home-head mdj-head' },
        h('div', { class: 'brand' }, h('div', { class: 'logo' }, h('span', { class: 'ar' }, 'ح')),
          h('div', null, h('h1', null, 'Mot du jour #' + pz.number), h('p', null, 'Un mot arabe par jour, à deviner'))),
        h('span', { class: 'star-pill' }, '🔥 ' + streak)),
      h('section', { class: 'card mdj-card-main' + (flash ? ' ' + flash : '') },
        h('p', { class: 'mdj-word ar', dir: 'rtl', lang: 'ar' }, w.ar),
        h('p', { class: 'mdj-tr' }, w.tr),
        h('button', { class: 'btn btn-light small', onclick: () => Sound.say(w.ar, { rate: 0.8 }) }, icon('sound'), 'Écouter'),
        hint1, hint2,
        d.hints < this.HINT_COUNT && !d.solved
          ? h('button', { class: 'btn btn-ghost small mdj-hint-btn', onclick: () => { this.saveDay(key, { hints: d.hints + 1 }); this.show(); } },
            d.hints === 0 ? 'Indice gratuit : l\'image' : 'Indice : la première lettre du sens')
          : null),
      d.solved
        ? h('div', { class: 'card mdj-done' }, h('b', null, 'Bravo ! Mot trouvé.'), h('p', null, 'Il reviendra demain, avec un nouveau mot.'))
        : h('div', { class: 'mdj-choices', role: 'group', 'aria-label': 'Quel est le sens du mot ?' }, pz.options.map(answer)),
      h('p', { class: 'foot muted' }, d.tries ? 'Essais : ' + d.tries : 'Essais illimités : le but, c\'est de trouver.'),
    );
  },

  answer(key, o, pz) {
    const d = this.day(key);
    if (d.solved) return;
    if (o.fr === pz.word.fr) {
      this.solve(key);
      Sound.fx && Sound.fx('good');
      this.show('mdj-win');
    } else {
      this.saveDay(key, { tries: d.tries + 1 });
      Sound.fx && Sound.fx('bad');
      this.show('mdj-shake');
    }
  },
};
