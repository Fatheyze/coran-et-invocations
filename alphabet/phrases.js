/* Iqra · Une phrase en arabe : on touche chaque mot pour le comprendre
   (vocabulaire, grammaire, conjugaison), puis toute la phrase s'éclaire.
   Les phrases sont dans phrases-data.js. S'appuie sur les outils de app.js
   (h, put, ICON, Sound, Store, toast, confetti, starRow...).

   Adresses :  #/phrases            liste des phrases
               #/phrases/<id>       décoder une phrase
               #/phrases/exos       exercices à étoiles */
'use strict';

const Phrases = (() => {
  const KINDS = {
    v: { tag: 'Vocabulaire', head: 'Le vocabulaire', cls: 'k-v' },
    g: { tag: 'Grammaire', head: 'La grammaire', cls: 'k-g' },
    c: { tag: 'Conjugaison', head: 'La conjugaison', cls: 'k-c' },
  };
  const LEVELS = [
    { id: 'sens', name: 'Que veut dire la phrase ?', emoji: '💬', desc: 'Lis et écoute, puis choisis la bonne traduction', color: '#2F6BDE' },
    { id: 'mot', name: 'Le sens d’un mot', emoji: '🔎', desc: 'Un mot est en couleur : que veut-il dire ici ?', color: '#14946B' },
    { id: 'ordre', name: 'Remets la phrase en ordre', emoji: '🧩', desc: 'Touche les mots arabes dans le bon ordre', color: '#E2672C' },
  ];
  const STAR_KEY = 'phrases';
  const S = { p: null, rev: [], last: null, quiz: null, view: 'index' };

  /* ---------- Progression (même Store que le reste de Iqra) ---------- */
  const doneMap = () => Store.state.phrDone || {};
  const isDone = p => !!doneMap()[p.id];
  const doneCount = () => PHRASES.filter(isDone).length;
  const allStars = () => LEVELS.reduce((a, l) => a + Store.getStars(STAR_KEY, l.id), 0);
  const showTr = () => !!Store.state.phrTr;
  const clean = ar => ar.replace(/[؟?!.,،]/g, '').trim();
  const say = (ar, rate) => Sound.say(clean(ar), { rate: rate || 0.75 });

  /* ---------- Routeur ---------- */
  function route() {
    const m = location.hash.match(/^#\/phrases(?:\/([\w-]+))?/);
    if (!m) { document.body.classList.remove('ph-page'); return false; }
    Sound.stop();
    if (typeof endTuto === 'function') endTuto(false);
    if (typeof Coran !== 'undefined' && Coran.stop) Coran.stop();
    document.body.classList.remove('quiz-on', 'wide', 'vb-page', 'g-mode');
    document.body.classList.add('ph-page');
    if (typeof updateSoundBanner === 'function') updateSoundBanner(Sound.current);
    UI.view = 'phrases';
    if (m[1] === 'exos') {
      if (S.view !== 'exos') S.quiz = null;
      S.view = 'exos';
      renderExosPage();
    } else if (m[1]) {
      const p = PHRASES.find(x => x.id === m[1]);
      if (!p) { location.replace('#/phrases'); return true; }
      if (S.p !== p || S.view !== 'phrase') { S.p = p; S.rev = p.mots.map(() => 0); S.last = null; }
      S.view = 'phrase';
      renderPhrase();
    } else {
      S.view = 'index';
      renderIndex();
    }
    window.scrollTo(0, 0);
    return true;
  }

  const head = (label, back) => h('header', { class: 'vb-head' },
    h('button', { class: 'vb-back', onclick: () => go(back) }, icon('arrowL'), label),
    h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', title: 'Tester le son', onclick: soundHelp, html: ICON.sound }));

  function bottomNav(back) {
    return h('nav', { class: 'bottom-nav' },
      h('button', { class: 'round', 'aria-label': 'Retour', title: 'Retour', onclick: () => go(back), html: ICON.arrowL }),
      h('button', { class: 'round', 'aria-label': 'Accueil de Iqra', title: 'Accueil de Iqra', onclick: () => go('#/'), html: ICON.home }),
      h('button', { class: 'round', 'aria-label': 'Toutes les phrases', title: 'Toutes les phrases', onclick: () => go('#/phrases'), html: ICON.grid }),
      h('button', { class: 'round', 'aria-label': 'Exercices', title: 'Exercices', onclick: () => go('#/phrases/exos'), html: ICON.trophy }));
  }

  // « Une [petite|1] [fille|0] » → morceaux colorés selon la nature du mot
  function frParts(p, colored) {
    const out = [];
    const re = /\[([^\]|]+)\|(\d+)\]/g;
    let last = 0, m;
    while ((m = re.exec(p.fr))) {
      if (m.index > last) out.push(p.fr.slice(last, m.index));
      const w = p.mots[+m[2]];
      out.push(colored && w ? h('span', { class: 'ph-fr-w ' + KINDS[w.k].cls }, m[1]) : m[1]);
      last = re.lastIndex;
    }
    if (last < p.fr.length) out.push(p.fr.slice(last));
    return out;
  }
  const frText = p => frParts(p, false).join('');

  /* ---------- Liste des phrases ---------- */
  function renderIndex() {
    const app = $('#app');
    app.innerHTML = '';
    const total = PHRASES.length, done = doneCount();
    const nextP = PHRASES.find(p => !isDone(p)) || PHRASES[0];
    put(app,
      head('Iqra', '#/'),
      h('section', { class: 'hero card ph-hero' },
        h('div', { class: 'hero-ring ph-ring', style: { '--p': done / total } }, h('b', null, done), h('small', null, '/' + total)),
        h('div', { class: 'hero-txt' },
          h('h2', null, 'Une phrase en arabe'),
          h('p', null, 'Touche chaque mot pour le comprendre : son sens, sa grammaire, sa conjugaison. Puis toute la phrase s’éclaire.'),
          h('div', { class: 'ph-hero-cta' },
            h('button', { class: 'btn btn-primary', onclick: () => go('#/phrases/' + nextP.id) }, done ? (done === total ? 'Tout revoir' : 'Continuer') : 'Commencer', icon('arrowR')),
            h('button', { class: 'btn btn-light', onclick: () => go('#/phrases/exos') }, h('span', { class: 'ic star-ic', html: ICON.star }), allStars() + ' / 9')))),
      h('div', { class: 'ph-legend' },
        Object.values(KINDS).map(k => h('span', { class: 'ph-tag ' + k.cls }, k.tag))),
      PHR_GROUPS.flatMap(g => [
        h('h2', { class: 'vb-group', style: { '--c': g.color } }, h('span', null, g.emoji), g.titre),
        h('div', { class: 'ph-list' }, g.phrases.map(p => {
          const n = PHRASES.indexOf(p) + 1, ok = isDone(p);
          return h('button', { class: 'ph-item' + (ok ? ' done' : ''), style: { '--c': g.color }, onclick: () => go('#/phrases/' + p.id) },
            h('span', { class: 'ph-item-n' }, ok ? '✓' : n),
            p.illu ? h('span', { class: 'ph-item-illu', 'aria-hidden': 'true' }, p.illu) : null,
            h('span', { class: 'ph-item-txt' },
              h('span', { class: 'ar', dir: 'rtl', lang: 'ar' }, p.ar),
              h('small', null, ok ? frText(p) : p.mots.length + ' mots à découvrir'),
              h('span', { class: 'ph-item-kinds' }, p.mots.map(w => h('i', { class: KINDS[w.k].cls, title: KINDS[w.k].tag })))),
            h('span', { class: 'ic', html: ICON.arrowR }));
        })),
      ]),
      h('p', { class: 'foot muted' }, 'Iqra · une phrase en arabe'),
      bottomNav('#/'));
  }

  /* ---------- Décoder une phrase ---------- */
  function renderPhrase() {
    const p = S.p;
    const app = $('#app');
    app.innerHTML = '';
    const n = PHRASES.indexOf(p);
    put(app,
      head('Toutes les phrases', '#/phrases'),
      h('div', { class: 'ph-kicker-row' },
        h('span', { class: 'ph-kicker' }, 'Une phrase en arabe'),
        h('span', { class: 'ph-pos muted' }, (n + 1) + ' / ' + PHRASES.length)),
      h('section', { class: 'card ph-sentence' + (showTr() ? ' with-tr' : ''), id: 'ph-sentence' }),
      h('div', { class: 'ph-tools' },
        h('button', { class: 'btn btn-dark small ph-listen', onclick: e => playSentence(e.currentTarget) }, icon('play'), 'Écouter la phrase'),
        h('label', { class: 'vb-switch' },
          h('input', { type: 'checkbox', checked: showTr(), onchange: e => { Store.set({ phrTr: e.target.checked }); $('#ph-sentence').classList.toggle('with-tr', e.target.checked); } }),
          h('i'), h('span', null, 'Phonétique'))),
      h('div', { class: 'ph-count', id: 'ph-count' }),
      h('div', { id: 'ph-main' }),
      h('p', { class: 'ph-keys muted' }, 'Au clavier : Espace = mot suivant, R = écouter la phrase.'),
      bottomNav('#/phrases'));
    draw();
  }

  const allClear = () => S.rev.every(s => s === 2);

  function draw(popK) {
    const p = S.p;
    const box = $('#ph-sentence'); if (!box) return;
    box.innerHTML = '';
    if (p.illu) put(box, h('div', { class: 'ph-illu', 'aria-hidden': 'true' }, p.illu));
    put(box, h('div', { class: 'ph-words', dir: 'rtl' }, p.mots.map((w, k) => {
      const s = S.rev[k];
      const shown = s === 2 ? { fr: w.fr, kind: w.k } : s === 1 ? { fr: w.mot[1], kind: 'v' } : null;
      return h('button', {
        class: 'ph-word' + (shown ? ' open ' + KINDS[shown.kind].cls : '') + (S.last === k ? ' cur' : '') + (popK === k ? ' pop' : ''),
        'data-k': k, 'aria-label': shown ? w.ar + ' : ' + shown.fr : 'Mot ' + (k + 1) + ' : touche pour le découvrir',
        onclick: () => tap(k),
      },
        h('span', { class: 'ph-ar ar', lang: 'ar' }, w.ar),
        h('span', { class: 'ph-tr' }, w.tr),
        h('span', { class: 'ph-lab', dir: 'ltr' },
          shown ? [h('b', null, shown.fr), h('span', { class: 'ph-tag ' + KINDS[shown.kind].cls }, KINDS[shown.kind].tag)]
            : h('span', { class: 'ph-q' }, '?')));
    })));

    const nOk = S.rev.filter(s => s === 2).length;
    const cnt = $('#ph-count');
    cnt.innerHTML = '';
    cnt.className = 'ph-count' + (nOk === 0 ? ' zero' : '') + (nOk === p.mots.length ? ' full' : '');
    put(cnt, h('b', null, nOk + '/' + p.mots.length), ' mots compris ',
      h('span', { class: 'ph-dots' }, p.mots.map((w, k) => h('i', { class: S.rev[k] === 2 ? 'on' : '' }))));

    const main = $('#ph-main');
    main.innerHTML = '';
    if (allClear()) return put(main, doneBlock());
    put(main, explain());
  }

  function tap(k) {
    const w = S.p.mots[k];
    Sound.unlock();
    const before = S.rev[k];
    if (before === 0) S.rev[k] = (w.k !== 'v' && w.mot) ? 1 : 2;
    else if (before === 1) S.rev[k] = 2;
    S.last = k;
    draw(before !== S.rev[k] ? k : null);
    // le son : le mot de base d'abord, puis le mot de la phrase
    if (S.rev[k] === 1) say(w.mot[0]);
    else say(w.ar);
    if (before !== S.rev[k]) Sound.fx('pop');
    if (allClear() && before !== 2) finish();
    else if (window.innerWidth < 700) { const ex = $('.ph-caption') || $('.ph-explain'); if (ex) ex.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  // Espace : découvre la prochaine étape (le mot suivant, ou la suite du mot en cours)
  function stepForward() {
    if (S.last != null && S.rev[S.last] === 1) return tap(S.last);
    const k = S.rev.findIndex(s => s < 2);
    if (k >= 0) tap(k);
  }

  function vcard(img, ar, fr) {
    return h('button', { class: 'ph-vcard', onclick: () => say(ar) },
      h('span', { class: 'ph-vimg' }, img || '🔤'),
      h('span', { class: 'ar', lang: 'ar' }, ar),
      h('small', null, fr));
  }

  function lessonLink(w) {
    if (w.lecon === 'conj') return h('button', { class: 'ph-lesson', onclick: () => go('#/gram/conj') }, '🔁 Atelier de conjugaison', icon('arrowR'));
    if (!w.lecon || typeof G_LESSONS === 'undefined') return null;
    const L = G_LESSONS.find(x => x.n === w.lecon);
    return L ? h('button', { class: 'ph-lesson', onclick: () => go('#/gram/L/' + L.n) }, '📘 Leçon ' + L.n + ' · ' + L.title, icon('arrowR')) : null;
  }

  function explain() {
    const p = S.p, k = S.last;
    if (k == null) {
      return h('section', { class: 'card ph-explain ph-start' },
        h('span', { class: 'ph-hand' }, '👆'),
        h('p', null, 'Touche un mot de la phrase pour découvrir ce qu’il veut dire.'),
        h('small', { class: 'muted' }, 'Commence par la droite : l’arabe se lit de droite à gauche.'));
    }
    const w = p.mots[k], s = S.rev[k];
    if (s === 1) {
      return [
        h('section', { class: 'card ph-explain' },
          h('span', { class: 'ph-pill k-v' }, KINDS.v.head),
          h('div', { class: 'ph-vcards' }, vcard(w.mot[2], w.mot[0], w.mot[1]))),
        h('p', { class: 'ph-caption' }, h('span', { class: 'ph-acc' }, 'veut dire : '), '« ' + w.mot[1] + ' ».'),
        h('div', { class: 'ph-more' },
          h('p', null, 'Mais ici, il a changé…'),
          h('button', { class: 'btn btn-primary ph-next ' + KINDS[w.k].cls, onclick: () => tap(k) }, 'Voir pourquoi', icon('arrowR'))),
      ];
    }
    if (w.k === 'v') {
      return [
        h('section', { class: 'card ph-explain' },
          h('span', { class: 'ph-pill k-v' }, KINDS.v.head),
          h('div', { class: 'ph-vcards' }, vcard(w.img, w.base || w.ar, w.fr))),
        h('p', { class: 'ph-caption' }, h('span', { class: 'ar ph-cap-ar' }, w.ar), ' ', h('span', { class: 'ph-acc' }, 'veut dire : '), '« ' + w.fr + ' ».'),
        w.note ? h('p', { class: 'ph-note' }, '💡 ', w.note) : null,
      ];
    }
    const K = KINDS[w.k];
    return [
      h('section', { class: 'card ph-explain' },
        h('span', { class: 'ph-pill ' + K.cls }, K.head + ' · ' + w.regle),
        w.de && w.a
          ? h('div', { class: 'ph-trans' },
            h('button', { class: 'ph-side', onclick: () => say(w.de[0]) }, h('span', { class: 'ar', lang: 'ar' }, w.de[0]), h('small', null, w.de[1])),
            h('span', { class: 'ph-arrow', 'aria-hidden': 'true' }, '→'),
            h('button', { class: 'ph-side to ' + K.cls, onclick: () => say(w.a[0]) }, h('span', { class: 'ar', lang: 'ar' }, w.a[0]), h('small', null, w.a[1])))
          : h('div', { class: 'ph-single' },
            h('button', { class: 'ph-side to ' + K.cls, onclick: () => say(w.ar) }, h('span', { class: 'ar', lang: 'ar' }, w.ar), h('small', null, w.fr))),
        w.note ? h('p', { class: 'ph-note in' }, w.note) : null,
        lessonLink(w)),
      w.de && w.a
        ? h('p', { class: 'ph-caption' }, 'Alors « ' + w.de[1] + ' » devient ', h('span', { class: K.cls + '-t' }, '« ' + w.a[1] + ' »'), '.')
        : h('p', { class: 'ph-caption' }, h('span', { class: 'ar ph-cap-ar' }, w.ar), ' ', h('span', { class: 'ph-acc' }, 'veut dire : '), '« ' + w.fr + ' ».'),
    ];
  }

  function doneBlock() {
    const p = S.p;
    const i = PHRASES.indexOf(p);
    const nextP = PHRASES.slice(i + 1).find(x => !isDone(x)) || PHRASES[i + 1];
    return [
      h('div', { class: 'ph-done-pill' }, h('span', null, 'Phrase comprise')),
      h('section', { class: 'card ph-done' },
        p.illu ? h('div', { class: 'ph-illu big', 'aria-hidden': 'true' }, p.illu) : null,
        h('p', { class: 'ph-done-fr' }, frParts(p, true)),
        p.astuce ? h('p', { class: 'ph-note' }, '💡 ', p.astuce) : null),
      h('div', { class: 'ph-done-actions' },
        h('button', { class: 'btn btn-light', onclick: e => playSentence(e.currentTarget) }, icon('play'), 'Réécouter'),
        h('button', { class: 'btn btn-light', onclick: () => { S.rev = p.mots.map(() => 0); S.last = null; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, 'Recommencer'),
        nextP ? h('button', { class: 'btn btn-primary', onclick: () => go('#/phrases/' + nextP.id) }, 'Phrase suivante', icon('arrowR'))
          : h('button', { class: 'btn btn-primary', onclick: () => go('#/phrases/exos') }, icon('trophy'), 'Exercices')),
    ];
  }

  async function finish() {
    const p = S.p;
    const first = !isDone(p);
    if (first) Store.set({ phrDone: Object.assign({}, doneMap(), { [p.id]: 1 }) });
    setTimeout(() => { const d = $('.ph-done-pill'); if (d) d.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 120);
    await sleep(700);
    if (S.p !== p || S.view !== 'phrase') return;
    Sound.fx('win');
    if (first) confetti();
    await sleep(500);
    if (S.p === p && S.view === 'phrase') playSentence($('.ph-listen'));
  }

  async function playSentence(btn) {
    Sound.unlock();
    if (btn) { btn.classList.remove('ping'); void btn.offsetWidth; btn.classList.add('ping'); }
    const words = $$('.ph-word');
    words.forEach(x => x.classList.add('reading'));
    await say(S.p.ar, 0.7);
    words.forEach(x => x.classList.remove('reading'));
  }

  /* ---------- Exercices ---------- */
  function pool() {
    const done = PHRASES.filter(isDone);
    return done.length >= 4 ? done : PHRASES.slice(0, Math.max(7, done.length));
  }

  function renderExosPage() {
    const app = $('#app');
    app.innerHTML = '';
    put(app,
      head('Toutes les phrases', '#/phrases'),
      h('main', { class: 'card panel exos', id: 'panel' }),
      bottomNav('#/phrases'));
    renderExos($('#panel'));
  }

  function renderExos(panel) {
    panel.className = 'card panel exos';
    panel.innerHTML = '';
    document.body.classList.toggle('quiz-on', !!S.quiz);
    if (S.quiz) return renderQuiz(panel);
    const nDone = doneCount();
    put(panel,
      h('div', { class: 'exos-head' }, h('h2', null, 'Exercices'), h('span', { class: 'star-pill', html: ICON.star + ' ' + allStars() + ' / 9' })),
      h('p', { class: 'muted' }, nDone >= 4
        ? 'Les jeux utilisent les ' + nDone + ' phrases que tu as comprises. Zéro faute = 3 étoiles.'
        : 'Les jeux utilisent les premières phrases. Comprends-en d’autres pour varier ! Zéro faute = 3 étoiles.'),
      h('div', { class: 'vb-levels' }, LEVELS.map(l => {
        const s = Store.getStars(STAR_KEY, l.id);
        return h('button', { class: 'vb-level' + (s ? ' done' : ''), style: { '--c': l.color }, onclick: () => startQuiz(l.id) },
          h('span', { class: 'vb-level-ic' }, l.emoji),
          h('span', { class: 'vb-level-txt' }, h('b', null, l.name), h('small', null, l.desc), starRow(s)),
          h('span', { class: 'ic', html: ICON.play }));
      })));
  }

  function buildQuiz(level) {
    const P = pool();
    if (level === 'sens') {
      return shuffle(P).slice(0, 6).map(p => {
        const others = shuffle(PHRASES.filter(x => x !== p)).slice(0, 2);
        return { kind: 'sens', p, options: shuffle([p, ...others]) };
      });
    }
    if (level === 'mot') {
      const items = shuffle(P.flatMap(p => p.mots.map((w, k) => ({ p, k })))).slice(0, 8);
      const allFr = [...new Set(PHRASES.flatMap(p => p.mots.map(w => w.fr)))];
      return items.map(({ p, k }) => {
        const right = p.mots[k].fr;
        const others = shuffle(allFr.filter(f => f !== right && !p.mots.some(w => w.fr === f))).slice(0, 3);
        return { kind: 'mot', p, k, options: shuffle([right, ...others]), right };
      });
    }
    return shuffle(P).slice(0, 5).map(p => ({ kind: 'ordre', p, pieces: shuffle(p.mots.map((w, k) => ({ label: w.ar, k }))) }));
  }

  function startQuiz(level) {
    Sound.unlock();
    const qs = buildQuiz(level);
    S.quiz = { level, qs, i: 0, total: qs.length, doneSteps: 0, errors: 0, streak: 0, best: 0 };
    renderExos($('#panel'));
    window.scrollTo(0, 0);
  }

  function quitQuiz() { S.quiz = null; document.body.classList.remove('quiz-on'); renderExos($('#panel')); }

  function renderQuiz(panel) {
    const Q = S.quiz;
    document.body.classList.add('quiz-on');
    panel.innerHTML = '';
    if (Q.i >= Q.qs.length) return renderBravo(panel);
    const q = Q.qs[Q.i];
    Q.answered = false;
    const lvl = LEVELS.find(l => l.id === Q.level);
    const body = h('div', { class: 'quiz-body' }, h('small', { class: 'quiz-tag' }, 'Une phrase en arabe · ' + lvl.name));
    put(panel,
      h('div', { class: 'quiz-head' },
        h('button', { class: 'round small', 'aria-label': 'Quitter', onclick: quitQuiz, html: ICON.close }),
        h('div', { class: 'progress' }, h('i', { style: { width: (Q.doneSteps / Q.total * 100) + '%' } })),
        h('span', { class: 'streak' + (Q.streak >= 2 ? ' hot' : '') }, '🔥 ', String(Q.streak))),
      body);

    if (q.kind === 'sens') {
      put(body,
        h('h2', null, 'Que veut dire cette phrase ?'),
        h('button', { class: 'ph-q-sentence', onclick: () => say(q.p.ar, 0.7) },
          h('span', { class: 'ar', dir: 'rtl', lang: 'ar' }, q.p.ar), h('span', { class: 'ic', html: ICON.sound })),
        h('div', { class: 'ph-opts' }, q.options.map((o, k) => h('button', {
          class: 'ph-opt', 'data-id': o.id, onclick: e => answer(q, o === q.p, e.currentTarget, () => $(`.ph-opt[data-id="${q.p.id}"]`)),
        }, h('small', null, k + 1), h('span', null, frText(o))))));
      setTimeout(() => { if (S.quiz === Q && Q.qs[Q.i] === q) say(q.p.ar, 0.7); }, 350);
    } else if (q.kind === 'mot') {
      put(body,
        h('h2', null, 'Que veut dire le mot en couleur ?'),
        h('button', { class: 'ph-q-sentence', onclick: () => say(q.p.mots[q.k].ar) },
          h('span', { class: 'ar', dir: 'rtl', lang: 'ar' }, q.p.mots.flatMap((w, k) => [k ? ' ' : '', k === q.k ? h('mark', null, w.ar) : w.ar])),
          h('span', { class: 'ic', html: ICON.sound })),
        h('div', { class: 'ph-opts' }, q.options.map((o, k) => h('button', {
          class: 'ph-opt', 'data-fr': o, onclick: e => answer(q, o === q.right, e.currentTarget, () => $$('.ph-opt').find(b => b.dataset.fr === q.right)),
        }, h('small', null, k + 1), h('span', null, o)))));
      setTimeout(() => { if (S.quiz === Q && Q.qs[Q.i] === q) say(q.p.mots[q.k].ar); }, 350);
    } else {
      q.built = [];
      put(body,
        h('h2', null, 'Remets les mots dans l’ordre'),
        h('p', { class: 'ph-q-fr' }, '« ' + frText(q.p) + ' »'),
        h('p', { class: 'muted ph-q-hint' }, 'L’arabe se lit de droite à gauche : le premier mot va à droite.'),
        h('div', { class: 'ph-slots', dir: 'rtl', id: 'ph-slots' }),
        h('div', { class: 'ph-pieces', dir: 'rtl' }, q.pieces.map((pc, k) => h('button', {
          class: 'ph-piece', 'data-k': k,
          onclick: e => {
            if (Q.answered || e.currentTarget.disabled) return;
            e.currentTarget.disabled = true; q.built.push(k); say(pc.label); drawSlots(q);
            if (q.built.length === q.pieces.length) checkOrder(q);
          },
        }, h('span', { class: 'ar', lang: 'ar' }, pc.label)))));
      drawSlots(q);
    }
  }

  function bump(Q, ok) {
    if (ok) { Q.streak++; Q.best = Math.max(Q.best, Q.streak); Sound.fx('good'); }
    else { Q.errors++; Q.streak = 0; Sound.fx('bad'); }
    Q.doneSteps++;
    const bar = $('.progress i'); if (bar) bar.style.width = (Q.doneSteps / Q.total * 100) + '%';
    const s = $('.streak'); if (s) { s.lastChild.textContent = Q.streak; s.classList.toggle('hot', Q.streak >= 2); }
  }
  function next(Q, delay) { setTimeout(() => { if (S.quiz !== Q) return; Q.i++; renderQuiz($('#panel')); }, delay); }

  function answer(q, ok, el, findRight) {
    const Q = S.quiz;
    if (Q.answered) return;
    Q.answered = true;
    el.classList.add(ok ? 'good' : 'bad');
    if (!ok) { const r = findRight(); if (r) r.classList.add('good', 'reveal'); }
    bump(Q, ok);
    if (q.kind === 'mot') {
      const w = q.p.mots[q.k];
      $('.ph-q-sentence').after(h('p', { class: 'ph-q-why' }, h('span', { class: 'ph-tag ' + KINDS[w.k].cls }, KINDS[w.k].tag), ' ', w.note || ('« ' + w.fr + ' »')));
    }
    next(Q, ok ? 1100 : 2200);
  }

  function drawSlots(q) {
    const Q = S.quiz, box = $('#ph-slots'); if (!box) return;
    box.innerHTML = '';
    q.pieces.forEach((_, i) => {
      const k = q.built[i];
      const pc = k != null ? q.pieces[k] : null;
      box.append(h('button', {
        class: 'ph-slot' + (pc ? ' full' : ''),
        onclick: () => {
          if (Q.answered || k == null) return;
          q.built.splice(i, 1);
          const el = $(`.ph-piece[data-k="${k}"]`); if (el) el.disabled = false;
          drawSlots(q);
        },
      }, pc ? h('span', { class: 'ar', lang: 'ar' }, pc.label) : h('small', null, i + 1)));
    });
  }

  function checkOrder(q) {
    const Q = S.quiz;
    Q.answered = true;
    const ok = q.built.every((k, i) => q.p.mots[i].ar === q.pieces[k].label);
    const box = $('#ph-slots');
    box.classList.add(ok ? 'good' : 'bad');
    if (!ok) box.after(h('div', { class: 'correction' }, 'La bonne phrase : ', h('span', { class: 'ar', dir: 'rtl' }, q.p.ar)));
    bump(Q, ok);
    setTimeout(() => say(q.p.ar, 0.7), 300);
    next(Q, ok ? 2000 : 3200);
  }

  function renderBravo(panel) {
    const Q = S.quiz;
    const stars = Q.errors === 0 ? 3 : Q.errors <= 2 ? 2 : 1;
    Store.setStars(STAR_KEY, Q.level, stars);
    Sound.fx('win');
    confetti();
    const idx = LEVELS.findIndex(l => l.id === Q.level);
    const nextLvl = LEVELS[idx + 1];
    put(panel, h('div', { class: 'bravo' },
      h('div', { class: 'bravo-stars' }, [1, 2, 3].map(i => h('span', { class: 'ic big' + (i <= stars ? ' on' : ''), style: { animationDelay: (i * 0.18) + 's' }, html: ICON.star }))),
      h('h2', null, stars === 3 ? 'Bravo, parfait !' : stars === 2 ? 'Bravo, très bien !' : 'Bravo, continue !'),
      h('p', null, Q.errors === 0 ? 'Aucune erreur 🎯 · meilleure série 🔥 ' + Q.best : Q.errors + (Q.errors > 1 ? ' erreurs' : ' erreur') + ' · meilleure série 🔥 ' + Q.best),
      h('div', { class: 'bravo-actions' },
        h('button', { class: 'btn btn-light', onclick: () => startQuiz(Q.level) }, 'Recommencer'),
        nextLvl ? h('button', { class: 'btn btn-primary', onclick: () => startQuiz(nextLvl.id) }, nextLvl.name, icon('arrowR')) : null,
        h('button', { class: 'btn btn-dark', onclick: quitQuiz }, 'Voir les jeux'))));
  }

  /* ---------- Carte sur l'accueil de Iqra ---------- */
  function homeLink() {
    return h('a', { class: 'big-link phr', href: '#/phrases' },
      h('span', { class: 'bl-tag' }, 'Nouveau'),
      h('b', null, 'Une phrase en arabe'),
      h('small', null, PHRASES.length + ' phrases à décoder mot par mot : vocabulaire, grammaire et conjugaison, jusqu’aux versets du Coran. ' + doneCount() + '/' + PHRASES.length + ' comprises.'),
      h('span', { class: 'bl-ar ar', dir: 'rtl' }, 'بِنْتٌ صَغِيرَةٌ'));
  }

  /* ---------- Clavier (Mac) ---------- */
  document.addEventListener('keydown', e => {
    if (UI.view !== 'phrases' || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (S.view === 'phrase') {
      if (e.key === ' ' && tag !== 'INPUT') { e.preventDefault(); if (!allClear()) stepForward(); return; }
      if (e.key === 'r' || e.key === 'R') { e.preventDefault(); playSentence($('.ph-listen')); return; }
      if (e.key === 'Escape') { go('#/phrases'); return; }
      return;
    }
    if (S.view === 'exos' && S.quiz) {
      const Q = S.quiz, q = Q.qs[Q.i];
      if (e.key === 'Escape') { quitQuiz(); return; }
      if (!q || Q.answered) return;
      if (e.key === 'r' || e.key === 'R') { e.preventDefault(); say(q.kind === 'mot' ? q.p.mots[q.k].ar : q.p.ar, 0.7); return; }
      if (/^[1-9]$/.test(e.key)) {
        const b = q.kind === 'ordre' ? $$('.ph-piece')[+e.key - 1] : $$('.ph-opt')[+e.key - 1];
        if (b) { e.preventDefault(); b.click(); }
      }
      if (q.kind === 'ordre' && e.key === 'Backspace') { e.preventDefault(); const last = $$('#ph-slots .ph-slot.full').pop(); if (last) last.click(); }
    }
  });

  return { route, homeLink };
})();
