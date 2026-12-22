/* Lettres et formes (#/lettres) : les 28 lettres, avec leur forme au début, au milieu, à la fin et isolée.
   Les formes sont obtenues avec le joiner (ZWJ, U+200D) : la lettre seule est la forme isolée,
   « lettre + ZWJ » la forme de début, « ZWJ + lettre + ZWJ » la forme du milieu, « ZWJ + lettre » la forme de fin.
   Les lettres qui ne se relient pas à gauche (NON_JOINING) n'ont pas de forme de début ni de milieu.
   Le bouton « Appris » est gardé dans Store (clé « lettres »). */
'use strict';

const AlphabetFormes = {
  ZWJ: '\u200D',

  forms(ch) {
    const z = this.ZWJ;
    const nonJoin = typeof NON_JOINING !== 'undefined' && NON_JOINING.has(ch);
    return {
      debut: nonJoin ? null : ch + z,
      milieu: nonJoin ? null : z + ch + z,
      fin: z + ch,
      isole: ch,
    };
  },

  learned() { return (Store.state.lettres || {}); },
  isLearned(ch) { return !!this.learned()[ch]; },
  toggle(ch, card) {
    const all = Object.assign({}, this.learned());
    if (all[ch]) delete all[ch]; else all[ch] = Date.now();
    Store.set({ lettres: all });
    Sound.fx(all[ch] ? 'good' : 'pop');
    const next = this.card(ch);
    card.replaceWith(next);
    next.querySelector('.lf-appris').focus({ preventScroll: true });
    this.refreshCount();
  },
  count() { return LETTER_ORDER.filter(ch => this.isLearned(ch)).length; },

  route() {
    if (/^#\/entrainement\/?$/.test(location.hash)) history.replaceState(null, '', '#/lettres'); // ancienne adresse
    if (location.hash !== '#/lettres') return false;
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'lettres';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.show();
    window.scrollTo(0, 0);
    return true;
  },

  countText() {
    const n = this.count();
    return n === LETTER_ORDER.length ? 'Bravo, tu connais les 28 lettres ! 🎉' : '⭐ ' + n + ' / ' + LETTER_ORDER.length + ' lettres apprises';
  },
  refreshCount() {
    $('#lf-count').textContent = this.countText();
    $('#lf-fill').style.width = (100 * this.count() / LETTER_ORDER.length) + '%';
  },

  // Une carte par lettre : la toucher la fait entendre. Les formes sont rangées de droite à gauche, comme on lit.
  card(ch) {
    const L = LETTERS[ch];
    const f = this.forms(ch);
    const learned = this.isLearned(ch);
    const formCell = (label, txt) => h('span', { class: 'lf-form' + (txt ? '' : ' na') },
      h('span', { class: 'lf-ar', lang: 'ar' }, txt || '—'),
      h('small', null, label));
    const card = h('article', { class: 'lf-card-l' + (learned ? ' learned' : ''), style: { '--c': L.color } },
      h('button', { class: 'lf-ecoute', 'aria-label': 'Écouter la lettre ' + L.name, onclick: () => sayName(ch) },
        h('span', { class: 'lf-big', lang: 'ar' }, ch),
        h('span', { class: 'lf-nom' }, h('b', null, L.name), icon('sound')),
        h('span', { class: 'lf-forms', dir: 'rtl' },
          formCell('Seule', f.isole),
          formCell('Début', f.debut),
          formCell('Milieu', f.milieu),
          formCell('Fin', f.fin))),
      h('button', { class: 'lf-appris' + (learned ? ' on' : ''), 'aria-pressed': learned ? 'true' : 'false', 'aria-label': 'Lettre ' + L.name + ' apprise', onclick: () => this.toggle(ch, card) },
        learned ? '⭐ Appris' : 'Je la connais'));
    return card;
  },

  show() {
    const app = $('#app');
    app.replaceChildren();
    put(app, h('div', { class: 'lf-page' },
      h('a', { class: 'retour-site', href: '#/alphabet' }, h('span', { 'aria-hidden': 'true' }, '‹'), 'Les lettres'),
      h('h1', { class: 'section-title' }, 'Lettres et formes'),
      h('p', { class: 'section-sub' }, 'Touche une lettre pour l\'entendre. Sa forme change selon sa place dans le mot.'),
      h('p', { class: 'lf-intro', id: 'lf-count', 'aria-live': 'polite' }),
      h('div', { class: 'lf-track' }, h('div', { class: 'lf-fill', id: 'lf-fill' })),
      h('a', { class: 'btn btn-primary lf-quiz', href: '#/revision-lettres' }, '🔁 Quiz des lettres'),
      h('div', { class: 'lf-list' }, LETTER_ORDER.map(ch => this.card(ch)))));
    this.refreshCount();
  },

  homeCard() {
    return h('a', { class: 'card link-card lf-card', href: '#/lettres' },
      h('span', { class: 'emoji' }, '🔤'),
      h('span', null,
        h('b', null, 'Lettres et formes'),
        h('small', null, this.count() + ' / ' + LETTER_ORDER.length + ' lettres apprises · écoute-les toutes')),
      h('span', { class: 'ic', html: ICON.arrowR }));
  },
};
