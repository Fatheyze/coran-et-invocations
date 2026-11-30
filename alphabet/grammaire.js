/* Harfi · Grammaire et conjugaison : écrans, conjugueur et exercices.
   Ce module est autonome : il utilise les outils de app.js (h, put, icon, go, toast…),
   Store pour les étoiles et Sound pour la voix. Routes : #/gram, #/gram/L/<n>/<onglet>,
   #/gram/conj, #/gram/conj/<racine>/<temps>. */
'use strict';

const Gram = (() => {
  /* ---------- Outils arabes ---------- */
  const F = 'َ', K = 'ِ', D = 'ُ', S = 'ْ', SH = 'ّ';
  const MV = { a: F, i: K, u: D };
  const MARK_RE = /[ً-ْٰ]/;
  const NONJ = new Set([...'اأإآدذرزوؤةءى']);
  const SUN_L = new Set(['ت', 'ث', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ل', 'ن']);
  const strip = s => s.replace(/[ً-ْٰ]/g, '');
  const baseChars = s => [...s].filter(c => !MARK_RE.test(c) && c !== '‍');
  const joins = s => { const b = baseChars(s); const l = b[b.length - 1]; return !!l && !NONJ.has(l) && /[؀-ۿ]/.test(l); };
  const ROOT_C = '#12A38C', ADD_C = '#FF6B4A';
  const COLORS = ['#FF6B4A', '#12B39A', '#4A6CFF', '#F5A300', '#B657F2', '#FF4F8B', '#1FA9E0', '#7CC23D', '#E8564F', '#8A63FF', '#00B3B8', '#FF8A1F'];

  // « الْ » + nom, avec les lettres solaires (chadda, ل muet)
  function withAl(b) { const c = b[0]; return SUN_L.has(c) ? 'ال' + c + SH + b.slice(1) : 'الْ' + b; }
  const indef = n => n.b + 'ٌ';
  const defN = n => withAl(n.b) + D;
  const defG = n => withAl(n.b) + K;
  const fem = b => b + F + 'ة';
  const openTa = b => b.replace(/ة$/, 'ت');
  const nounByB = b => G_NOUNS.find(n => n.b === b);
  const verbByR = r => G_VERBS.find(v => v.r === r);

  // Emoji d'un mot (pour les tuiles), à partir du vocabulaire
  const EMOJI = {};
  G_NOUNS.forEach(n => { EMOJI[strip(n.b)] = n.e; });
  G_PEOPLE.forEach(p => { EMOJI[strip(p.b)] = p.e; EMOJI[strip(p.b) + 'ة'] = p.e; });
  function emojiOf(ar) {
    if (ar.includes(' ')) return null;
    let s = strip(ar);
    if (s.startsWith('ال')) s = s.slice(2);
    const tries = [s, s.replace(/(ان|ون|ات)$/, ''), s.replace(/ات$/, 'ة'), s.replace(/تان$/, 'ة'), s.replace(/(ي|ك|ه|ها|نا|كم|هم)$/, ''), s.replace(/ت(ي|ك|ه|ها|نا|كم|هم)$/, 'ة')];
    for (const t of tries) if (EMOJI[t]) return EMOJI[t];
    return null;
  }

  /* ---------- Français ---------- */
  const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
  const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
  const vowel = s => /^[aeéèêiouhâîôû]/i.test(s);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const frArt = (n, def) => def ? (vowel(n.fr) ? 'l’' : n.fg === 'm' ? 'le ' : 'la ') + n.fr : (n.fg === 'm' ? 'un ' : 'une ') + n.fr;
  function subj(p, verb) { return p.fr === 'je' && vowel(verb) ? 'j’' : p.fr + ' '; }
  function ppOf(v, p) { return v.pp + (v.etre && v.pp !== 'assis' ? (p.f ? 'e' : '') + (p.pl ? 's' : '') : v.pp === 'assis' && p.f ? 'e' + (p.pl ? 's' : '') : ''); }
  const REFL = ['me', 'te', 's’', 'nous', 'vous', 's’'];
  function frPast(v, k, neg) {
    const p = G_PERS[k];
    const aux = (v.etre ? ETRE : AVOIR)[p.fi];
    const tail = p.d ? ' (à deux)' : '';
    if (v.refl) {
      const r = REFL[p.fi];
      const rr = r === 'me' || r === 'te' ? r.charAt(0) + '’' : r;
      if (neg) return p.fr + ' ne ' + (r.endsWith('’') ? r : r + ' ').replace(/^(m|t)e $/, '$1e ') + aux + ' pas ' + ppOf(v, p) + tail;
      return p.fr + ' ' + (vowel(aux) ? rr : r + ' ') + aux + ' ' + ppOf(v, p) + tail;
    }
    if (neg) return p.fr + ' ' + (vowel(aux) ? 'n’' : 'ne ') + aux + ' pas ' + ppOf(v, p) + tail;
    return subj(p, aux) + aux + ' ' + ppOf(v, p) + tail;
  }
  function frPres(v, k) {
    const p = G_PERS[k]; const f = v.pres[p.fi];
    const tail = p.d ? ' (à deux)' : '';
    if (v.refl && (p.fi === 3 || p.fi === 4)) return p.fr + ' ' + f + tail;
    return subj(p, f) + f + tail;
  }
  function frImp(v, k) { return v.imp[k === 'anta' || k === 'anti' ? 0 : 1] + ' !' + (k === 'antuma' ? ' (à deux)' : ''); }
  const frOf = (v, t, k, neg) => t === 'past' ? frPast(v, k, neg) : t === 'pres' ? frPres(v, k) : frImp(v, k);

  /* ---------- Conjugueur : renvoie des morceaux (racine / ajout) ---------- */
  function segs(v, t, k) {
    const [a, b, c] = [...v.r];
    let out;
    if (t === 'past') {
      const end = { huwa: F, hiya: F + 'تْ', huma: F + 'ا', humaF: F + 'تَا', hum: D + 'وا', hunna: S + 'نَ', anta: S + 'تَ', anti: S + 'تِ', antuma: S + 'تُمَا', antum: S + 'تُمْ', antunna: S + 'تُنَّ', ana: S + 'تُ', nahnu: S + 'نَا' }[k];
      out = [{ t: a + F, r: 1 }, { t: b + MV[v.pa], r: 1 }, { t: c, r: 1 }, { t: end, r: 0 }];
    } else if (t === 'pres') {
      const pre = { huwa: 'يَ', hiya: 'تَ', anta: 'تَ', anti: 'تَ', ana: 'أَ', nahnu: 'نَ', antum: 'تَ', antunna: 'تَ', hum: 'يَ', hunna: 'يَ', antuma: 'تَ', huma: 'يَ', humaF: 'تَ' }[k];
      const end = { huwa: D, hiya: D, anta: D, ana: D, nahnu: D, anti: K + 'ينَ', antum: D + 'ونَ', hum: D + 'ونَ', antunna: S + 'نَ', hunna: S + 'نَ', antuma: F + 'انِ', huma: F + 'انِ', humaF: F + 'انِ' }[k];
      out = [{ t: pre, r: 0 }, { t: a + S, r: 1 }, { t: b + MV[v.pr], r: 1 }, { t: c, r: 1 }, { t: end, r: 0 }];
    } else {
      const end = { anta: S, anti: K + 'ي', antuma: F + 'ا', antum: D + 'وا', antunna: S + 'نَ' }[k];
      out = [{ t: v.pr === 'u' ? 'اُ' : 'اِ', r: 0 }, { t: a + S, r: 1 }, { t: b + MV[v.pr], r: 1 }, { t: c, r: 1 }, { t: end, r: 0 }];
    }
    // une voyelle reste collée à sa lettre : on la rattache au morceau précédent
    for (let i = 1; i < out.length; i++) {
      while (out[i].t && MARK_RE.test(out[i].t[0])) { out[i - 1].t += out[i].t[0]; out[i].t = out[i].t.slice(1); }
    }
    return out.filter(s => s.t);
  }
  const conj = (v, t, k) => segs(v, t, k).map(s => s.t).join('');
  const pastHu = v => conj(v, 'past', 'huwa');

  // Affiche un mot en couleurs, sans casser les liaisons entre lettres
  function colorWord(parts, cls) {
    const el = h('span', { class: 'ar g-cw' + (cls ? ' ' + cls : ''), dir: 'rtl' });
    parts.forEach((s, i) => {
      const prev = parts[i - 1], next = parts[i + 1];
      const txt = (G.zwj && prev && joins(prev.t) ? '‍' : '') + s.t + (G.zwj && next && joins(s.t) ? '‍' : '');
      el.append(h('span', { style: { color: s.r ? ROOT_C : ADD_C } }, txt));
    });
    return el;
  }

  /* ---------- Progression ---------- */
  const LKEY = n => 'g' + n;
  const lessonStars = n => Store.stepStars(LKEY(n));
  const levelOpen = (key, i) => i === 0 || Store.getStars(key, 'n' + i) > 0;
  const lessonUnlocked = n => n <= 1 || Store.state.unlockAll || Store.getStars(LKEY(n - 1), 'n1') > 0;
  function gstate() { return Store.state.gram || { seen: {}, last: 1 }; }
  function gset(patch) { Store.set({ gram: Object.assign({}, gstate(), patch) }); }
  function markSeen(n) { const seen = Object.assign({}, gstate().seen); seen[n] = 1; gset({ seen, last: n }); }

  /* ---------- État de l'écran ---------- */
  const G = { route: null, screen: 0, quiz: null, conjTab: 'past', zwj: true };

  function handles(hash) { return /^#\/gram/.test(hash || ''); }
  function parse() {
    const hs = location.hash;
    let m = hs.match(/^#\/gram\/L\/(\d+)(?:\/(\w+))?/);
    if (m) return { view: 'lesson', n: Math.max(1, Math.min(20, +m[1])), tab: m[2] || 'cours' };
    m = hs.match(/^#\/gram\/conj\/([^/]+)(?:\/(\w+))?/);
    if (m) return { view: 'verb', r: decodeURIComponent(m[1]), tab: m[2] || 'past' };
    if (/^#\/gram\/conj/.test(hs)) return { view: 'conj' };
    return { view: 'home' };
  }

  function render() {
    const r = parse();
    const prev = G.route;
    if (r.view === 'lesson' && !lessonUnlocked(r.n)) {
      toast('Réussis le niveau 1 de la leçon ' + (r.n - 1) + ' pour ouvrir celle-ci 🔒');
      location.replace('#/gram'); return;
    }
    const same = prev && prev.view === r.view && prev.n === r.n && prev.r === r.r;
    if (!same) G.screen = 0;
    if (!(same && prev.tab === r.tab)) G.quiz = null;
    G.route = r;
    document.body.classList.toggle('quiz-on', !!G.quiz);
    document.body.classList.remove('wide', 'vb-page');
    document.body.classList.add('g-mode');
    const app = $('#app'); app.innerHTML = '';
    if (r.view === 'lesson') renderLesson(app, r);
    else if (r.view === 'conj') renderConjHome(app);
    else if (r.view === 'verb') renderVerb(app, r);
    else renderHome(app);
    window.scrollTo(0, 0);
  }

  /* ---------- Cartes de l'accueil (aussi intégrées à l'accueil de Harfi) ---------- */
  function lessonCards() {
    return h('div', { class: 'steps-grid g-grid' },
      h('button', { class: 'step-card g-conj-card', style: { '--c': '#12A38C' }, onclick: () => go('#/gram/conj') },
        h('span', { class: 'step-n' }, '🔁 Atelier'),
        h('span', { class: 'step-title' }, 'Conjugaison'),
        h('span', { class: 'g-card-ar ar', dir: 'rtl' }, 'كَتَبَ · يَكْتُبُ · اُكْتُبْ'),
        h('span', { class: 'step-foot' }, h('span', { class: 'mini-stars', html: ICON.star + ' ' + Store.stepStars('conj') }), h('span', null, G_VERBS.length + ' verbes'))),
      G_LESSONS.map(L => {
        const open = lessonUnlocked(L.n);
        const done = Store.getStars(LKEY(L.n), 'n1') > 0;
        return h('button', {
          class: 'step-card g-card' + (open ? '' : ' locked') + (done ? ' done' : ''),
          style: { '--c': COLORS[(L.n - 1) % COLORS.length] },
          onclick: () => open ? go('#/gram/L/' + L.n) : toast('Réussis le niveau 1 de la leçon ' + (L.n - 1) + ' pour ouvrir celle-ci 🔒'),
        },
          h('span', { class: 'step-n' }, 'Leçon ' + L.n, L.conj ? h('i', { class: 'g-tag' }, 'conjugaison') : null),
          h('span', { class: 'step-title' }, L.title),
          h('span', { class: 'g-card-ar ar', dir: 'rtl' }, L.ar),
          h('span', { class: 'step-foot' },
            open ? h('span', { class: 'mini-stars', html: ICON.star + ' ' + lessonStars(L.n) + '/9' }) : h('span', { class: 'ic lock', html: ICON.lock }),
            done ? h('span', { class: 'check' }, '✓') : null));
      }));
  }

  function homeSection() {
    const last = gstate().last || 1;
    return [
      h('h2', { class: 'section-title', id: 'grammaire' }, 'Grammaire et conjugaison'),
      h('p', { class: 'section-sub' }, '20 leçons courtes, écran par écran et avec le son, puis 3 niveaux d’exercices à étoiles. Et un atelier pour conjuguer les verbes à partir de leurs 3 lettres.'),
      h('div', { class: 'g-home-cta' },
        h('button', { class: 'btn btn-primary', onclick: () => go('#/gram/L/' + (lessonUnlocked(last) ? last : 1)) }, last > 1 ? 'Continuer la leçon ' + last : 'Commencer la grammaire', icon('arrowR')),
        h('button', { class: 'btn btn-light', onclick: () => go('#/gram/conj') }, '🔁 Atelier de conjugaison')),
      lessonCards(),
    ];
  }

  function renderHome(app) {
    const total = G_LESSONS.reduce((a, L) => a + lessonStars(L.n), 0) + Store.stepStars('conj');
    const done = G_LESSONS.filter(L => Store.getStars(LKEY(L.n), 'n1') > 0).length;
    put(app,
      h('header', { class: 'home-head' },
        h('div', { class: 'brand' },
          h('div', { class: 'logo g-logo' }, h('span', { class: 'ar' }, 'ن')),
          h('div', null, h('h1', null, 'Grammaire'), h('p', null, 'Construis tes phrases en arabe, leçon après leçon'))),
        h('div', { class: 'top-icons' },
          h('button', { class: 'icon-btn', 'aria-label': 'Accueil de Harfi', title: 'Accueil de Harfi', onclick: () => go('#/'), html: ICON.home }),
          h('button', { class: 'icon-btn', 'aria-label': 'Tester le son', title: 'Tester le son', onclick: soundHelp, html: ICON.sound }))),
      h('section', { class: 'hero card' },
        h('div', { class: 'hero-ring', style: { '--p': done / 20 } }, h('b', null, done), h('small', null, '/20')),
        h('div', { class: 'hero-txt' },
          h('h2', null, done === 0 ? 'On attaque la grammaire ?' : done === 20 ? 'Toute la grammaire, bravo ! 🎉' : 'Tu avances bien, continue !'),
          h('p', null, h('span', { class: 'star-pill', html: ICON.star + ' ' + total }), ' étoiles en grammaire et conjugaison'),
          h('button', { class: 'btn btn-primary', onclick: () => go('#/gram/L/' + (lessonUnlocked(gstate().last || 1) ? gstate().last || 1 : 1)) }, done ? 'Continuer' : 'Commencer la leçon 1', icon('arrowR')))),
      h('h2', { class: 'section-title' }, 'Les 20 leçons'),
      homeSection().slice(1),
      h('p', { class: 'foot muted' }, 'Harfi · grammaire et conjugaison'));
  }

  /* ---------- Écran d'une leçon ---------- */
  function topBar(badgeLabel, badgeN, title, arLine, small, helpers) {
    return h('header', { class: 'top' },
      h('div', { class: 'step-badge' }, h('small', null, badgeLabel), h('b', null, badgeN)),
      h('div', { class: 'top-title' },
        h('h1', null, title),
        arLine ? h('div', { class: 'ar top-letters g-top-ar', dir: 'rtl' }, arLine) : null,
        h('small', null, small)),
      h('div', { class: 'top-actions' },
        h('div', { class: 'top-icons' },
          h('button', { class: 'icon-btn', 'aria-label': 'Grammaire', title: 'Toutes les leçons', onclick: () => go('#/gram'), html: ICON.home }),
          h('button', { class: 'icon-btn sound-btn', 'aria-label': 'Activer le son', title: 'Tester le son', onclick: soundHelp, html: ICON.sound }),
          helpers || null),
        h('button', { class: 'nosound', onclick: soundHelp }, 'Pas de son ? Touche ici')));
  }

  function renderLesson(app, r) {
    const L = G_LESSONS[r.n - 1];
    const key = LKEY(L.n);
    const color = COLORS[(L.n - 1) % COLORS.length];
    app.style.setProperty('--gc', color);
    put(app,
      topBar('Leçon', L.n, L.title, L.ar, 'Leçon ' + L.n + ' sur 20' + (L.conj ? ' · conjugaison' : '')),
      h('nav', { class: 'tabs' },
        h('button', { class: 'tab' + (r.tab === 'cours' ? ' on' : ''), onclick: () => go('#/gram/L/' + L.n + '/cours') }, icon('book'), 'Cours'),
        h('button', { class: 'tab' + (r.tab === 'exos' ? ' on' : ''), onclick: () => go('#/gram/L/' + L.n + '/exos') }, icon('trophy'), 'Exercices',
          h('span', { class: 'tab-stars', html: ICON.star + ' ' + lessonStars(L.n) }), Store.getStars(key, 'n1') ? null : h('i', { class: 'dot' }))),
      h('main', { class: 'card panel', id: 'panel' }),
      h('nav', { class: 'bottom-nav' },
        h('button', { class: 'round', 'aria-label': 'Leçon précédente', title: 'Leçon précédente', disabled: L.n === 1, onclick: () => go('#/gram/L/' + (L.n - 1)), html: ICON.arrowL }),
        h('button', { class: 'round', 'aria-label': 'Accueil', title: 'Accueil de Harfi', onclick: () => go('#/'), html: ICON.home }),
        h('button', { class: 'round', 'aria-label': 'Toutes les leçons', title: 'Toutes les leçons', onclick: () => go('#/gram'), html: ICON.grid }),
        h('button', { class: 'round' + (lessonUnlocked(L.n + 1) ? '' : ' dim'), 'aria-label': 'Leçon suivante', title: 'Leçon suivante', disabled: L.n === 20, onclick: () => go('#/gram/L/' + (L.n + 1)), html: ICON.arrowR })));
    const panel = $('#panel');
    if (r.tab === 'exos') renderLevels(panel, { key, name: L.title, levels: L.levels, gen: lvl => genLesson(L.n, lvl), back: () => go('#/gram/L/' + L.n + '/exos'), nextLesson: L.n < 20 ? L.n + 1 : null });
    else renderCourse(panel, L);
  }

  function renderCourse(panel, L) {
    panel.className = 'card panel g-course';
    const total = L.screens.length;
    const i = Math.min(G.screen, total - 1);
    const sc = L.screens[i];
    if (i === total - 1) markSeen(L.n);
    panel.innerHTML = '';
    put(panel,
      h('div', { class: 'g-dots' }, L.screens.map((_, k) => h('button', { class: 'g-dot' + (k === i ? ' on' : k < i ? ' past' : ''), 'aria-label': 'Écran ' + (k + 1), onclick: () => { G.screen = k; renderCourse(panel, L); } }))),
      h('small', { class: 'quiz-tag g-screen-n' }, 'Écran ' + (i + 1) + ' sur ' + total),
      h('h2', { class: 'g-screen-t' }, sc.t),
      sc.p ? h('p', { class: 'g-p' }, richAr(sc.p)) : null,
      blocks(sc),
      h('div', { class: 'g-nav' },
        h('button', { class: 'btn btn-light', disabled: i === 0, onclick: () => { G.screen = i - 1; renderCourse(panel, L); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, icon('arrowL'), 'Précédent'),
        i < total - 1
          ? h('button', { class: 'btn btn-primary', onclick: () => { G.screen = i + 1; renderCourse(panel, L); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, 'Suivant', icon('arrowR'))
          : h('button', { class: 'btn btn-primary', onclick: () => go('#/gram/L/' + L.n + '/exos') }, 'Exercices', h('span', { class: 'ic', html: ICON.star })),
      ),
      h('p', { class: 'g-keys muted' }, '⌨️ Flèches ← → pour changer d’écran'));
  }

  // Met en forme les mots arabes dans un texte français
  function richAr(txt) {
    const frag = document.createDocumentFragment();
    txt.split(/([؀-ۿً-ْٰـ]+(?:[\s،][؀-ۿً-ْٰـ]+)*)/).forEach((part, k) => {
      if (!part) return;
      if (k % 2) frag.append(h('button', { class: 'ar g-inline', dir: 'rtl', onclick: () => Sound.say(part) }, part));
      else frag.append(part);
    });
    return frag;
  }

  function sayBtn(ar) { return h('span', { class: 'g-say', html: ICON.sound }); }

  function blocks(sc) {
    const out = [];
    if (sc.root) out.push(rootBlock(verbByR(sc.root)));
    if (sc.tiles) out.push(h('div', { class: 'g-tiles' + (sc.tiles.length > 4 ? ' many' : '') }, sc.tiles.map(([ar, fr], k) => {
      const em = emojiOf(ar);
      return h('button', { class: 'g-tile', style: { '--c': COLORS[k % COLORS.length] }, onclick: e => { pulse(e.currentTarget); Sound.say(ar); } },
        em ? h('span', { class: 'g-emoji' }, em) : null,
        h('span', { class: 'ar', dir: 'rtl' }, ar), h('small', null, fr));
    })));
    if (sc.pairs) out.push(h('div', { class: 'g-pairs' }, sc.pairs.map(([[a, af], [b, bf]], k) => h('div', { class: 'g-pair', style: { '--c': COLORS[(k + 2) % COLORS.length] } },
      h('button', { class: 'g-chip', onclick: e => { pulse(e.currentTarget); Sound.say(a); } }, h('span', { class: 'ar', dir: 'rtl' }, a), h('small', null, af)),
      h('span', { class: 'g-arrow', html: ICON.arrowR }),
      h('button', { class: 'g-chip on', onclick: e => { pulse(e.currentTarget); Sound.say(b); } }, emojiOf(b) ? h('span', { class: 'g-emoji sm' }, emojiOf(b)) : null, h('span', { class: 'ar', dir: 'rtl' }, b), h('small', null, bf))))));
    if (sc.rows) out.push(h('div', { class: 'g-rows' }, sc.rows.map(([ar, fr]) => h('button', { class: 'g-row', onclick: e => { pulse(e.currentTarget); Sound.say(ar, { rate: 0.7 }); } },
      h('span', { class: 'ar', dir: 'rtl' }, ar), h('small', null, fr), sayBtn()))));
    if (sc.conj) out.push(conjTable(verbByR(sc.conj.v), sc.conj.t, sc.conj.ps));
    if (sc.tip) out.push(h('div', { class: 'rule-banner g-tip' }, h('p', null, '💡 ', richAr(sc.tip))));
    return out;
  }

  function pulse(el) { el.classList.remove('g-pulse'); void el.offsetWidth; el.classList.add('g-pulse'); }

  function rootBlock(v) {
    return h('div', { class: 'g-root' },
      h('div', { class: 'g-root-letters', dir: 'rtl' }, [...v.r].map(c => h('button', { class: 'tile', style: { '--c': ROOT_C }, onclick: () => Sound.say(c) }, h('span', { class: 'ar' }, c)))),
      h('span', { class: 'g-arrow down', html: ICON.arrowR }),
      h('button', { class: 'g-root-verb', onclick: () => Sound.say(pastHu(v)) }, colorWord(segs(v, 'past', 'huwa')), h('small', null, frPast(v, 'huwa'))),
      h('p', { class: 'muted g-legend' }, h('i', { style: { background: ROOT_C } }), 'racine', h('i', { style: { background: ADD_C } }), 'ajouts'));
  }

  function conjTable(v, t, ps) {
    ps = ps || G_ORDER[t];
    return h('div', { class: 'g-conj' }, ps.map(k => {
      const p = G_PERS[k];
      const form = conj(v, t, k);
      const full = t === 'imp' ? form : p.ar + ' ' + form;
      return h('button', { class: 'g-crow', onclick: e => { pulse(e.currentTarget); Sound.say(full, { rate: 0.7 }); } },
        h('span', { class: 'g-cp' }, h('span', { class: 'ar' }, p.ar), h('small', null, p.lab)),
        colorWord(segs(v, t, k), 'g-cform'),
        h('small', { class: 'g-cfr' }, frOf(v, t, k)),
        sayBtn());
    }));
  }

  /* ---------- Atelier de conjugaison ---------- */
  const CONJ_LEVELS = ['Le passé', 'Le présent', 'L’impératif', 'Trouve la racine'];

  function renderConjHome(app) {
    app.style.setProperty('--gc', ROOT_C);
    put(app,
      topBar('Verbes', G_VERBS.length, 'Conjugaison', 'فَعَلَ · يَفْعَلُ · اِفْعَلْ', 'Passé, présent, impératif'),
      h('nav', { class: 'tabs' },
        h('button', { class: 'tab' + (G.conjTab !== 'exos' ? ' on' : ''), onclick: () => { G.conjTab = 'verbs'; G.quiz = null; render(); } }, icon('grid'), 'Les verbes'),
        h('button', { class: 'tab' + (G.conjTab === 'exos' ? ' on' : ''), onclick: () => { G.conjTab = 'exos'; render(); } }, icon('trophy'), 'Exercices', h('span', { class: 'tab-stars', html: ICON.star + ' ' + Store.stepStars('conj') }))),
      h('main', { class: 'card panel', id: 'panel' }),
      h('nav', { class: 'bottom-nav' },
        h('button', { class: 'round', 'aria-label': 'Accueil', title: 'Accueil de Harfi', onclick: () => go('#/'), html: ICON.home }),
        h('button', { class: 'round', 'aria-label': 'Toutes les leçons', title: 'Toutes les leçons', onclick: () => go('#/gram'), html: ICON.grid })));
    const panel = $('#panel');
    if (G.conjTab === 'exos') return renderLevels(panel, { key: 'conj', name: 'Conjugaison', levels: CONJ_LEVELS, gen: genConj, back: () => { G.conjTab = 'exos'; render(); } });
    panel.className = 'card panel g-course';
    put(panel,
      h('h2', { class: 'g-screen-t' }, 'Choisis un verbe'),
      h('p', { class: 'g-p' }, 'Chaque verbe part de 3 lettres, sa racine. Touche un verbe pour le voir au passé, au présent et à l’impératif, avec le son.'),
      h('div', { class: 'g-verbs' }, G_VERBS.map((v, k) => h('button', { class: 'g-verb', style: { '--c': COLORS[k % COLORS.length] }, onclick: () => go('#/gram/conj/' + encodeURIComponent(v.r) + '/past') },
        h('span', { class: 'g-vroot ar', dir: 'rtl' }, [...v.r].join(' ')),
        h('span', { class: 'ar g-vpast', dir: 'rtl' }, pastHu(v)),
        h('small', null, v.fr)))),
      h('div', { class: 'rule-banner g-tip' }, h('p', null, '💡 Au présent, la voyelle du milieu change d’un verbe à l’autre (يَكْتُبُ, يَفْتَحُ, يَرْجِعُ) : retiens-la avec le verbe.')));
  }

  function renderVerb(app, r) {
    const v = verbByR(r.r) || G_VERBS[0];
    const idx = G_VERBS.indexOf(v);
    const TABS = [['past', 'Passé'], ['pres', 'Présent'], ['imp', 'Impératif']];
    const t = TABS.some(x => x[0] === r.tab) ? r.tab : 'past';
    app.style.setProperty('--gc', ROOT_C);
    put(app,
      topBar('Verbe', idx + 1, cap(v.fr), pastHu(v) + ' · ' + conj(v, 'pres', 'huwa'), 'Racine ' + [...v.r].join(' ')),
      h('nav', { class: 'tabs g-tabs3' }, TABS.map(([id, lab]) => h('button', { class: 'tab' + (t === id ? ' on' : ''), onclick: () => go('#/gram/conj/' + encodeURIComponent(v.r) + '/' + id) }, lab))),
      h('main', { class: 'card panel g-course', id: 'panel' }),
      h('nav', { class: 'bottom-nav' },
        h('button', { class: 'round', 'aria-label': 'Verbe précédent', title: 'Verbe précédent', disabled: idx === 0, onclick: () => go('#/gram/conj/' + encodeURIComponent(G_VERBS[idx - 1].r) + '/' + t), html: ICON.arrowL }),
        h('button', { class: 'round', 'aria-label': 'Tous les verbes', title: 'Tous les verbes', onclick: () => { G.conjTab = 'verbs'; go('#/gram/conj'); }, html: ICON.grid }),
        h('button', { class: 'round', 'aria-label': 'Exercices', title: 'Exercices de conjugaison', onclick: () => { G.conjTab = 'exos'; go('#/gram/conj'); }, html: ICON.trophy }),
        h('button', { class: 'round', 'aria-label': 'Verbe suivant', title: 'Verbe suivant', disabled: idx === G_VERBS.length - 1, onclick: () => go('#/gram/conj/' + encodeURIComponent(G_VERBS[idx + 1].r) + '/' + t), html: ICON.arrowR })));
    const panel = $('#panel');
    const intro = {
      past: 'Au passé, la racine est au début et la terminaison change selon la personne.',
      pres: 'Au présent, on ajoute un préfixe devant la racine (يَـ, تَـ, أَـ, نَـ) et parfois une terminaison.',
      imp: 'L’impératif sert à donner un ordre. On part du présent, on enlève le préfixe et on ajoute اُ ou اِ au début pour pouvoir le prononcer.',
    }[t];
    put(panel,
      rootBlock(v),
      h('p', { class: 'g-p' }, richAr(intro)),
      h('button', { class: 'btn btn-dark g-playall', onclick: e => playAll(v, t, e.currentTarget) }, icon('play'), 'Écouter tout'),
      conjTable(v, t),
      t === 'imp' ? h('div', { class: 'rule-banner g-tip' }, h('p', null, '💡 Le اُ est choisi quand la voyelle du présent est un « ou » (يَكْتُبُ → اُكْتُبْ). Sinon c’est اِ (يَفْتَحُ → اِفْتَحْ).')) : null,
      h('div', { class: 'g-nav' },
        h('button', { class: 'btn btn-light', onclick: () => { G.conjTab = 'verbs'; go('#/gram/conj'); } }, icon('grid'), 'Tous les verbes'),
        h('button', { class: 'btn btn-primary', onclick: () => { G.conjTab = 'exos'; go('#/gram/conj'); } }, 'Exercices', h('span', { class: 'ic', html: ICON.star }))));
  }

  async function playAll(v, t, btn) {
    if (btn.dataset.playing) { btn.dataset.playing = ''; Sound.stop(); return; }
    btn.dataset.playing = '1';
    const rows = $$('.g-crow');
    for (let k = 0; k < G_ORDER[t].length; k++) {
      if (!btn.dataset.playing || !document.body.contains(btn)) break;
      const key = G_ORDER[t][k];
      rows.forEach(r => r.classList.remove('g-hl')); if (rows[k]) rows[k].classList.add('g-hl');
      await Sound.say((t === 'imp' ? '' : G_PERS[key].ar + ' ') + conj(v, t, key), { rate: 0.7 });
      await sleep(250);
    }
    rows.forEach(r => r.classList.remove('g-hl'));
    btn.dataset.playing = '';
  }

  /* ---------- Exercices : les niveaux ---------- */
  function renderLevels(panel, cfg) {
    panel.innerHTML = '';
    panel.className = 'card panel exos';
    if (G.quiz && G.quiz.done) G.quiz = null;
    if (G.quiz && G.quiz.cfg.key === cfg.key) return renderQuiz(panel);
    document.body.classList.remove('quiz-on');
    const max = cfg.levels.length * 3;
    put(panel,
      h('div', { class: 'exos-head' }, h('h2', null, 'Exercices'), h('span', { class: 'star-pill', html: ICON.star + ' ' + Store.stepStars(cfg.key) + ' / ' + max })),
      h('p', { class: 'muted' }, Store.getStars(cfg.key, 'n1') ? 'Gagne 3 étoiles à chaque niveau. Chaque niveau réussi ouvre le suivant.' : 'Réussis le niveau 1 pour ouvrir le niveau 2' + (cfg.nextLesson ? ' et la leçon ' + cfg.nextLesson : '') + '.'),
      h('div', { class: 'levels g-levels' }, cfg.levels.map((name, k) => {
        const id = 'n' + (k + 1);
        const s = Store.getStars(cfg.key, id);
        const open = levelOpen(cfg.key, k);
        return h('button', {
          class: 'level' + (open ? '' : ' locked') + (s ? ' done' : ''),
          style: { '--c': COLORS[(k * 3 + 1) % COLORS.length] },
          onclick: () => open ? startQuiz(cfg, k + 1) : toast('Réussis d’abord le niveau ' + k + ' 🎯'),
        }, h('span', { class: 'lv-ic' }, open ? String(k + 1) : h('span', { class: 'ic', html: ICON.lock })),
          h('span', { class: 'lv-txt' }, h('b', null, 'Niveau ' + (k + 1) + ' · ' + name), starRow(s)));
      })),
      h('p', { class: 'g-keys muted' }, '⌨️ Sur ordinateur : touches 1, 2, 3 pour répondre, Espace pour réécouter.'));
  }

  function startQuiz(cfg, level) {
    Sound.unlock();
    const qs = []; const seen = new Set();
    for (let i = 0; i < 8; i++) {
      let q, guard = 0;
      do { q = cfg.gen(level); } while (seen.has(q.id) && guard++ < 25);
      seen.add(q.id); qs.push(q);
    }
    G.quiz = { cfg, level, qs, i: 0, errors: 0, good: 0, streak: 0, best: 0, answered: false, built: [] };
    renderLevels($('#panel'), cfg);
  }

  function renderQuiz(panel) {
    const Q = G.quiz;
    document.body.classList.add('quiz-on');
    panel.innerHTML = '';
    if (Q.i >= Q.qs.length) return renderBravo(panel);
    const q = Q.qs[Q.i];
    Q.answered = false; Q.built = [];
    const head = h('div', { class: 'quiz-head' },
      h('button', { class: 'round small', 'aria-label': 'Quitter', title: 'Quitter (Échap)', onclick: quitQuiz, html: ICON.close }),
      h('div', { class: 'progress' }, h('i', { style: { width: (Q.i / Q.qs.length * 100) + '%' } })),
      h('span', { class: 'streak' + (Q.streak >= 2 ? ' hot' : '') }, '🔥 ', Q.streak));
    const body = h('div', { class: 'quiz-body' },
      h('small', { class: 'quiz-tag' }, 'Niveau ' + Q.level + ' · ' + q.tag),
      h('h2', null, q.prompt));
    if (q.show) {
      body.append(h('button', { class: 'g-show ar' + (q.show.length > 14 ? ' long' : ''), dir: 'rtl', onclick: () => q.say && Sound.say(q.say, { rate: 0.7 }) },
        q.emoji ? h('span', { class: 'g-emoji' }, q.emoji) : null, q.show, q.say ? h('span', { class: 'g-say', html: ICON.sound }) : null));
    } else if (q.say) {
      body.append(h('button', { class: 'listen', onclick: () => playQ(q) }, h('span', { class: 'ic', html: ICON.sound }), h('small', null, 'Appuie pour écouter')));
    }
    if (q.showFr) body.append(h('p', { class: 'g-showfr' }, q.emoji && !q.show ? h('span', { class: 'g-emoji sm' }, q.emoji) : null, q.showFr));

    if (q.kind === 'build') {
      body.append(h('div', { class: 'g-build', dir: 'rtl', id: 'slots' }),
        h('div', { class: 'build-pieces g-pieces', dir: 'rtl' }, q.pieces.map((p, k) => h('button', {
          class: 'piece g-piece', style: { '--c': COLORS[k % COLORS.length] }, 'data-k': k,
          onclick: e => pickPiece(q, k, e.currentTarget),
        }, h('span', { class: 'ar' }, p)))),
        h('p', { class: 'g-hint muted' }, 'Touche les mots dans l’ordre. L’arabe se lit de droite à gauche.'));
      setTimeout(() => drawBuild(q));
    } else {
      const arOpts = q.options.every(o => o.ar);
      const long = q.options.some(o => (o.label || '').length > (arOpts ? 9 : 14));
      body.append(h('div', { class: 'options g-opts' + (q.options.length === 2 ? ' two' : '') + (long || !arOpts ? ' latin-list' : '') + (arOpts ? ' ar-list' : '') },
        q.options.map((o, k) => h('button', { class: 'opt' + (o.ar ? '' : ' latin'), 'data-key': o.key, onclick: e => answer(q, o, e.currentTarget) },
          h('small', null, k + 1), h('span', { class: o.ar ? 'ar' : '', dir: o.ar ? 'rtl' : null }, o.label)))));
    }
    body.append(h('div', { class: 'g-feedback', id: 'gfb' }));
    put(panel, head, body);
    if (!q.show && q.say) setTimeout(() => { if (G.quiz === Q && Sound.unlocked) playQ(q); }, 350);
  }

  function quitQuiz() { G.quiz = null; document.body.classList.remove('quiz-on'); render(); }
  function playQ(q) {
    const b = $('.listen'); if (b) { b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }
    return Sound.say(q.say, { rate: 0.7 });
  }

  function pickPiece(q, k, el) {
    const Q = G.quiz;
    if (Q.answered || el.disabled) return;
    el.disabled = true; Q.built.push(k); Sound.fx('pop'); drawBuild(q);
    if (Q.built.length === q.target.length) {
      const got = Q.built.map(i => q.pieces[i]).join(' ');
      const ok = got === q.target.join(' ');
      $('#slots').classList.add(ok ? 'good' : 'bad');
      scoreAnswer(ok, q, q.target.join(' '));
    }
  }
  function drawBuild(q) {
    const Q = G.quiz, slots = $('#slots'); if (!slots) return;
    slots.innerHTML = '';
    q.target.forEach((_, i) => {
      const k = Q.built[i];
      slots.append(h('button', {
        class: 'g-slot' + (k != null ? ' full' : ''), style: k != null ? { '--c': COLORS[k % COLORS.length] } : null,
        onclick: () => { if (Q.answered || k == null) return; Q.built.splice(i, 1); const el = $(`.g-piece[data-k="${k}"]`); if (el) el.disabled = false; drawBuild(q); },
      }, k != null ? h('span', { class: 'ar' }, q.pieces[k]) : h('small', null, i + 1)));
    });
  }

  function answer(q, o, el) {
    const Q = G.quiz;
    if (Q.answered) return;
    const ok = o.key === q.answer;
    el.classList.add(ok ? 'good' : 'bad');
    if (!ok) $$('.g-opts .opt').forEach(b => { if (b.dataset.key === q.answer) b.classList.add('good', 'reveal'); });
    const right = q.options.find(x => x.key === q.answer);
    scoreAnswer(ok, q, right && right.ar ? right.label : null);
  }

  function scoreAnswer(ok, q, arAnswer) {
    const Q = G.quiz;
    Q.answered = true;
    if (ok) { Q.good++; Q.streak++; Q.best = Math.max(Q.best, Q.streak); Sound.fx('good'); }
    else { Q.errors++; Q.streak = 0; Sound.fx('bad'); }
    const s = $('.streak'); if (s) { s.lastChild.textContent = Q.streak; s.classList.toggle('hot', Q.streak >= 2); }
    const bar = $('.progress i'); if (bar) bar.style.width = ((Q.i + 1) / Q.qs.length * 100) + '%';
    const fb = $('#gfb');
    if (fb) {
      fb.className = 'g-feedback ' + (ok ? 'good' : 'bad');
      put(fb, h('b', null, ok ? pick(['Bravo !', 'Excellent !', 'C’est ça !', 'Parfait !']) : 'Pas tout à fait…'),
        !ok && arAnswer ? h('span', null, ' La réponse : ', h('span', { class: 'ar' }, arAnswer)) : null,
        q.explain ? h('small', null, q.explain) : null,
        h('button', { class: 'btn btn-dark small g-next', onclick: next }, 'Continuer', icon('arrowR')));
    }
    let moved = false;
    function next() { if (moved || G.quiz !== Q) return; moved = true; Q.i++; renderQuiz($('#panel')); }
    Q.next = next;
    const sayIt = q.sayAfter || (!ok && q.say) ? (q.sayAfter || q.say) : null;
    if (ok) {
      if (sayIt) setTimeout(() => Sound.say(sayIt, { rate: 0.75 }).then(() => setTimeout(next, 500)), 350);
      else setTimeout(next, 1100);
    } else if (sayIt) setTimeout(() => Sound.say(sayIt, { rate: 0.75 }), 450);
    // en cas d'erreur, on laisse le temps de lire la correction : bouton Continuer
  }

  function renderBravo(panel) {
    const Q = G.quiz;
    const cfg = Q.cfg;
    const stars = Q.errors === 0 ? 3 : Q.errors <= 2 ? 2 : 1;
    const id = 'n' + Q.level;
    const first = !Store.getStars(cfg.key, id);
    Store.setStars(cfg.key, id, stars);
    Sound.fx('win'); confetti();
    const unlockLesson = first && Q.level === 1 && cfg.nextLesson;
    const nextLevel = Q.level < cfg.levels.length ? Q.level + 1 : null;
    put(panel, h('div', { class: 'bravo' },
      h('div', { class: 'bravo-stars' }, [1, 2, 3].map(i => h('span', { class: 'ic big' + (i <= stars ? ' on' : ''), style: { animationDelay: (i * 0.18) + 's' }, html: ICON.star }))),
      h('h2', null, stars === 3 ? 'Parfait, bravo !' : stars === 2 ? 'Très bien !' : 'Bravo, continue !'),
      h('p', null, `${Q.good} bonnes réponses sur ${Q.qs.length} · meilleure série 🔥 ${Q.best}`),
      first && nextLevel ? h('p', { class: 'unlock' }, '🔓 Le niveau ' + nextLevel + ' est ouvert' + (unlockLesson ? ', et la leçon ' + cfg.nextLesson + ' aussi !' : ' !')) : null,
      h('div', { class: 'bravo-actions' },
        h('button', { class: 'btn btn-light', onclick: () => startQuiz(cfg, Q.level) }, 'Recommencer'),
        nextLevel ? h('button', { class: 'btn btn-dark', onclick: () => startQuiz(cfg, nextLevel) }, 'Niveau ' + nextLevel, icon('arrowR')) : h('button', { class: 'btn btn-dark', onclick: () => { G.quiz = null; cfg.back(); } }, 'Voir les niveaux'),
        cfg.nextLesson && lessonUnlocked(cfg.nextLesson) ? h('button', { class: 'btn btn-primary', onclick: () => go('#/gram/L/' + cfg.nextLesson) }, 'Leçon ' + cfg.nextLesson, icon('arrowR')) : null)));
    G.quiz = Object.assign({}, Q, { i: Q.qs.length + 1, done: true });
    const ts = $('.tab-stars'); if (ts) ts.innerHTML = ICON.star + ' ' + Store.stepStars(cfg.key);
  }

  /* ---------- Générateurs de questions ---------- */
  const opt = (label, ar = true) => ({ key: label, label, ar });
  // Trois options différentes : la bonne + des leurres
  function choices(right, wrongs, n = 3) {
    const out = [right]; const seen = new Set([right]);
    for (const w of shuffle(wrongs)) { if (out.length >= n) break; if (w && !seen.has(w)) { seen.add(w); out.push(w); } }
    return shuffle(out);
  }
  const Q = (o) => Object.assign({ id: (o.show || '') + '|' + (o.say || '') + '|' + (o.showFr || '') + '|' + o.answer }, o);
  function mc(tag, prompt, right, wrongs, extra = {}, ar = true) {
    return Q(Object.assign({ tag, prompt, answer: right, options: choices(right, wrongs, extra.n || 3).map(x => opt(x, ar)) }, extra));
  }
  function build(tag, prompt, target, distract, extra = {}) {
    return Q(Object.assign({ kind: 'build', tag, prompt, target, pieces: shuffle(target.concat(distract.filter(d => !target.includes(d)))), answer: target.join(' ') }, extra));
  }

  const humanPair = () => { const p = pick(G_PEOPLE); return { p, m: p.b, f: fem(p.b) }; };
  const nounsTa = G_NOUNS.filter(n => n.ta);
  const verbs = () => G_VERBS.filter(v => !v.refl);

  const PRON5 = ['ana', 'anta', 'anti', 'huwa', 'hiya'];

  function genLesson(n, lvl) {
    switch (n) {
      case 1: {
        const kinds = [['nom', 'Un nom'], ['verbe', 'Un verbe'], ['part', 'Une particule']];
        const rand = () => {
          const t = pick(['nom', 'verbe', 'part']);
          if (t === 'nom') { const x = pick(G_NOUNS); return { t, ar: indef(x), fr: frArt(x, false), e: x.e }; }
          if (t === 'verbe') { const v = pick(verbs()); return { t, ar: pastHu(v), fr: frPast(v, 'huwa') }; }
          const p = pick(G_PARTICLES); return { t, ar: p[0], fr: p[1] };
        };
        if (lvl < 3) {
          const w = rand();
          return Q({ tag: 'Les 3 sortes de mots', prompt: 'Ce mot est…', show: w.ar, say: w.ar, showFr: lvl === 1 ? '« ' + w.fr + ' »' : null, emoji: lvl === 1 ? w.e : null, answer: w.t,
            options: kinds.map(([k, l]) => opt(l === 'Un nom' ? k : k, false)).map((o, i) => Object.assign(o, { label: kinds[i][1] })) });
        }
        const want = pick(kinds);
        let right; do { right = rand(); } while (right.t !== want[0]);
        const wr = []; let g = 0; while (wr.length < 2 && g++ < 50) { const w = rand(); if (w.t !== want[0] && !wr.includes(w.ar)) wr.push(w.ar); }
        return mc('Les 3 sortes de mots', 'Lequel est ' + want[1].toLowerCase() + ' ?', right.ar, wr);
      }
      case 2: {
        const x = pick(G_NOUNS);
        if (lvl === 1) {
          const d = Math.random() < 0.5;
          const ar = d ? defN(x) : indef(x);
          return Q({ tag: 'Al- et le tanwin', prompt: 'Que veut dire ce mot ?', show: ar, say: ar, emoji: x.e, answer: frArt(x, d), options: shuffle([frArt(x, true), frArt(x, false)]).map(l => opt(l, false)) });
        }
        if (lvl === 2) {
          const d = Math.random() < 0.5; const y = pick(G_NOUNS.filter(z => z !== x));
          const right = d ? defN(x) : indef(x);
          return mc('Al- et le tanwin', 'Écoute et trouve le mot', right, [d ? indef(x) : defN(x), d ? defN(y) : indef(y)], { say: right, showFr: null });
        }
        return mc('Al- et le tanwin', 'Comment dit-on « ' + frArt(x, true) + ' » ?', defN(x), [withAl(x.b) + 'ٌ', 'الْ' + x.b + D === defN(x) ? x.b + D : 'الْ' + x.b + D, indef(x)],
          { show: indef(x), say: indef(x), emoji: x.e, sayAfter: defN(x), explain: 'Avec الْ, le tanwin disparaît' + (SUN_L.has(x.b[0]) ? ' et la lettre solaire prend une chadda.' : '.') });
      }
      case 3: {
        if (lvl === 1) {
          const usePeople = Math.random() < 0.4;
          let ar, g, e;
          if (usePeople) { const hp = humanPair(); g = Math.random() < 0.5 ? 'm' : 'f'; ar = (g === 'm' ? hp.m : hp.f) + 'ٌ'; e = hp.p.e; }
          else { const x = pick(G_NOUNS); ar = indef(x); g = x.g; e = x.e; }
          return Q({ tag: 'Masculin et féminin', prompt: 'Ce mot est…', show: ar, say: ar, emoji: e, answer: g, options: [opt('m', false), opt('f', false)].map(o => Object.assign(o, { label: o.key === 'm' ? '♂ Masculin' : '♀ Féminin' })),
            explain: g === 'f' ? 'Il se termine par ة.' : 'Pas de ة à la fin.' });
        }
        const hp = humanPair(); const other = pick(G_PEOPLE.filter(p => p !== hp.p));
        if (lvl === 2) return mc('Masculin et féminin', 'Quel est le féminin de ce mot ?', hp.f + 'ٌ', [hp.m + 'ٌ', fem(other.b) + 'ٌ', hp.m + D + 'ونَ'], { show: hp.m + 'ٌ', say: hp.m + 'ٌ', emoji: hp.p.e, showFr: 'un ' + hp.p.m, sayAfter: hp.f + 'ٌ' });
        const f = Math.random() < 0.5;
        const right = (f ? hp.f : hp.m) + 'ٌ';
        return mc('Masculin et féminin', 'Écoute : c’est quel mot ?', f ? 'une ' + hp.p.f : 'un ' + hp.p.m, [f ? 'un ' + hp.p.m : 'une ' + hp.p.f, (f ? 'une ' + other.f : 'un ' + other.m)], { say: right }, false);
      }
      case 4: {
        const x = pick(G_NOUNS.concat(G_PEOPLE.map(p => ({ b: p.b, g: 'm', fr: p.m, fg: 'm', e: p.e })), G_PEOPLE.map(p => ({ b: fem(p.b), g: 'f', fr: p.f, fg: 'f', e: p.e }))));
        const near = { m: 'هَذَا', f: 'هَذِهِ' }, far = { m: 'ذَلِكَ', f: 'تِلْكَ' };
        if (lvl === 1) return Q({ tag: 'Les démonstratifs', prompt: 'Complète : « … ' + indef(x) + ' »', show: '… ' + indef(x), emoji: x.e, showFr: 'C’est ' + frArt(x, false) + '.', answer: near[x.g], options: [opt('هَذَا'), opt('هَذِهِ')], sayAfter: near[x.g] + ' ' + indef(x) });
        if (lvl === 2) {
          const isFar = Math.random() < 0.5; const right = (isFar ? far : near)[x.g];
          return mc('Les démonstratifs', isFar ? 'La chose est loin. Lequel choisir ?' : 'La chose est proche. Lequel choisir ?', right, ['هَذَا', 'هَذِهِ', 'ذَلِكَ', 'تِلْكَ'].filter(w => w !== right), { showFr: (isFar ? 'Cela, c’est ' : 'C’est ') + frArt(x, false) + '.', emoji: x.e, n: 4, sayAfter: right + ' ' + indef(x) });
        }
        const d = near[x.g], wrong = near[x.g === 'm' ? 'f' : 'm'];
        return build('Les démonstratifs', 'Écris la phrase en arabe', [d, indef(x)], [wrong, defN(x)], { showFr: 'C’est ' + frArt(x, false) + '.', emoji: x.e, say: d + ' ' + indef(x), sayAfter: d + ' ' + indef(x) });
      }
      case 5: {
        const k = pick(PRON5); const p = G_PERS[k];
        const others = PRON5.filter(z => z !== k);
        if (lvl === 1) return mc('Les pronoms', 'Comment dit-on « ' + p.lab + ' » ?', p.ar, others.map(z => G_PERS[z].ar), { sayAfter: p.ar });
        if (lvl === 2) return mc('Les pronoms', 'Que veut dire ce mot ?', p.lab, others.map(z => G_PERS[z].lab), { show: p.ar, say: p.ar }, false);
        return mc('Les pronoms', 'Écoute et trouve le pronom', p.ar, others.map(z => G_PERS[z].ar), { say: p.ar });
      }
      case 6: {
        const mk = () => {
          if (Math.random() < 0.5) {
            const k = pick(PRON5); const p = G_PERS[k]; const hp = pick(G_PEOPLE.filter(z => !['صَدِيق', 'لَاعِب'].includes(z.b)));
            const fm = p.f || (k === 'ana' && Math.random() < 0.4);
            const ar = p.ar + ' ' + (fm ? fem(hp.b) : hp.b) + 'ٌ';
            const verb = { ana: 'je suis', anta: 'tu es', anti: 'tu es', huwa: 'il est', hiya: 'elle est' }[k];
            return { ar, fr: cap(verb + ' ' + (fm ? hp.f : hp.m) + '.'), words: [p.ar, (fm ? fem(hp.b) : hp.b) + 'ٌ'], bad: [(fm ? hp.b : fem(hp.b)) + 'ٌ'], wrongAr: p.ar + ' ' + (fm ? hp.b : fem(hp.b)) + 'ٌ', e: hp.e };
          }
          const x = pick(G_NOUNS); const a = pick(G_ADJ);
          const adjAr = (x.g === 'f' ? fem(a.b) : a.b) + 'ٌ';
          return { ar: defN(x) + ' ' + adjAr, fr: cap(frArt(x, true)) + ' est ' + (x.fg === 'f' ? a.f : a.m) + '.', words: [defN(x), adjAr], bad: [(x.g === 'f' ? a.b : fem(a.b)) + 'ٌ', withAl(x.g === 'f' ? a.b : fem(a.b)) + D], wrongAr: defN(x) + ' ' + (x.g === 'f' ? a.b : fem(a.b)) + 'ٌ', e: x.e };
        };
        const s = mk();
        if (lvl === 1) { const o1 = mk(), o2 = mk(); return mc('La phrase nominale', 'Que veut dire cette phrase ?', s.fr, [o1.fr, o2.fr], { show: s.ar, say: s.ar, emoji: s.e }, false); }
        if (lvl === 2) { const o = mk(); return mc('La phrase nominale', 'Trouve la bonne phrase', s.ar, [s.wrongAr, o.ar], { showFr: s.fr, emoji: s.e, sayAfter: s.ar, explain: 'L’information prend le genre du sujet.' }); }
        return build('La phrase nominale', 'Écris la phrase en arabe', s.words, s.bad, { showFr: s.fr, emoji: s.e, sayAfter: s.ar });
      }
      case 7: {
        const x = pick(G_NOUNS.filter(z => !(z.fg === 'm' && vowel(z.fr)))); const a = pick(G_ADJ);
        const af = x.g === 'f' ? fem(a.b) : a.b, aw = x.g === 'f' ? a.b : fem(a.b);
        const frA = x.fg === 'f' ? a.f : a.m;
        const frG = (d) => (d ? (x.fg === 'm' ? 'le ' : vowel(x.fr) && !a.pre ? 'l’' : 'la ') : (x.fg === 'm' ? 'un ' : 'une ')) + (a.pre ? frA + ' ' + x.fr : x.fr + ' ' + frA);
        if (lvl === 1) {
          const right = af + 'ٌ';
          return Q({ tag: 'L’adjectif', prompt: 'Complète : « ' + indef(x) + ' … »', show: indef(x) + ' …', emoji: x.e, showFr: frG(false), answer: right, options: shuffle([opt(af + 'ٌ'), opt(aw + 'ٌ')]), sayAfter: indef(x) + ' ' + right, explain: x.g === 'f' ? 'Le nom finit par ة : l’adjectif aussi.' : 'Le nom est masculin : pas de ة.' });
        }
        if (lvl === 2) {
          const d = Math.random() < 0.6;
          const right = d ? defN(x) + ' ' + withAl(af) + D : indef(x) + ' ' + af + 'ٌ';
          return mc('L’adjectif', 'Comment dit-on « ' + frG(d) + ' » ?', right, [defN(x) + ' ' + af + 'ٌ', d ? indef(x) + ' ' + af + 'ٌ' : defN(x) + ' ' + withAl(af) + D, (d ? defN(x) + ' ' + withAl(aw) + D : indef(x) + ' ' + aw + 'ٌ')], { emoji: x.e, sayAfter: right, explain: d ? 'Avec « le », الْ va sur le nom et sur l’adjectif.' : 'Avec « un », les deux ont le tanwin.' });
        }
        const d = Math.random() < 0.5;
        const tgt = d ? [defN(x), withAl(af) + D] : [indef(x), af + 'ٌ'];
        return build('L’adjectif', 'Écris le groupe en arabe', tgt, d ? [withAl(aw) + D, af + 'ٌ'] : [aw + 'ٌ', withAl(af) + D], { showFr: frG(d), emoji: x.e, sayAfter: tgt.join(' ') });
      }
      case 8: {
        const pr = pick(G_PREPS.filter(p => !p.people));
        const x = nounByB(pick(pr.with));
        const pAr = pr.ar === 'مِنْ' ? 'مِنَ' : pr.ar;
        const frP = (p, n) => p.fr === 'de' ? (vowel(n.fr) ? 'de l’' + n.fr : n.fg === 'm' ? 'du ' + n.fr : 'de la ' + n.fr) : p.fr + ' ' + frArt(n, true);
        if (lvl === 1) {
          const all = G_PREPS.map(p => p.ar);
          return mc('Les prépositions', 'Comment dit-on « ' + pr.fr + ' » ?', pr.ar, all.filter(a => a !== pr.ar), { sayAfter: pr.ar });
        }
        if (lvl === 2) {
          const right = withAl(x.b) + K;
          return Q({ tag: 'Les prépositions', prompt: 'Complète : « ' + pAr + ' … »', show: pAr + ' …', showFr: frP(pr, x), emoji: x.e, answer: right, options: shuffle([opt(right), opt(withAl(x.b) + D), opt(withAl(x.b) + F)]), sayAfter: pAr + ' ' + right, explain: 'Après une préposition, le nom prend une kasra.' });
        }
        const right = pAr + ' ' + defG(x);
        const others = G_PREPS.filter(p => p !== pr && !p.people).map(p => (p.ar === 'مِنْ' ? 'مِنَ' : p.ar) + ' ' + defG(x));
        return mc('Les prépositions', 'Comment dit-on « ' + frP(pr, x) + ' » ?', right, others.concat([pAr + ' ' + defN(x)]), { emoji: x.e, sayAfter: right });
      }
      case 9: {
        const sx = pick(G_SUFFIX.slice(0, 6));
        const ind = 'عِنْدَ'.slice(0, -1);
        const form = sx.k === 'ana' ? 'عِنْدِي' : 'عِنْدَ' + sx.ar;
        const forms = G_SUFFIX.slice(0, 6).map(s => s.k === 'ana' ? 'عِنْدِي' : 'عِنْدَ' + s.ar);
        void ind;
        if (lvl === 1) return mc('عِنْدَ : avoir', 'Que veut dire ce mot ?', sx.avoir, G_SUFFIX.slice(0, 6).filter(s => s !== sx).map(s => s.avoir), { show: form, say: form }, false);
        if (lvl === 2) return mc('عِنْدَ : avoir', 'Comment dit-on « ' + sx.avoir + ' » ?', form, forms.filter(f => f !== form), { sayAfter: form });
        const x = pick(G_NOUNS);
        const wrong = forms.filter(f => f !== form);
        return build('عِنْدَ : avoir', 'Écris la phrase en arabe', [form, indef(x)], [pick(wrong), defN(x)], { showFr: cap(sx.avoir.replace(/ \((garçon|fille)\)/, '')) + ' ' + frArt(x, false) + (/(garçon|fille)/.test(sx.avoir) ? ' (' + sx.avoir.match(/garçon|fille/)[0] + ')' : '') + '.', emoji: x.e, sayAfter: form + ' ' + indef(x) });
      }
      case 10: {
        if (lvl === 1) { const [ar, fr] = pick(G_QWORDS); return mc('Les questions', 'Que veut dire ce mot ?', fr, G_QWORDS.filter(w => w[0] !== ar).map(w => w[1]), { show: ar, say: ar }, false); }
        const qa = pick(G_QA);
        if (lvl === 2) {
          const blank = qa[1].replace(/^\S+/, '…');
          return mc('Les questions', 'Quel mot manque ?', qa[0], G_QWORDS.map(w => w[0]).filter(w => w !== qa[0]), { show: blank, showFr: qa[2], sayAfter: qa[1], explain: 'Réponse attendue : ' + qa[4] });
        }
        const others = G_QA.filter(x => x[0] !== qa[0]).map(x => x[3]);
        return mc('Les questions', 'Quelle est la bonne réponse ?', qa[3], others, { show: qa[1], say: qa[1], showFr: qa[2], sayAfter: qa[3] });
      }
      case 11: {
        const pool = lvl === 3 ? nounsTa : G_NOUNS.filter(z => !z.ta);
        const x = pick(pool);
        const sx = pick(G_SUFFIX);
        const stem = x.ta ? openTa(x.b) : x.b;
        const form = n => { const s = G_SUFFIX.find(z => z.k === n.k); return s.k === 'ana' ? stem + K + 'ي' : stem + s.mark + s.ar; };
        const frPoss = s => (x.fg === 'f' ? (vowel(x.fr) && s.possF.length === 2 ? s.poss : s.possF) : s.poss) + ' ' + x.fr + (s.who || '');
        const right = form(sx);
        const others = G_SUFFIX.filter(s => s !== sx && !(s.ar === sx.ar));
        if (lvl === 1) return mc('Les pronoms attachés', 'Comment dit-on « ' + frPoss(sx) + ' » ?', right, others.map(form).concat([withAl(x.b) + (sx.k === 'ana' ? 'ِي' : D + sx.ar)]), { emoji: x.e, sayAfter: right });
        if (lvl === 2) return mc('Les pronoms attachés', 'Que veut dire ce mot ?', frPoss(sx), others.map(frPoss), { show: right, say: right, emoji: x.e }, false);
        const wrongTa = x.b + (sx.k === 'ana' ? K + 'ي' : sx.mark + sx.ar);
        return mc('Les pronoms attachés', 'Comment dit-on « ' + frPoss(sx) + ' » ?', right, [wrongTa, form(pick(others))], { emoji: x.e, sayAfter: right, explain: 'Le ة redevient ت quand on ajoute une terminaison.' });
      }
      case 12: {
        const owners = [['وَلَد', 'garçon', 'm'], ['بِنْت', 'fille', 'f'], ['مُعَلِّم', 'enseignant', 'm', 1], ['طَالِب', 'étudiant', 'm', 1], ['بَيْت', 'maison', 'f'], ['مَسْجِد', 'mosquée', 'f'], ['مَدْرَسَة', 'école', 'f', 1]];
        const things = G_NOUNS.filter(z => ['كِتَاب', 'قَلَم', 'سَيَّارَة', 'حَقِيبَة', 'بَاب', 'غُرْفَة', 'سَاعَة', 'نَافِذَة', 'مَكْتَب'].includes(z.b));
        const x = pick(things); const o = pick(owners);
        const of = (vowel(o[1]) ? 'de l’' : o[2] === 'm' ? 'du ' : 'de la ') + o[1];
        const fr = frArt(x, true) + ' ' + of;
        const right = x.b + D + ' ' + withAl(o[0]) + K;
        if (lvl === 1) return mc('L’idafa', 'Comment dit-on « ' + fr + ' » ?', right, [defN(x) + ' ' + withAl(o[0]) + K, x.b + 'ٌ ' + withAl(o[0]) + K, x.b + D + ' ' + withAl(o[0]) + D], { emoji: x.e, sayAfter: right, explain: 'Le premier nom n’a ni الْ ni tanwin, le second prend une kasra.' });
        if (lvl === 2) {
          const o2 = pick(owners.filter(z => z !== o));
          const of2 = (vowel(o2[1]) ? 'de l’' : o2[2] === 'm' ? 'du ' : 'de la ') + o2[1];
          const y = pick(things.filter(z => z !== x));
          return mc('L’idafa', 'Que veut dire ce groupe ?', fr, [frArt(x, true) + ' ' + of2, frArt(y, true) + ' ' + of], { show: right, say: right, emoji: x.e }, false);
        }
        return build('L’idafa', 'Écris le groupe en arabe', [x.b + D, withAl(o[0]) + K], [defN(x), withAl(o[0]) + D], { showFr: fr, emoji: x.e, sayAfter: right });
      }
      case 13: case 14: case 17: case 18: {
        const set = { 13: ['huwa', 'hiya'], 14: ['ana', 'anta', 'anti', 'huwa', 'hiya'], 17: ['nahnu', 'antum', 'antunna', 'hum', 'hunna'], 18: ['huma', 'humaF', 'antuma'] }[n];
        const tag = G_LESSONS[n - 1].title;
        if (n === 18 && lvl < 3) {
          const x = pick(G_NOUNS);
          const dual = (x.ta ? openTa(x.b) : x.b) + F + 'انِ';
          if (lvl === 1) {
            const forms = [[indef(x), 'un seul'], [dual, 'deux']];
            const [ar, ans] = pick(forms);
            return Q({ tag, prompt: 'Combien y en a-t-il ?', show: ar, say: ar, emoji: x.e, answer: ans, options: [opt('un seul', false), opt('deux', false)].map(o => Object.assign(o, { label: o.key === 'deux' ? '✌️ Deux' : '☝️ Un seul' })) });
          }
          return mc(tag, 'Comment dit-on « deux ' + x.fr + 's » ?', dual, [x.b + F + 'انِ' === dual ? indef(x) : x.b + F + 'انِ', defN(x), (x.ta ? openTa(x.b) : x.b) + D + 'ونَ'], { show: indef(x), say: indef(x), emoji: x.e, sayAfter: dual, explain: x.ta ? 'Le ة redevient ت : ' + dual : 'On ajoute ـَانِ.' });
        }
        const v = pick(verbs()); const k = pick(set); const p = G_PERS[k];
        const form = conj(v, 'past', k);
        const pool = (n === 13 ? ['huwa', 'hiya', 'ana', 'hum'] : n === 14 ? set : n === 17 ? set.concat(['huwa', 'ana']) : set.concat(['huwa', 'hiya', 'hum'])).filter(z => z !== k);
        const formsOf = ks => [...new Set(ks.map(z => conj(v, 'past', z)))].filter(f => f !== form);
        if (lvl === 1) {
          if (n === 13) return Q({ tag, prompt: 'Qui a fait l’action ?', show: form, say: form, answer: k, options: [opt('huwa', false), opt('hiya', false)].map(o => Object.assign(o, { label: o.key === 'huwa' ? 'هُوَ · il' : 'هِيَ · elle' })), showFr: '« ' + v.fr + ' »', explain: k === 'hiya' ? 'تْ à la fin : c’est « elle ».' : 'Pas d’ajout : c’est « il ».' });
          const labs = set.map(z => G_PERS[z].ar + ' · ' + G_PERS[z].lab);
          const right = p.ar + ' · ' + p.lab;
          return mc(tag, 'Qui a fait l’action ?', right, labs.filter(l => l !== right && !(n === 18 && l.startsWith('هُمَا') && right.startsWith('هُمَا') && conj(v, 'past', 'huma') !== form ? false : false)), { show: form, say: form, showFr: '« ' + v.fr + ' »', n: Math.min(4, set.length) }, false);
        }
        if (lvl === 2) return mc(tag, 'Comment dit-on « ' + frPast(v, k) + ' » ?', form, formsOf(pool), { sayAfter: p.ar + ' ' + form, n: n === 13 ? 2 : 3 });
        return mc(tag, 'Écoute et trouve le verbe', form, formsOf(pool), { say: p.ar + ' ' + form, showFr: null });
      }
      case 15: {
        const v = pick(G_VERBS.filter(x => !x.refl)); const s = pick(G_SUBJECTS);
        const vf = s.f ? conj(v, 'past', 'hiya').replace(/تْ$/, 'تِ') : pastHu(v);
        const vw = s.f ? pastHu(v) : conj(v, 'past', 'hiya').replace(/تْ$/, 'تِ');
        const sent = vf + ' ' + s.ar + ' ' + v.comp[0];
        const frS = cap(s.fr) + ' ' + frPast(v, s.f ? 'hiya' : 'huwa').replace(/^(il|elle) /, '') + ' ' + v.comp[1] + '.';
        if (lvl === 1) return mc('La phrase verbale', 'Quel mot est le verbe ?', vf, [s.ar, v.comp[0].split(' ').pop()], { show: sent, say: sent, showFr: frS });
        if (lvl === 2) return Q({ tag: 'La phrase verbale', prompt: 'Complète avec le bon verbe', show: '… ' + s.ar + ' ' + v.comp[0], showFr: frS, answer: vf, options: shuffle([opt(vf), opt(vw)]), sayAfter: sent, explain: s.f ? 'Le sujet est féminin : le verbe prend تْ (ici تِ devant الْ).' : 'Le sujet est masculin : pas de تْ.' });
        return build('La phrase verbale', 'Écris la phrase : le verbe d’abord !', [vf, s.ar, v.comp[0]], [vw], { showFr: frS, sayAfter: sent });
      }
      case 16: {
        const v = pick(verbs()); const k = pick(['ana', 'anta', 'anti', 'huwa', 'hiya', 'nahnu', 'hum']);
        const form = conj(v, 'past', k); const neg = Math.random() < 0.5;
        const ar = (neg ? 'مَا ' : '') + form;
        if (lvl === 1) return Q({ tag: 'مَا de négation', prompt: 'Cette phrase est…', show: ar, say: ar, answer: neg ? 'neg' : 'pos', options: [opt('pos', false), opt('neg', false)].map(o => Object.assign(o, { label: o.key === 'pos' ? '✅ Affirmative' : '🚫 Négative' })), showFr: null, explain: neg ? 'مَا devant le verbe : c’est une négation.' : 'Pas de مَا : la phrase est affirmative.' });
        if (lvl === 2) return mc('مَا de négation', 'Comment dit-on « ' + frPast(v, k, true) + ' » ?', 'مَا ' + form, ['لَا ' + form, form, 'مَا ' + conj(v, 'past', k === 'huwa' ? 'hiya' : 'huwa')], { show: form, say: form, showFr: frPast(v, k), sayAfter: 'مَا ' + form });
        const other = pick(['ana', 'anta', 'huwa', 'hiya', 'nahnu', 'hum'].filter(z => z !== k && conj(v, 'past', z) !== form));
        return mc('مَا de négation', 'Que veut dire cette phrase ?', cap(frPast(v, k, true)), [cap(frPast(v, k)), cap(frPast(v, other, true))], { show: 'مَا ' + form, say: 'مَا ' + form }, false);
      }
      case 19: {
        const hp = pick(G_PEOPLE.filter(p => !['صَدِيق'].includes(p.b)));
        if (lvl === 1) {
          const fm = Math.random() < 0.5;
          const forms = [[(fm ? fem(hp.b) : hp.b) + 'ٌ', 'sing'], [(fm ? fem(hp.b).replace(/ة$/, 'ت') : hp.b) + F + 'انِ', 'duel'], [fm ? hp.b + F + 'اتٌ' : hp.b + D + 'ونَ', 'plur']];
          const [ar, k] = pick(forms);
          return Q({ tag: 'Le pluriel régulier', prompt: 'Combien sont-ils ?', show: ar, say: ar, emoji: hp.e, answer: k, options: [['sing', '☝️ Un'], ['duel', '✌️ Deux'], ['plur', '👥 Plusieurs']].map(([kk, l]) => Object.assign(opt(kk, false), { label: l })) });
        }
        const fm = Math.random() < 0.5;
        const right = fm ? hp.b + F + 'اتٌ' : hp.b + D + 'ونَ';
        const wrong = [fm ? hp.b + D + 'ونَ' : hp.b + F + 'اتٌ', fm ? fem(hp.b) + F + 'اتٌ' : hp.b + F + 'انِ', (fm ? fem(hp.b).replace(/ة$/, 'ت') : hp.b) + F + 'انِ'];
        if (lvl === 2) return mc('Le pluriel régulier', 'Mets au pluriel : « des ' + (fm ? hp.f : hp.m) + 's »', right, wrong, { show: (fm ? fem(hp.b) : hp.b) + 'ٌ', say: (fm ? fem(hp.b) : hp.b) + 'ٌ', emoji: hp.e, sayAfter: right, explain: fm ? 'Au féminin : on enlève ة et on ajoute ـَاتٌ.' : 'Au masculin : on ajoute ـُونَ.' });
        return mc('Le pluriel régulier', 'Écoute : de qui parle-t-on ?', 'des ' + (fm ? hp.f : hp.m) + 's', ['des ' + (fm ? hp.m : hp.f) + 's', fm ? 'une ' + hp.f : 'un ' + hp.m, 'deux ' + (fm ? hp.f : hp.m) + 's'], { say: right }, false);
      }
      case 20: {
        const from = { 1: [1, 2, 3, 4, 5, 6, 7], 2: [8, 9, 10, 11, 12, 13, 14], 3: [15, 16, 17, 18, 19] }[lvl];
        const q = genLesson(pick(from), pick([1, 2, 2, 3]));
        return Object.assign({}, q, { tag: 'Bilan · ' + q.tag });
      }
    }
  }

  function genConj(lvl) {
    const v = pick(G_VERBS);
    if (lvl === 4) {
      const t = pick(['past', 'pres', 'imp']); const k = pick(G_ORDER[t]);
      const form = conj(v, t, k);
      const others = G_VERBS.filter(x => x !== v).map(x => [...x.r].join(' '));
      return Q({ tag: 'Trouve la racine', prompt: 'Quelles sont les 3 lettres de la racine ?', show: form, say: form, showFr: frOf(v, t, k), answer: [...v.r].join(' '), options: choices([...v.r].join(' '), others).map(x => opt(x)), explain: 'Les lettres ajoutées (préfixes et terminaisons) ne font pas partie de la racine.' });
    }
    const t = ['past', 'pres', 'imp'][lvl - 1];
    const ks = G_ORDER[t].filter(k => k !== 'humaF' || t !== 'imp');
    const k = pick(ks); const p = G_PERS[k];
    const form = conj(v, t, k);
    const wrong = [...new Set(ks.filter(z => z !== k).map(z => conj(v, t, z)))].filter(f => f !== form);
    if (t === 'pres') wrong.push(conj(v, 'past', k));
    const mode = pick(['fr', 'fr', 'listen']);
    const prompt = t === 'imp' ? 'Dis « ' + frImp(v, k).replace(' (à deux)', '') + ' » à ' + { anta: 'un garçon', anti: 'une fille', antum: 'des hommes', antunna: 'des femmes', antuma: 'deux personnes' }[k] : 'Comment dit-on « ' + frOf(v, t, k) + ' » ?';
    if (mode === 'listen') return mc(CONJ_LEVELS[lvl - 1], 'Écoute et trouve le verbe', form, wrong, { say: (t === 'imp' ? '' : p.ar + ' ') + form, showFr: (t === 'imp' ? '' : p.ar + ' · ') + cap(v.fr) });
    return mc(CONJ_LEVELS[lvl - 1], prompt, form, wrong, { sayAfter: (t === 'imp' ? '' : p.ar + ' ') + form, showFr: 'Verbe ' + pastHu(v) + ' · ' + v.fr });
  }

  /* ---------- Clavier (ordinateur) ---------- */
  document.addEventListener('keydown', e => {
    if (!G.route || !handles(location.hash) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/input|textarea|select/i.test((e.target.tagName || ''))) return;
    if (G.quiz && !G.quiz.done) {
      const Qz = G.quiz;
      if (e.key === 'Escape') { quitQuiz(); return; }
      if (Qz.answered && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) { e.preventDefault(); if (Qz.next) Qz.next(); return; }
      const q = Qz.qs[Qz.i]; if (!q) return;
      if (e.key === ' ' && q.say) { e.preventDefault(); Sound.say(q.say, { rate: 0.7 }); return; }
      const d = parseInt(e.key, 10);
      if (d >= 1 && d <= 9) {
        const btn = q.kind === 'build' ? $$('.g-piece')[d - 1] : $$('.g-opts .opt')[d - 1];
        if (btn) btn.click();
      }
      if (e.key === 'Backspace' && q.kind === 'build' && Qz.built.length && !Qz.answered) { const sl = $$('.g-slot.full'); if (sl.length) sl[sl.length - 1].click(); }
      return;
    }
    if (G.route.view === 'lesson' && G.route.tab === 'cours') {
      const L = G_LESSONS[G.route.n - 1];
      if (e.key === 'ArrowRight' && G.screen < L.screens.length - 1) { G.screen++; renderCourse($('#panel'), L); }
      else if (e.key === 'ArrowLeft' && G.screen > 0) { G.screen--; renderCourse($('#panel'), L); }
    }
  });

  return { handles, render, homeSection, conj, segs, genLesson, genConj, frOf, _G: G };
})();
