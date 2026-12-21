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
  toggle(ch) {
    const all = Object.assign({}, this.learned());
    if (all[ch]) delete all[ch]; else all[ch] = Date.now();
    Store.set({ lettres: all });
    this.show();
  },
  count() { return Object.keys(this.learned()).length; },

  route() {
    if (location.hash !== '#/lettres') return false;
    document.body.classList.remove('g-mode', 'quiz-on', 'wide', 'vb-page');
    UI.view = 'lettres';
    Sound.stop();
    if (typeof Coran !== 'undefined') Coran.stop();
    this.show();
    window.scrollTo(0, 0);
    return true;
  },

  show() {
    const app = $('#app');
    app.replaceChildren();
    const letters = LETTER_ORDER.map(ch => {
      const f = this.forms(ch);
      const learned = this.isLearned(ch);
      const formCell = (label, txt) => h('div', { class: 'lf-form' + (txt ? '' : ' na') },
        h('span', { class: 'lf-ar', lang: 'ar' }, txt || '—'),
        h('small', null, label));
      return h('div', { class: 'lf-row' + (learned ? ' learned' : '') },
        h('div', { class: 'lf-name' },
          h('span', { class: 'lf-big', lang: 'ar' }, ch),
          h('small', null, LETTERS[ch].name + (LETTERS[ch].tr ? ' · ' + LETTERS[ch].tr : ''))),
        h('div', { class: 'lf-forms' },
          formCell('Début', f.debut),
          formCell('Milieu', f.milieu),
          formCell('Fin', f.fin),
          formCell('Isolée', f.isole)),
        h('button', { class: 'lf-appris' + (learned ? ' on' : ''), 'aria-pressed': learned ? 'true' : 'false', onclick: () => this.toggle(ch) },
          learned ? '✓ Appris' : 'Appris'));
    });
    put(app, h('div', { class: 'lf-page' },
      h('a', { class: 'lf-back', href: '#/' }, '← Accueil'),
      h('h1', null, 'Lettres et formes'),
      h('p', { class: 'lf-intro' }, this.count() + ' / ' + LETTER_ORDER.length + ' lettres marquées « Appris »'),
      h('div', { class: 'lf-list' }, letters)));
  },

  homeCard() {
    return h('a', { class: 'card link-card lf-card', href: '#/lettres' },
      h('span', { class: 'emoji' }, '🔤'),
      h('span', null,
        h('b', null, 'Lettres et formes'),
        h('small', null, this.count() + ' / ' + LETTER_ORDER.length + ' lettres apprises · début, milieu, fin')),
      h('span', { class: 'ic', html: ICON.arrowR }));
  },
};
