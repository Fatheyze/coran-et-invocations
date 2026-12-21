/* Iqra · Entraînement des lettres (#/entrainement).
   Une carte par lettre, avec ses formes : Fin, Milieu, Début, Isolé.
   Toucher une carte la fait entendre ; « Appris » la range dans la progression.
   Utilise LETTERS, LETTER_ORDER, NON_JOINING, ZWJ, Sound, Store, h, icon, go (app.js, data.js).

   Adresse : #/entrainement */
'use strict';

const Entr = (() => {
  const N = LETTER_ORDER.length;
  const learned = () => Store.state.entrAppris || {};
  const isLearned = ch => !!learned()[ch];
  const learnedCount = () => LETTER_ORDER.filter(isLearned).length;

  function toggleLearned(ch) {
    const d = Object.assign({}, learned());
    if (d[ch]) delete d[ch]; else d[ch] = 1;
    Store.set({ entrAppris: d });
    render();
  }

  // Les formes d'une lettre : la lettre seule quand elle ne se lie pas, un tiret sinon
  function formes(ch) {
    const joins = !NON_JOINING.has(ch);
    return {
      Fin: joins ? ZWJ + ch : null,
      Milieu: joins ? ZWJ + ch + ZWJ : null,
      Début: joins ? ch + ZWJ : null,
      Isolé: ch,
    };
  }

  function carte(ch) {
    const L = LETTERS[ch];
    const f = formes(ch);
    const ok = isLearned(ch);
    return h('article', { class: 'en-carte' + (ok ? ' ok' : '') },
      h('button', { class: 'en-ecoute', 'aria-label': 'Écouter ' + L.name, onclick: () => Sound.say(ch) },
        h('b', null, L.name),
        h('span', { class: 'en-formes' },
          ...['Fin', 'Milieu', 'Début', 'Isolé'].map(k =>
            h('span', { class: 'en-forme' },
              h('small', null, k),
              h('span', { class: 'ar en-lettre' }, f[k] || '—'))))),
      h('div', { class: 'en-bas' },
        h('small', null, L.tr || ''),
        h('button', { class: 'en-appris' + (ok ? ' on' : ''), onclick: () => toggleLearned(ch) },
          ok ? 'Appris ✓' : 'Appris')));
  }

  function render() {
    const app = $('#app');
    app.innerHTML = '';
    app.append(
      h('header', { class: 'vb-head en-head' },
        h('button', { class: 'vb-back', onclick: () => go('#/') }, icon('arrowL'), 'Accueil'),
        h('b', null, 'Entraînement')),
      h('p', { class: 'en-intro' }, learnedCount() + ' / ' + N + ' lettres apprises · touche une carte pour l’entendre.'),
      h('div', { class: 'en-grille' }, ...LETTER_ORDER.map(carte)));
    window.scrollTo(0, 0);
  }

  function route() {
    if (!/^#\/entrainement\/?$/.test(location.hash)) { document.body.classList.remove('en-page'); return false; }
    Sound.stop();
    if (typeof endTuto === 'function') endTuto(false);
    document.body.classList.remove('quiz-on', 'wide', 'vb-page', 'ph-page', 'g-mode', 'tr-page');
    document.body.classList.add('en-page');
    UI.view = 'entrainement';
    render();
    return true;
  }

  return { route };
})();
