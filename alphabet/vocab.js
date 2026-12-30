/* Iqra · Vocabulaire : thèmes, cartes à écouter et exercices à étoiles.
   Les mots sont dans vocab-data.js. Ce fichier s'appuie sur les outils de app.js
   (h, put, ICON, Sound, Store, toast, confetti...) qui sont chargés avant d'être utilisés.

   Adresses :  #/vocab                  liste des thèmes
               #/vocab/<theme>          onglet Découvrir
               #/vocab/<theme>/exos     onglet Exercices */
'use strict';

const Vocab = (() => {
  const LEVELS = [
    { id: 'ecoute', name: 'Écoute et trouve', emoji: '👂', desc: 'Écoute le mot et trouve l\'image' },
    { id: 'relie', name: 'Les paires', emoji: '🔗', desc: 'Lis et relie chaque mot à son image' },
    { id: 'construis', name: 'Construis le mot', emoji: '🧱', desc: 'Remets les lettres dans l\'ordre' },
  ];
  const MARKS_RE = /[ً-ٰٟ]/;
  const starKey = t => 'vocab:' + t.id;
  const S = { theme: null, tab: 'decouvrir', quiz: null, playAll: null };

  /* ---------- Progression (dans le même Store que le reste de Iqra) ---------- */
  const seenMap = () => Store.state.vocabSeen || {};
  const isSeen = w => !!seenMap()[w.ar];
  function markSeen(w) {
    if (isSeen(w)) return;
    Store.set({ vocabSeen: Object.assign({}, seenMap(), { [w.ar]: 1 }) });
  }
  const seenCount = t => t.words.filter(isSeen).length;
  // « Appris » : marque volontaire, distincte du simple fait d'avoir touché la carte
  const learnedMap = () => Store.state.vocabLearned || {};
  const isLearned = w => !!learnedMap()[w.ar];
  function toggleLearned(w) {
    const m = Object.assign({}, learnedMap());
    if (m[w.ar]) delete m[w.ar]; else m[w.ar] = 1;
    Store.set({ vocabLearned: m });
  }
  const themeStars = t => LEVELS.reduce((a, l) => a + Store.getStars(starKey(t), l.id), 0);
  const allStars = () => VOCAB_THEMES.reduce((a, t) => a + themeStars(t), 0);
  const showTr = () => !!Store.state.vocabTr;
  // Thèmes à débloquer : le premier est ouvert, puis le suivant s'ouvre dès que le précédent est commencé
  // (un mot écouté ou une étoile). La progression déjà acquise reste ouverte.
  const themeUnlocked = t => {
    const i = VOCAB_THEMES.indexOf(t);
    if (i <= 0 || Store.state.unlockAll) return true;
    const prev = VOCAB_THEMES[i - 1];
    return seenCount(prev) > 0 || themeStars(prev) > 0;
  };

  /* ---------- Routeur ---------- */
  function route() {
    const m = location.hash.match(/^#\/vocab(?:\/([\w-]+))?(?:\/(\w+))?/);
    if (!m) { stopAll(); document.body.classList.remove('vb-page'); return false; }
    Sound.stop();
    stopAll();
    if (typeof endTuto === 'function') endTuto(false);
    if (typeof Coran !== 'undefined' && Coran.stop) Coran.stop();
    document.body.classList.remove('quiz-on', 'wide');
    if (typeof updateSoundBanner === 'function') updateSoundBanner(Sound.current);
    UI.view = 'vocab';
    document.body.classList.add('vb-page');
    const t = m[1] && VOCAB_THEMES.find(x => x.id === m[1]);
    if (m[1] && !t) { location.replace('#/vocab'); return true; }
    if (S.theme !== t || (m[2] || 'decouvrir') !== S.tab) S.quiz = null;
    S.theme = t || null;
    S.tab = m[2] === 'exos' ? 'exos' : 'decouvrir';
    if (t && !themeUnlocked(t)) { location.replace('#/vocab'); toast('Écoute un mot du thème précédent pour ouvrir celui-ci 🔒'); return true; }
    if (t) renderTheme(); else renderIndex();
    window.scrollTo(0, 0);
    return true;
  }

  function bottomNav(back) {
    return h('nav', { class: 'bottom-nav' },
      h('button', { class: 'round', 'aria-label': 'Retour', onclick: () => go(back), html: ICON.arrowL }),
      h('button', { class: 'round', 'aria-label': 'Accueil de Iqra', onclick: () => go('#/'), html: ICON.home }),
      h('button', { class: 'round', 'aria-label': 'Tous les thèmes', onclick: () => go('#/vocab'), html: ICON.grid }),
      h('button', { class: 'round sound-btn', 'aria-label': 'Tester le son', onclick: soundHelp, html: ICON.sound }));
  }

  /* ---------- Liste des thèmes ---------- */
  function renderIndex() {
    const app = $('#app');
    app.innerHTML = '';
    const total = VOCAB_THEMES.reduce((a, t) => a + t.words.length, 0);
    const seen = VOCAB_THEMES.reduce((a, t) => a + seenCount(t), 0);
    put(app,
      h('header', { class: 'vb-head' },
        h('button', { class: 'vb-back', onclick: () => go('#/') }, icon('arrowL'), 'Iqra'),
        h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', onclick: soundHelp, html: ICON.sound })),
      h('section', { class: 'hero card vb-hero' },
        h('div', { class: 'hero-ring vb-ring', style: { '--p': total ? seen / total : 0 } }, h('b', null, seen), h('small', null, '/' + total)),
        h('div', { class: 'hero-txt' },
          h('h2', null, 'Le vocabulaire'),
          h('p', null, total + ' mots de la vie courante, en images et avec le son. Touche un thème pour commencer.'),
          h('span', { class: 'star-pill', html: ICON.star + ' ' + allStars() + ' étoiles' }))),
      VOCAB_GROUPS.flatMap(g => [
        h('h2', { class: 'vb-group', style: { '--c': g.color } }, h('span', null, g.emoji), g.titre),
        h('div', { class: 'vb-themes' }, g.themes.map(t => {
          const n = seenCount(t), st = themeStars(t);
          const open = themeUnlocked(t);
          const prev = VOCAB_THEMES[VOCAB_THEMES.indexOf(t) - 1];
          if (!open) return h('button', { class: 'vb-theme locked', style: { '--c': g.color }, onclick: () => toast('Commence « ' + prev.titre + ' » pour ouvrir celui-ci 🔒') },
            h('span', { class: 'vb-theme-emo' }, h('span', { class: 'ic lock', html: ICON.lock })),
            h('span', { class: 'vb-theme-txt' },
              h('b', null, t.titre),
              h('small', null, 'Commence « ' + prev.titre + ' »')));
          return h('button', { class: 'vb-theme' + (n === t.words.length ? ' done' : ''), style: { '--c': g.color }, onclick: () => go('#/vocab/' + t.id) },
            h('span', { class: 'vb-theme-emo' }, t.emoji),
            h('span', { class: 'vb-theme-txt' },
              h('b', null, t.titre),
              h('span', { class: 'ar', dir: 'rtl' }, t.ar),
              h('span', { class: 'vb-bar' }, h('i', { style: { width: (n / t.words.length * 100) + '%' } })),
              h('small', null, n + '/' + t.words.length + ' mots · ', h('span', { class: 'mini-stars', html: ICON.star + ' ' + st + '/9' }))));
        })),
      ]),
      h('p', { class: 'foot muted' }, 'Iqra · vocabulaire'),
      bottomNav('#/'));
  }

  /* ---------- Écran d'un thème ---------- */
  function renderTheme() {
    const t = S.theme, g = t.group;
    const app = $('#app');
    app.innerHTML = '';
    put(app,
      h('header', { class: 'vb-head' },
        h('button', { class: 'vb-back', onclick: () => go('#/vocab') }, icon('arrowL'), 'Tous les thèmes'),
        h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', onclick: soundHelp, html: ICON.sound })),
      h('section', { class: 'vb-title', style: { '--c': g.color } },
        h('span', { class: 'vb-title-emo' }, t.emoji),
        h('span', { class: 'vb-title-txt' }, h('h1', null, t.titre), h('span', { class: 'ar', dir: 'rtl' }, t.ar)),
        h('button', { class: 'vb-title-say', 'aria-label': 'Écouter le titre', onclick: () => Sound.say(t.ar, { rate: 0.8 }), html: ICON.sound })),
      h('nav', { class: 'tabs' },
        h('button', { class: 'tab' + (S.tab === 'decouvrir' ? ' on' : ''), onclick: () => go('#/vocab/' + t.id) }, icon('grid'), 'Découvrir'),
        h('button', { class: 'tab' + (S.tab === 'exos' ? ' on' : ''), onclick: () => go('#/vocab/' + t.id + '/exos') }, icon('trophy'), 'Exercices',
          h('span', { class: 'tab-stars', html: ICON.star + ' ' + themeStars(t) }))),
      h('main', { class: 'card panel', id: 'panel' }),
      bottomNav('#/vocab'));
    const panel = $('#panel');
    if (S.tab === 'exos') renderExos(panel); else renderDiscover(panel);
  }

  /* ---------- Découvrir ---------- */
  function renderDiscover(panel) {
    const t = S.theme;
    panel.className = 'card panel vb-discover';
    panel.innerHTML = '';
    const playBtn = h('button', { class: 'btn btn-dark vb-playall', onclick: () => togglePlayAll(playBtn) }, icon('play'), 'Écouter tous les mots');
    const trInput = h('input', { type: 'checkbox', checked: showTr(), onchange: e => { Store.set({ vocabTr: e.target.checked }); panel.classList.toggle('with-tr', e.target.checked); } });
    panel.classList.toggle('with-tr', showTr());
    put(panel,
      h('div', { class: 'vb-tools' },
        playBtn,
        h('label', { class: 'vb-switch' }, trInput, h('i'), h('span', null, 'Aide à la lecture (phonétique)'))),
      h('p', { class: 'vb-hint muted' }, 'Touche une carte pour entendre le mot.'),
      h('div', { class: 'vb-grid' }, t.words.map((w, k) => h('button', {
        class: 'vb-card' + (isSeen(w) ? ' seen' : '') + (isLearned(w) ? ' learned' : ''), 'data-k': k,
        onclick: e => { stopAll(); sayWord(w, e.currentTarget); },
      },
        h('span', { class: 'vb-img' + (/^[\d½]+$/.test(w.img) ? ' num' : '') }, w.img),
        h('span', { class: 'vb-ar ar', dir: 'rtl', lang: 'ar' }, w.ar),
        h('span', { class: 'vb-tr' }, w.tr),
        h('span', { class: 'vb-fr' }, w.fr),
        h('span', {
          class: 'vb-appris' + (isLearned(w) ? ' on' : ''), role: 'button', tabindex: '0',
          'aria-pressed': isLearned(w) ? 'true' : 'false',
          onclick: e => { e.stopPropagation(); toggleLearned(w); e.currentTarget.closest('.vb-card').classList.toggle('learned', isLearned(w)); e.currentTarget.classList.toggle('on', isLearned(w)); e.currentTarget.textContent = isLearned(w) ? '✓ Appris' : 'Appris'; e.currentTarget.setAttribute('aria-pressed', isLearned(w) ? 'true' : 'false'); },
        }, isLearned(w) ? '✓ Appris' : 'Appris')))),
      h('button', { class: 'btn btn-primary wide', onclick: () => go('#/vocab/' + t.id + '/exos') }, icon('trophy'), 'Passer aux exercices'));
  }

  function sayWord(w, el) {
    if (el) { el.classList.remove('speak'); void el.offsetWidth; el.classList.add('speak', 'seen'); }
    markSeen(w);
    return Sound.say(w.ar.replace(/[؟?]/g, ''), { rate: 0.75 });
  }

  async function togglePlayAll(btn) {
    if (S.playAll) { stopAll(); return; }
    Sound.unlock();
    const run = S.playAll = { stop: false };
    btn.classList.add('on');
    btn.lastChild.textContent = 'Arrêter la lecture';
    const cards = $$('.vb-card'), words = S.theme.words; // gardés : S.theme est vidé si l'on quitte le thème pendant l'écoute
    for (let k = 0; k < words.length; k++) {
      if (run.stop) break;
      const el = cards[k];
      if (el) { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); el.classList.add('playing'); }
      await sayWord(words[k], el);
      if (el) el.classList.remove('playing');
      await sleep(450);
    }
    if (S.playAll === run) stopAll();
  }

  function stopAll() {
    if (!S.playAll) return;
    S.playAll.stop = true;
    S.playAll = null;
    Sound.stop();
    $$('.vb-card.playing').forEach(c => c.classList.remove('playing'));
    const b = $('.vb-playall');
    if (b) { b.classList.remove('on'); b.lastChild.textContent = 'Écouter tous les mots'; }
  }

  /* ---------- Exercices ---------- */
  function renderExos(panel) {
    const t = S.theme;
    panel.className = 'card panel exos';
    panel.innerHTML = '';
    document.body.classList.toggle('quiz-on', !!S.quiz);
    if (S.quiz) return renderQuiz(panel);
    put(panel,
      h('div', { class: 'exos-head' }, h('h2', null, 'Exercices'), h('span', { class: 'star-pill', html: ICON.star + ' ' + themeStars(t) + ' / 9' })),
      h('p', { class: 'muted' }, 'Gagne jusqu\'à 3 étoiles à chaque jeu. Zéro faute = 3 étoiles.'),
      h('div', { class: 'vb-levels' }, LEVELS.map((l, k) => {
        const s = Store.getStars(starKey(t), l.id);
        return h('button', { class: 'vb-level' + (s ? ' done' : ''), style: { '--c': PALETTE[(k * 2 + 1) % PALETTE.length] }, onclick: () => startQuiz(l.id) },
          h('span', { class: 'vb-level-ic' }, l.emoji),
          h('span', { class: 'vb-level-txt' }, h('b', null, l.name), h('small', null, l.desc), starRow(s)),
          h('span', { class: 'ic', html: ICON.play }));
      })));
  }

  const clusters = ar => {
    const out = [];
    for (const ch of ar) {
      if (MARKS_RE.test(ch) && out.length) out[out.length - 1] += ch;
      else out.push(ch);
    }
    return out;
  };
  const buildable = w => !/[\s؟?.]/.test(w.ar) && clusters(w.ar).length >= 2 && clusters(w.ar).length <= 7;

  function pickWords(n, filter) {
    const pool = shuffle(S.theme.words.filter(filter || (() => true)));
    const out = [];
    while (out.length < n && pool.length) out.push(pool.shift());
    // thème trop petit : on complète en répétant
    const base = out.slice();
    while (out.length < n && base.length) out.push(base[out.length % base.length]);
    return out;
  }

  function buildQuiz(level) {
    const words = S.theme.words;
    if (level === 'ecoute') {
      return pickWords(8).map(w => {
        const others = shuffle(words.filter(x => x !== w && x.fr !== w.fr)).slice(0, 3);
        return { kind: 'ecoute', word: w, options: shuffle([w, ...others]) };
      });
    }
    if (level === 'relie') {
      const ws = pickWords(12);
      return [ws.slice(0, 4), ws.slice(4, 8), ws.slice(8, 12)].map(group => ({ kind: 'relie', words: group, done: 0 }));
    }
    let ws = pickWords(6, buildable);
    if (!ws.length) ws = pickWords(6);
    return ws.map(w => {
      const target = clusters(w.ar);
      return { kind: 'construis', word: w, target, pieces: shuffle(target.map((p, k) => ({ label: p, k }))) };
    });
  }

  function startQuiz(level) {
    Sound.unlock();
    stopAll();
    const qs = buildQuiz(level);
    const total = qs.reduce((a, q) => a + (q.kind === 'relie' ? q.words.length : 1), 0);
    S.quiz = { level, qs, i: 0, total, doneSteps: 0, errors: 0, good: 0, streak: 0, best: 0 };
    renderExos($('#panel'));
    window.scrollTo(0, 0);
  }

  function quizHead(Q) {
    return h('div', { class: 'quiz-head' },
      h('button', { class: 'round small', 'aria-label': 'Quitter', onclick: () => { S.quiz = null; document.body.classList.remove('quiz-on'); renderTheme(); }, html: ICON.close }),
      h('div', { class: 'progress' }, h('i', { style: { width: (Q.doneSteps / Q.total * 100) + '%' } })),
      Q.level === 'relie' ? h('span', { class: 'vb-count' }, Math.min(Q.i + 1, Q.qs.length) + ' / ' + Q.qs.length)
        : h('span', { class: 'streak' + (Q.streak >= 2 ? ' hot' : '') }, '🔥 ', String(Q.streak)));
  }

  function renderQuiz(panel) {
    const Q = S.quiz;
    document.body.classList.add('quiz-on');
    panel.innerHTML = '';
    if (Q.i >= Q.qs.length) return renderBravo(panel);
    const q = Q.qs[Q.i];
    Q.answered = false;
    const lvl = LEVELS.find(l => l.id === Q.level);
    const body = h('div', { class: 'quiz-body' }, h('small', { class: 'quiz-tag' }, S.theme.titre + ' · ' + lvl.name));
    put(panel, quizHead(Q), body);

    if (q.kind === 'ecoute') {
      put(body,
        h('h2', null, 'Écoute le mot et trouve la bonne image'),
        h('button', { class: 'listen', onclick: () => playWord(q.word) }, h('span', { class: 'ic', html: ICON.sound }), h('small', null, 'Appuie pour écouter')),
        h('div', { class: 'vb-opts' }, q.options.map((o, k) => h('button', {
          class: 'vb-opt', 'data-ar': o.ar,
          onclick: e => answerEcoute(q, o, e.currentTarget),
        }, h('small', null, k + 1), h('span', { class: 'vb-img' + (/^[\d½]+$/.test(o.img) ? ' num' : '') }, o.img), h('span', { class: 'vb-fr' }, o.fr)))));
      setTimeout(() => { if (S.quiz === Q && Q.qs[Q.i] === q) playWord(q.word); }, 350);
    } else if (q.kind === 'relie') {
      put(body, h('h2', null, 'Touche un mot, puis son image'));
      const left = h('div', { class: 'vb-col vb-col-ar' }, shuffle(q.words).map(w => h('button', {
        class: 'vb-pair ar', dir: 'rtl', 'data-ar': w.ar, onclick: e => pickPair(q, 'ar', w, e.currentTarget),
      }, w.ar)));
      const right = h('div', { class: 'vb-col' }, shuffle(q.words).map(w => h('button', {
        class: 'vb-pair vb-pair-img', 'data-ar': w.ar, onclick: e => pickPair(q, 'img', w, e.currentTarget),
      }, h('span', { class: 'vb-img' + (/^[\d½]+$/.test(w.img) ? ' num' : '') }, w.img), h('span', { class: 'vb-fr' }, w.fr))));
      q.sel = { ar: null, img: null };
      put(body, h('div', { class: 'vb-match' }, left, right));
    } else {
      put(body,
        h('h2', null, 'Construis le mot'),
        h('div', { class: 'vb-model' },
          h('span', { class: 'vb-img' + (/^[\d½]+$/.test(q.word.img) ? ' num' : '') }, q.word.img),
          h('span', { class: 'vb-fr' }, q.word.fr),
          h('button', { class: 'vb-say', 'aria-label': 'Écouter le mot', onclick: () => playWord(q.word), html: ICON.sound })));
      q.built = [];
      const slots = h('div', { class: 'build-slots vb-slots', dir: 'rtl', id: 'vb-slots' });
      const pieces = h('div', { class: 'build-pieces', dir: 'rtl' }, q.pieces.map((p, k) => h('button', {
        class: 'piece', style: { '--c': PALETTE[k % PALETTE.length] }, 'data-k': k,
        onclick: e => {
          if (Q.answered || e.currentTarget.disabled) return;
          e.currentTarget.disabled = true; q.built.push(k); Sound.fx('pop'); drawSlots(q);
          if (q.built.length === q.target.length) checkBuild(q);
        },
      }, h('span', { class: 'ar' }, p.label))));
      put(body, slots, pieces);
      drawSlots(q);
      setTimeout(() => { if (S.quiz === Q && Q.qs[Q.i] === q) playWord(q.word); }, 350);
    }
  }

  function playWord(w) {
    const b = $('.listen'); if (b) { b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }
    return Sound.say(w.ar.replace(/[؟?]/g, ''), { rate: 0.75 });
  }

  function bump(Q, ok) {
    if (ok) { Q.good++; Q.streak++; Q.best = Math.max(Q.best, Q.streak); Sound.fx('good'); }
    else { Q.errors++; Q.streak = 0; Sound.fx('bad'); }
    const s = $('.streak'); if (s) { s.lastChild.textContent = Q.streak; s.classList.toggle('hot', Q.streak >= 2); if (ok) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } }
  }
  function advance(Q, steps) {
    Q.doneSteps += steps;
    const bar = $('.progress i'); if (bar) bar.style.width = (Q.doneSteps / Q.total * 100) + '%';
  }
  function next(Q, delay) {
    setTimeout(() => { if (S.quiz !== Q) return; Q.i++; renderQuiz($('#panel')); }, delay);
  }

  function answerEcoute(q, o, el) {
    const Q = S.quiz;
    if (Q.answered) return;
    Q.answered = true;
    const ok = o === q.word;
    el.classList.add(ok ? 'good' : 'bad');
    if (!ok) $$('.vb-opt').forEach(b => { if (b.dataset.ar === q.word.ar) b.classList.add('good', 'reveal'); });
    bump(Q, ok); advance(Q, 1);
    $('.listen').after(h('div', { class: 'vb-reveal ar', dir: 'rtl' }, q.word.ar));
    markSeen(q.word);
    if (ok) next(Q, 1100);
    else setTimeout(() => playWord(q.word).then(() => next(Q, 600)), 400);
  }

  function pickPair(q, side, w, el) {
    const Q = S.quiz;
    if (el.classList.contains('matched')) return;
    if (side === 'ar') Sound.say(w.ar, { rate: 0.75 });
    const prev = q.sel[side];
    if (prev) prev.el.classList.remove('sel');
    q.sel[side] = { w, el };
    el.classList.add('sel');
    const a = q.sel.ar, b = q.sel.img;
    if (!a || !b) return;
    q.sel = { ar: null, img: null };
    if (a.w === b.w) {
      [a.el, b.el].forEach(x => { x.classList.remove('sel'); x.classList.add('matched'); });
      bump(Q, true); advance(Q, 1); markSeen(a.w);
      q.done++;
      if (q.done === q.words.length) next(Q, 900);
    } else {
      [a.el, b.el].forEach(x => { x.classList.remove('sel'); x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 500); });
      bump(Q, false);
    }
  }

  function drawSlots(q) {
    const Q = S.quiz, slots = $('#vb-slots'); if (!slots) return;
    slots.innerHTML = '';
    q.target.forEach((_, i) => {
      const k = q.built[i];
      const p = k != null ? q.pieces[k] : null;
      slots.append(h('button', {
        class: 'slot' + (p ? ' full' : ''), style: p ? { '--c': PALETTE[k % PALETTE.length] } : null,
        onclick: () => {
          if (Q.answered || k == null) return;
          q.built.splice(i, 1);
          const el = $(`.piece[data-k="${k}"]`); if (el) el.disabled = false;
          drawSlots(q);
        },
      }, p ? h('span', { class: 'ar' }, p.label) : h('small', null, i + 1)));
    });
  }

  function checkBuild(q) {
    const Q = S.quiz;
    Q.answered = true;
    const got = q.built.map(k => q.pieces[k].label).join('');
    const ok = got === q.target.join('');
    const slots = $('#vb-slots');
    slots.classList.add(ok ? 'good' : 'bad');
    slots.after(h('div', { class: 'vb-reveal ar' + (ok ? ' ok' : ''), dir: 'rtl' }, q.word.ar));
    if (!ok) slots.after(h('div', { class: 'correction' }, 'La bonne réponse :'));
    bump(Q, ok); advance(Q, 1); markSeen(q.word);
    setTimeout(() => playWord(q.word).then(() => next(Q, ok ? 500 : 900)), 350);
  }

  function renderBravo(panel) {
    const Q = S.quiz, t = S.theme;
    const stars = Q.errors === 0 ? 3 : Q.errors <= 2 ? 2 : 1;
    Store.setStars(starKey(t), Q.level, stars);
    Sound.fx('win');
    confetti();
    const idx = LEVELS.findIndex(l => l.id === Q.level);
    const nextLvl = LEVELS[idx + 1];
    const ti = VOCAB_THEMES.indexOf(t);
    const nextTheme = VOCAB_THEMES[ti + 1];
    put(panel, h('div', { class: 'bravo' },
      h('div', { class: 'bravo-stars' }, [1, 2, 3].map(i => h('span', { class: 'ic big' + (i <= stars ? ' on' : ''), style: { animationDelay: (i * 0.18) + 's' }, html: ICON.star }))),
      h('h2', null, stars === 3 ? 'Bravo, parfait !' : stars === 2 ? 'Bravo, très bien !' : 'Bravo, continue !'),
      h('p', null, Q.errors === 0 ? 'Aucune erreur 🎯 · meilleure série 🔥 ' + Q.best : Q.errors + (Q.errors > 1 ? ' erreurs' : ' erreur') + ' · meilleure série 🔥 ' + Q.best),
      h('div', { class: 'bravo-actions' },
        h('button', { class: 'btn btn-light', onclick: () => startQuiz(Q.level) }, 'Recommencer'),
        nextLvl ? h('button', { class: 'btn btn-primary', onclick: () => startQuiz(nextLvl.id) }, nextLvl.name, icon('arrowR'))
          : nextTheme ? h('button', { class: 'btn btn-primary', onclick: () => go('#/vocab/' + nextTheme.id) }, nextTheme.emoji + ' ' + nextTheme.titre, icon('arrowR')) : null,
        h('button', { class: 'btn btn-dark', onclick: () => { S.quiz = null; document.body.classList.remove('quiz-on'); renderTheme(); } }, 'Voir les jeux'))));
  }

  /* ---------- Carte sur l'accueil de Iqra ---------- */
  function homeCard() {
    const total = VOCAB_THEMES.reduce((a, t) => a + t.words.length, 0);
    const seen = VOCAB_THEMES.reduce((a, t) => a + seenCount(t), 0);
    return [
      h('h2', { class: 'section-title' }, 'Le vocabulaire'),
      h('p', { class: 'section-sub' }, total + ' mots de la vie courante, rangés par thèmes, en images et avec le son.'),
      h('button', { class: 'card vb-home', onclick: () => go('#/vocab') },
        h('span', { class: 'vb-home-emos' }, VOCAB_GROUPS.map(g => h('span', null, g.emoji))),
        h('span', { class: 'vb-home-txt' },
          h('b', null, 'Découvrir les mots'),
          h('small', null, VOCAB_THEMES.length + ' thèmes · ' + seen + '/' + total + ' mots écoutés · ', h('span', { class: 'mini-stars', html: ICON.star + ' ' + allStars() }))),
        h('span', { class: 'ic', html: ICON.arrowR })),
    ];
  }

  window.addEventListener('hashchange', () => { if (!/^#\/vocab/.test(location.hash)) stopAll(); });

  // Clavier (ordinateur) : 1 à 4 = choisir une réponse, R = réécouter, Échap = quitter le jeu
  document.addEventListener('keydown', e => {
    if (UI.view !== 'vocab' || !S.quiz || e.metaKey || e.ctrlKey || e.altKey) return;
    const Q = S.quiz, q = Q.qs[Q.i];
    if (e.key === 'Escape') { S.quiz = null; document.body.classList.remove('quiz-on'); renderTheme(); return; }
    if (!q) return;
    if (e.key === 'r' || e.key === 'R') { e.preventDefault(); if (q.word) playWord(q.word); return; }
    if (q.kind === 'ecoute' && /^[1-4]$/.test(e.key)) { const b = $$('.vb-opt')[+e.key - 1]; if (b) b.click(); }
    if (q.kind === 'construis' && e.key === 'Backspace') {
      e.preventDefault();
      const last = $$('#vb-slots .slot.full').pop(); if (last) last.click();
    }
  });

  return { route, homeCard, clusters };
})();
