/* Parcours d'accueil : prénom, pourquoi on apprend, test « Tu sais lire ça ? »,
   minutes par jour et heure de rappel. S'affiche à la première visite, ou via
   « Refaire mon parcours » dans les réglages. Gratuit, sans compte à rebours.
   Le rappel s'affiche à l'ouverture de l'app (pas de notification système). */
'use strict';

const Onboarding = {
  STEPS: ['welcome', 'why', 'test', 'minutes', 'reminder', 'recap'],
  WHY: [
    { id: 'voyage', emo: '✈️', label: 'Voyager dans un pays arabe' },
    { id: 'famille', emo: '👨‍👩‍👧', label: 'Parler avec ma famille' },
    { id: 'travail', emo: '💼', label: 'Pour le travail' },
    { id: 'religion', emo: '🕌', label: 'Pour la religion' },
    { id: 'culture', emo: '📚', label: 'Par curiosité / culture' },
  ],
  MINUTES: [
    { v: 5, label: '5 min / jour', sub: 'Détendu', emo: '⚡' },
    { v: 10, label: '10 min / jour', sub: 'Régulier', emo: '🎯' },
    { v: 20, label: '20 min / jour', sub: 'Intensif', emo: '💪' },
    { v: 60, label: '1 heure par jour', sub: 'Mode intensif', emo: '🚀' },
  ],
  HOURS: Array.from({ length: 24 }, (_, i) => i),
  MINUTE_STEPS: [0, 15, 30, 45],
  idx: 0,
  forced: false,
  draft: null,

  // Hilal, la mascotte : un croissant de lune original (pas celui d'une autre app)
  mascot() {
    return h('span', {
      class: 'ob-mascot', 'aria-hidden': 'true',
      html: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#6C4CF5"/>'
        + '<path d="M60 18a33 33 0 1 0 22 54A28 28 0 0 1 60 18z" fill="#FFB627"/>'
        + '<circle cx="40" cy="50" r="4" fill="#241E4E"/><circle cx="58" cy="50" r="4" fill="#241E4E"/>'
        + '<path d="M40 63q8 7 17 0" fill="none" stroke="#241E4E" stroke-width="3.5" stroke-linecap="round"/></svg>',
    });
  },
  bubble(text) {
    return h('div', { class: 'ob-talk' }, this.mascot(), h('div', { class: 'ob-bubble' }, text));
  },

  // --- État ---
  today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },
  needed() {
    return this.forced || !Store.state.profile;
  },
  // Appelé à chaque séance dans l'alphabet : la journée compte comme faite
  markPractice() {
    const t = this.today();
    if (Store.state.lastPractice !== t) Store.set({ lastPractice: t });
  },
  start() {
    const p = Store.state.profile || {};
    this.forced = true;
    this.idx = 0;
    this.draft = {
      name: p.name || '',
      why: p.why || null,
      knows: p.knows ?? null,
      minutes: p.minutes || 10,
      hour: p.reminder ? +p.reminder.split(':')[0] : 19,
      minute: p.reminder ? +p.reminder.split(':')[1] : 0,
    };
    this.show();
  },
  finish() {
    const d = this.draft;
    const pad = n => String(n).padStart(2, '0');
    Store.set({
      profile: {
        name: d.name.trim(), why: d.why, knows: d.knows, minutes: d.minutes,
        reminder: pad(d.hour) + ':' + pad(d.minute), skipped: false, createdAt: Date.now(),
      },
    });
    this.forced = false;
    render();
  },
  skip() {
    Store.set({ profile: { name: '', why: null, knows: null, minutes: 10, reminder: '19:00', skipped: true, createdAt: Date.now() } });
    this.forced = false;
    render();
  },

  // --- Affichage ---
  show() {
    document.body.classList.remove('g-mode', 'quiz-on', 'wide');
    const app = $('#app');
    const d = this.draft;
    const name = this.STEPS[this.idx];
    const total = this.STEPS.length;
    const canBack = this.idx > 0;

    const top = h('header', { class: 'ob-top' },
      h('button', { class: 'icon-btn ob-back', 'aria-label': 'Étape précédente', disabled: !canBack, onclick: () => { this.idx--; this.show(); } },
        h('span', { class: 'ic', html: ICON.arrowL })),
      h('div', { class: 'ob-bar', role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': total, 'aria-valuenow': this.idx + 1, 'aria-label': 'Progression du parcours' },
        h('i', { style: { '--p': this.idx / (total - 1) } })),
      h('button', { class: 'ob-skip', onclick: () => this.skip() }, 'Passer'));

    const body = this['screen_' + name]();

    app.innerHTML = '';
    put(app, h('section', { class: 'ob' }, top, h('div', { class: 'ob-body' }, body.nodes), h('div', { class: 'ob-foot' }, body.foot)));
    window.scrollTo(0, 0);
    // Le premier écran : mettre le curseur dans le champ prénom
    const first = $('#ob-name');
    if (first && name === 'welcome') first.focus({ preventScroll: true });
  },
  next() {
    if (this.idx < this.STEPS.length - 1) { this.idx++; this.show(); } else this.finish();
  },
  continueBtn(label = 'Continuer', enabled = true) {
    return h('button', { class: 'btn btn-primary wide ob-next', type: 'submit', disabled: !enabled }, label || 'Continuer', h('span', { class: 'ic', html: ICON.arrowR }));
  },
  // Chaque écran renvoie { nodes, foot } : le formulaire englobe le corps et le bouton
  wrap(nodes, footBtn, onSubmit) {
    const form = h('form', { class: 'ob-form', onsubmit: e => { e.preventDefault(); if (!footBtn.disabled) onSubmit(); } }, nodes, footBtn);
    return { nodes: form, foot: null };
  },

  screen_welcome() {
    const d = this.draft;
    const field = h('label', { class: 'ob-field' },
      h('span', null, 'Comment tu t\'appelles ?'),
      h('input', {
        id: 'ob-name', type: 'text', maxlength: 20, autocomplete: 'given-name', placeholder: 'Ton prénom (facultatif)',
        value: d.name, oninput: e => { d.name = e.target.value; },
      }));
    const nodes = [
      this.bubble('Salut ! Je suis Hilal, ton compagnon d\'arabe. On prépare ton parcours en moins d\'une minute.'),
      field,
    ];
    return this.wrap(nodes, this.continueBtn(), () => this.next());
  },

  screen_why() {
    const d = this.draft;
    const hi = d.name.trim() ? 'Ravi de te rencontrer, ' + d.name.trim() + ' ! ' : 'Ravi de te rencontrer ! ';
    const nodes = [
      this.bubble(hi + 'Pourquoi tu veux apprendre l\'arabe ?'),
      h('div', { class: 'ob-choices', role: 'radiogroup', 'aria-label': 'Pourquoi apprendre l\'arabe' },
        this.WHY.map(w => h('button', {
          type: 'button', class: 'ob-choice' + (d.why === w.id ? ' on' : ''), role: 'radio', 'aria-checked': d.why === w.id ? 'true' : 'false',
          onclick: () => { d.why = w.id; this.show(); },
        }, h('span', { class: 'ob-emo', 'aria-hidden': 'true' }, w.emo), h('span', null, w.label)))),
    ];
    return this.wrap(nodes, this.continueBtn('Continuer', !!d.why), () => this.next());
  },

  screen_test() {
    const d = this.draft;
    const reply = d.knows === null ? null
      : d.knows ? 'Bien joué ! Tu as déjà des bases. Les premières étapes iront vite.'
      : 'Pas de souci, c\'est justement ici qu\'on commence. On part de zéro, lettre après lettre.';
    const answer = (v, label, cls) => h('button', {
      type: 'button', class: 'ob-yn ' + cls + (d.knows === v ? ' on' : ''), 'aria-pressed': d.knows === v ? 'true' : 'false',
      onclick: () => { d.knows = v; this.show(); },
    }, label);
    const nodes = [
      this.bubble('Un petit test, rien n\'est noté. Tu sais lire ça ?'),
      h('div', { class: 'ob-test' },
        h('p', { class: 'ob-word ar', dir: 'rtl', lang: 'ar' }, 'مَرْحَبًا'),
        h('button', { type: 'button', class: 'btn btn-light small ob-listen', onclick: () => Sound.say('مَرْحَبًا', { rate: 0.8 }) },
          h('span', { class: 'ic', html: ICON.sound }), 'Écouter')),
      h('div', { class: 'ob-yn-row' }, answer(true, '👍 Oui', 'yes'), answer(false, '👎 Non', 'no')),
      reply ? this.bubble(reply) : null,
    ];
    return this.wrap(nodes, this.continueBtn('Continuer', d.knows !== null), () => this.next());
  },

  screen_minutes() {
    const d = this.draft;
    const nodes = [
      this.bubble('On va te préparer une routine. Combien de minutes veux-tu passer par jour ?'),
      h('div', { class: 'ob-choices', role: 'radiogroup', 'aria-label': 'Minutes par jour' },
        this.MINUTES.map(m => h('button', {
          type: 'button', class: 'ob-choice' + (d.minutes === m.v ? ' on' : ''), role: 'radio', 'aria-checked': d.minutes === m.v ? 'true' : 'false',
          onclick: () => { d.minutes = m.v; this.show(); },
        }, h('span', { class: 'ob-emo', 'aria-hidden': 'true' }, m.emo),
          h('span', { class: 'ob-txt' }, h('b', null, m.label), h('small', null, m.sub))))),
    ];
    return this.wrap(nodes, this.continueBtn(), () => this.next());
  },

  screen_reminder() {
    const d = this.draft;
    const pad = n => String(n).padStart(2, '0');
    const nodes = [
      this.bubble('À quelle heure veux-tu qu\'on t\'encourage ?'),
      h('div', { class: 'ob-time' },
        h('label', null, h('span', null, 'Heure'),
          h('select', { onchange: e => { d.hour = +e.target.value; this.show(); } },
            this.HOURS.map(hh => h('option', { value: hh, selected: hh === d.hour ? true : null }, pad(hh))))),
        h('b', { class: 'ob-colon' }, ':'),
        h('label', null, h('span', null, 'Minutes'),
          h('select', { onchange: e => { d.minute = +e.target.value; this.show(); } },
            this.MINUTE_STEPS.map(mm => h('option', { value: mm, selected: mm === d.minute ? true : null }, pad(mm)))))),
      h('p', { class: 'ob-hint' }, 'Rappel tous les jours à ', h('b', null, pad(d.hour) + ':' + pad(d.minute)),
        '. Il s\'affiche à l\'ouverture de l\'app si tu n\'as pas encore travaillé ce jour-là.'),
    ];
    return this.wrap(nodes, this.continueBtn(), () => this.next());
  },

  screen_recap() {
    const d = this.draft;
    const pad = n => String(n).padStart(2, '0');
    const why = (this.WHY.find(w => w.id === d.why) || {}).label || '';
    const nodes = [
      this.bubble((d.name.trim() ? d.name.trim() + ', c\'est prêt !' : 'C\'est prêt !') + ' Voilà ton plan :'),
      h('div', { class: 'ob-plan card' },
        h('p', null, h('span', null, 'Objectif'), h('b', null, d.minutes + ' min par jour')),
        h('p', null, h('span', null, 'Rappel'), h('b', null, pad(d.hour) + ':' + pad(d.minute))),
        why ? h('p', null, h('span', null, 'Pourquoi'), h('b', null, why)) : null),
      h('p', { class: 'ob-hint' }, 'Tu pourras changer tout ça dans les réglages.'),
    ];
    return this.wrap(nodes, this.continueBtn('Commencer', true), () => this.finish());
  },

  // --- Accueil : rappel du jour et ligne dans les réglages ---
  homeBanner() {
    const p = Store.state.profile;
    if (!p || !p.reminder || Store.state.lastPractice === this.today()) return null;
    const now = new Date();
    const [hh, mm] = p.reminder.split(':').map(Number);
    if (now.getHours() * 60 + now.getMinutes() < hh * 60 + mm) return null;
    return h('div', { class: 'ob-reminder card' },
      h('span', { class: 'ob-emo', 'aria-hidden': 'true' }, '⏰'),
      h('span', null, h('b', null, 'C\'est l\'heure de ta séance'), ' · ' + p.minutes + ' min, une étape suffit pour commencer.'),
      h('button', { class: 'btn btn-primary small', onclick: () => go('#/step/' + Store.state.currentStep) }, 'Go'));
  },
  settingsRow() {
    const p = Store.state.profile;
    const txt = p ? p.minutes + ' min par jour · rappel à ' + p.reminder : 'Pas encore réglé';
    return h('div', { class: 'ob-settings-row' },
      h('span', null, h('b', null, 'Mon parcours'), h('small', { class: 'muted' }, ' ' + txt)),
      h('button', { class: 'btn btn-light small', onclick: () => this.start() }, 'Refaire mon parcours'));
  },
};
