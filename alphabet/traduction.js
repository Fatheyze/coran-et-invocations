/* Iqra · Fiches de traduction (français → arabe). Rien à taper :
   la règle, la phrase en arabe voyellé avec sa phonétique, le mot à mot,
   d'autres emplois, et le son partout. Données : traduction-data.js.
   S'appuie sur les outils de app.js (h, put, icon, ICON, Sound, Store, go, toast).

   Adresses :  #/traduction         liste des fiches par thème
               #/traduction/<id>    une fiche */
'use strict';

const Trad = (() => {
  const N = TRAD_FICHES.length;
  const learned = () => Store.state.tradDone || {};
  const isLearned = f => !!learned()[f.id];
  const learnedCount = () => TRAD_FICHES.filter(isLearned).length;
  const clean = ar => ar.replace(/[؟?!.,،]/g, ' ').replace(/\s+/g, ' ').trim();
  const parseMots = s => s.split(' / ').map(m => { const [ar, tr, fr] = m.split('|'); return { ar, tr, fr }; });

  function toggleLearned(f) {
    const d = Object.assign({}, learned());
    if (d[f.id]) delete d[f.id]; else d[f.id] = 1;
    Store.set({ tradDone: d });
    if (d[f.id]) toast('Fiche apprise ✓ ' + learnedCount() + ' / ' + N);
  }

  // Bouton lecture : l'icône passe en « en cours » pendant la lecture
  function playBtn(ar, label, cls) {
    return h('button', {
      class: 'tr-play' + (cls ? ' ' + cls : ''), 'aria-label': label, title: label,
      onclick: e => {
        const b = e.currentTarget;
        $$('.tr-play.on').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        Sound.say(clean(ar), { rate: 0.7 }).finally(() => b.classList.remove('on'));
      },
    }, h('span', { class: 'ic', html: ICON.play }));
  }

  /* ---------- Routeur ---------- */
  function route() {
    const m = location.hash.match(/^#\/traduction(?:\/([\w-]+))?/);
    if (!m) { document.body.classList.remove('tr-page'); return false; }
    Sound.stop();
    if (typeof endTuto === 'function') endTuto(false);
    if (typeof Coran !== 'undefined' && Coran.stop) Coran.stop();
    document.body.classList.remove('quiz-on', 'wide', 'vb-page', 'ph-page', 'g-mode');
    document.body.classList.add('tr-page');
    if (typeof updateSoundBanner === 'function') updateSoundBanner(Sound.current);
    UI.view = 'traduction';
    if (m[1]) {
      const f = TRAD_FICHES.find(x => x.id === m[1]);
      if (!f) { location.replace('#/traduction'); return true; }
      renderFiche(f);
    } else renderIndex();
    window.scrollTo(0, 0);
    return true;
  }

  const head = (label, back) => h('header', { class: 'vb-head tr-head' },
    h('button', { class: 'vb-back', onclick: () => go(back) }, icon('arrowL'), label),
    h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', title: 'Tester le son', onclick: soundHelp, html: ICON.sound }));

  function progressBar() {
    const n = learnedCount();
    return h('div', { class: 'tr-prog' },
      h('div', { class: 'tr-bar' }, h('i', { style: { width: (n / N * 100) + '%' } })),
      h('span', null, n + ' / ' + N + ' fiches apprises'));
  }

  /* ---------- Liste des fiches ---------- */
  function renderIndex() {
    const app = $('#app');
    app.innerHTML = '';
    const next = TRAD_FICHES.find(f => !isLearned(f)) || TRAD_FICHES[0];
    const n = learnedCount();
    put(app,
      head('Iqra', '#/'),
      h('section', { class: 'tr-card tr-hero' },
        h('span', { class: 'tr-kicker' }, 'Traduction · français → arabe'),
        h('h1', null, 'Fiches de traduction'),
        h('p', null, 'Comment dire en arabe « il y a », « avoir l’air », « dès que »… Chaque fiche donne la règle, une phrase en arabe avec sa phonétique, le mot à mot et le son. Rien à taper.'),
        progressBar(),
        h('button', { class: 'tr-btn', onclick: () => go('#/traduction/' + next.id) }, n === 0 ? 'Commencer' : n === N ? 'Tout revoir' : 'Continuer', icon('arrowR'))),
      TRAD_THEMES.flatMap(t => [
        h('h2', { class: 'tr-group' }, h('span', { 'aria-hidden': 'true' }, t.emoji), t.titre,
          h('small', null, t.fiches.filter(isLearned).length + '/' + t.fiches.length)),
        h('div', { class: 'tr-list' }, t.fiches.map(f => {
          const ok = isLearned(f);
          return h('button', { class: 'tr-item' + (ok ? ' done' : ''), onclick: () => go('#/traduction/' + f.id) },
            h('span', { class: 'tr-item-n' }, ok ? '✓' : TRAD_FICHES.indexOf(f) + 1),
            h('span', { class: 'tr-item-txt' },
              h('b', null, f.titre),
              h('span', { class: 'ar', dir: 'rtl', lang: 'ar' }, f.ar)),
            h('span', { class: 'ic', html: ICON.arrowR }));
        })),
      ]),
      h('p', { class: 'foot tr-foot' }, 'D’après « Arabe. Manuel de traduction », 1re partie « Des mots ».'));
  }

  /* ---------- Une fiche ---------- */
  function renderFiche(f) {
    const app = $('#app');
    app.innerHTML = '';
    const i = TRAD_FICHES.indexOf(f);
    const prev = TRAD_FICHES[i - 1], next = TRAD_FICHES[i + 1];
    const ok = isLearned(f);
    const mots = parseMots(f.mots);

    put(app,
      head('Toutes les fiches', '#/traduction'),
      h('article', { class: 'tr-card tr-fiche' },
        h('div', { class: 'tr-top' },
          h('span', { class: 'tr-kicker' }, 'Traduction · fiche ' + (i + 1) + ' / ' + N),
          h('button', {
            class: 'tr-check' + (ok ? ' on' : ''), 'aria-pressed': ok ? 'true' : 'false',
            'aria-label': ok ? 'Fiche apprise (toucher pour annuler)' : 'Marquer comme apprise',
            title: ok ? 'Fiche apprise' : 'Marquer comme apprise',
            onclick: () => { toggleLearned(f); renderFiche(f); },
          }, '✓')),
        h('h1', null, f.titre),
        h('p', { class: 'tr-sub' }, f.theme.emoji + ' ' + f.theme.titre + ' · français → arabe'),

        h('div', { class: 'tr-rule' }, h('b', null, 'Règle : '), f.regle),

        h('div', { class: 'tr-label' }, 'Exemple'),
        h('div', { class: 'tr-fr' }, '« ' + f.fr + ' »'),
        h('div', { class: 'tr-ar-row' },
          h('div', { class: 'tr-ar ar', dir: 'rtl', lang: 'ar' }, f.ar),
          playBtn(f.ar, 'Écouter la phrase', 'big')),
        h('p', { class: 'tr-phon' }, f.tr),
        f.verif ? h('p', { class: 'tr-verif' }, 'À vérifier : tournure reconstituée, le manuel est peu lisible ici.') : null,

        h('div', { class: 'tr-label' }, 'Mot à mot', h('small', null, 'touche un mot pour l’entendre')),
        h('div', { class: 'tr-words', dir: 'rtl' }, mots.map(w =>
          h('button', { class: 'tr-word', onclick: () => Sound.say(clean(w.ar), { rate: 0.65 }) },
            h('span', { class: 'ar', lang: 'ar' }, w.ar),
            h('span', { class: 'tr-w-tr', dir: 'ltr' }, w.tr),
            h('span', { class: 'tr-w-fr', dir: 'ltr' }, w.fr)))),
        f.cons ? h('p', { class: 'tr-cons' }, h('b', null, 'Construction : '), f.cons) : null,

        f.autres && f.autres.length ? [
          h('div', { class: 'tr-label' }, 'Autres emplois'),
          h('div', { class: 'tr-others' }, f.autres.map(([fr, ar, tr]) =>
            h('div', { class: 'tr-other' },
              h('div', { class: 'tr-other-txt' },
                h('span', { class: 'tr-other-fr' }, fr),
                h('span', { class: 'ar', dir: 'rtl', lang: 'ar' }, ar),
                h('span', { class: 'tr-other-tr' }, tr)),
              playBtn(ar, 'Écouter')))),
        ] : null,

        h('button', { class: 'tr-btn tr-learn' + (ok ? ' on' : ''), onclick: () => { toggleLearned(f); if (!ok && next) go('#/traduction/' + next.id); else renderFiche(f); } },
          ok ? 'Apprise ✓' : (next ? 'J’ai compris, fiche suivante' : 'J’ai compris')),

        progressBar(),
        h('nav', { class: 'tr-nav' },
          prev ? h('button', { onclick: () => go('#/traduction/' + prev.id) }, icon('arrowL'), 'Précédent') : h('span'),
          next ? h('button', { onclick: () => go('#/traduction/' + next.id) }, 'Suivant', icon('arrowR')) : h('button', { onclick: () => go('#/traduction') }, 'Toutes les fiches'))));
  }

  /* ---------- Carte sur l'accueil de Iqra ---------- */
  function homeLink() {
    return h('a', { class: 'big-link trad', href: '#/traduction' },
      h('span', { class: 'bl-tag' }, 'Nouveau'),
      h('b', null, 'Fiches de traduction'),
      h('small', null, N + ' fiches pour passer du français à l’arabe : la règle, une phrase avec la phonétique et le mot à mot. ' + learnedCount() + '/' + N + ' apprises.'),
      h('span', { class: 'bl-ar ar', dir: 'rtl' }, 'هُنَاكَ حَلٌّ'));
  }

  return { route, homeLink };
})();
