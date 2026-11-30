/* Harfi : « Le Coran mot à mot »
   Données : coran/NNN.json (générées par outils/construire_coran.py) et coran/sourates.js.
   Audio des versets : everyayah.com. Audio mot à mot : audio.qurancdn.com (quran.com). */
'use strict';

const RECITATEURS = [
  { id: 'husary-lent', nom: 'Al-Husary, lent (pour apprendre)', base: 'https://everyayah.com/data/Husary_Muallim_128kbps/' },
  { id: 'husary', nom: 'Mahmoud Al-Husary', base: 'https://everyayah.com/data/Husary_128kbps/' },
  { id: 'afasy', nom: 'Mishary Al-Afasy', base: 'https://everyayah.com/data/Alafasy_128kbps/' },
  { id: 'sudais', nom: 'Abdul Rahman Al-Sudais', base: 'https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/' },
  { id: 'minshawi', nom: 'Al-Minshawi', base: 'https://everyayah.com/data/Minshawy_Murattal_128kbps/' },
];
const AUDIO_MOT = 'https://audio.qurancdn.com/wbw/';
const PAR_PAGE = 10;
const NATURES = {
  N: { label: 'Nom', cls: 'nom' },
  V: { label: 'Verbe', cls: 'verbe' },
  P: { label: 'Petit mot', cls: 'petit' },
};
const pad3 = n => String(n).padStart(3, '0');

const Coran = {
  cache: {},
  audio: null,
  lecture: null, // { s, v, suite: bool }
  async charger(n) {
    if (this.cache[n]) return this.cache[n];
    const r = await fetch('coran/' + pad3(n) + '.json');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    this.cache[n] = d;
    return d;
  },
  recitateur() {
    const id = (Store.state.coran || {}).recitateur || 'husary-lent';
    return RECITATEURS.find(r => r.id === id) || RECITATEURS[0];
  },
  prefs() { return Store.state.coran || {}; },
  setPrefs(p) { Store.set({ coran: Object.assign({}, Store.state.coran, p) }); },
  stop() {
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); this.audio = null; }
    this.lecture = null;
    $$('.verset.joue, .mot-ar.joue, .tuile.joue').forEach(e => e.classList.remove('joue'));
    $$('.btn-reciter.on').forEach(b => { b.classList.remove('on'); b.lastChild.textContent = b.dataset.label; });
    const g = $('#ecouter-tout'); if (g) { g.classList.remove('on'); g.lastChild.textContent = 'Écouter la sourate'; }
  },
  jouer(src, fallbackText) {
    Sound.unlock();
    Sound.stop();
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
    const a = new Audio(src);
    this.audio = a;
    return new Promise(resolve => {
      let fini = false;
      const fin = ok => { if (!fini) { fini = true; resolve(ok); } };
      const echec = () => {
        if (fini || this.audio !== a) return fin(false);
        if (fallbackText) Sound.say(fallbackText, { rate: 0.8 }).then(() => fin(true));
        else { toast('Récitation indisponible. Vérifie ta connexion Internet.'); fin(false); }
      };
      a.onended = () => fin(true);
      a.onerror = echec;
      a.play().catch(err => {
        if (err && err.name === 'AbortError') return fin(false);
        if (err && err.name === 'NotAllowedError') { toast('Touche encore une fois pour lancer le son 🔊'); return fin(false); }
        echec();
      });
    });
  },
  jouerMot(s, v, w, el, texte) {
    this.stop();
    $$('.mot-ar.joue, .tuile.joue').forEach(e => e.classList.remove('joue'));
    $$(`[data-mot="${s}:${v}:${w}"]`).forEach(e => e.classList.add('joue'));
    this.jouer(AUDIO_MOT + pad3(s) + '_' + pad3(v) + '_' + pad3(w) + '.mp3', texte).then(() => {
      $$(`[data-mot="${s}:${v}:${w}"]`).forEach(e => e.classList.remove('joue'));
    });
  },
  async jouerVerset(s, v, suite) {
    const el = $('#v-' + v);
    this.stop();
    this.lecture = { s, v, suite };
    if (el) {
      el.classList.add('joue');
      const b = $('.btn-reciter', el); if (b) { b.classList.add('on'); b.lastChild.textContent = 'Pause'; }
      const r = el.getBoundingClientRect();
      if (suite && (r.top < 70 || r.top > innerHeight * 0.6)) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (suite) { const g = $('#ecouter-tout'); if (g) { g.classList.add('on'); g.lastChild.textContent = 'Arrêter'; } }
    const lec = this.lecture;
    const vv = v === 0 ? '001001' : pad3(s) + pad3(v);
    const src = this.recitateur().base + (v === 0 ? '001001' : vv) + '.mp3';
    const ok = await this.jouer(src);
    if (this.lecture !== lec) return; // arrêté ou remplacé
    if (el) { el.classList.remove('joue'); const b = $('.btn-reciter', el); if (b) { b.classList.remove('on'); b.lastChild.textContent = b.dataset.label; } }
    this.lecture = null;
    if (ok && suite) {
      const d = this.cache[s];
      const next = v + 1;
      if (d && next <= d.v.length) {
        const page = Math.floor((next - 1) / PAR_PAGE) + 1;
        if (page !== UI.page) { UI.autoplay = next; go('#/coran/' + s + '/' + page); return; }
        this.jouerVerset(s, next, true);
      } else this.stop();
    } else if (suite) this.stop();
  },
};

/* ---------- Liste des sourates ---------- */
function renderCoranHome() {
  const app = $('#app');
  app.innerHTML = '';
  const P = Coran.prefs();
  const lues = P.lues || {};
  const carte = s => {
    const [n, nom, sens, ar, nv, juz] = s;
    const fait = lues[n] ? Math.min(1, lues[n] / nv) : 0;
    return h('a', { class: 'sourate-card', href: '#/coran/' + n, style: { '--p': fait }, 'data-q': (n + ' ' + nom + ' ' + sens + ' ' + ar).toLowerCase() },
      h('span', { class: 'sc-n' }, n),
      h('span', { class: 'sc-txt' }, h('b', null, nom), h('small', null, sens + ' · ' + nv + ' versets')),
      h('span', { class: 'sc-ar ar' }, ar),
      fait ? h('i', { class: 'sc-bar' }) : null);
  };
  const derniere = P.derniere;
  const grilleCourtes = h('div', { class: 'sourates-grid' }, [1, ...Array.from({ length: 37 }, (_, i) => 114 - i)].map(n => carte(SOURATES[n - 1])));
  const grilleToutes = h('div', { class: 'sourates-grid' }, SOURATES.map(carte));
  const filtre = q => {
    q = q.trim().toLowerCase();
    $$('.sourate-card', app).forEach(c => { c.hidden = q && !c.dataset.q.includes(q); });
  };
  put(app,
    h('header', { class: 'top coran-top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Accueil', onclick: () => go('#/'), html: ICON.home }),
      h('div', { class: 'top-title' }, h('h1', null, 'Le Coran mot à mot'), h('small', null, 'Chaque verset, chaque mot, avec le son et le sens')),
      h('button', { class: 'icon-btn sound-btn', 'aria-label': 'Activer le son', onclick: soundHelp, html: ICON.sound })),
    h('section', { class: 'card coran-intro' },
      h('div', { class: 'ci-ar ar', dir: 'rtl' }, 'اقْرَأْ بِاسْمِ رَبِّكَ'),
      h('p', null, 'Choisis une sourate. Tu entends chaque verset, tu touches un mot pour l\'écouter seul, et tu vois sa nature, son sens et comment il est formé.'),
      derniere ? h('button', { class: 'btn btn-primary', onclick: () => go('#/coran/' + derniere.s + '/' + (Math.floor((derniere.v - 1) / PAR_PAGE) + 1)) },
        'Reprendre ' + SOURATES[derniere.s - 1][1] + ', verset ' + derniere.v, icon('arrowR')) : null),
    h('label', { class: 'search' }, h('span', { class: 'ic', html: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' }),
      h('input', { type: 'search', placeholder: 'Chercher une sourate (nom ou numéro)', oninput: e => filtre(e.target.value) })),
    h('h2', { class: 'section-title' }, 'Pour commencer'),
    h('p', { class: 'section-sub' }, 'Al-Fâtiha et les sourates courtes du juz \'Amma, que l\'on récite dans la prière.'),
    grilleCourtes,
    h('h2', { class: 'section-title' }, 'Tout le Coran'),
    h('p', { class: 'section-sub' }, 'Les 114 sourates, dans l\'ordre du Mushaf.'),
    grilleToutes,
    h('p', { class: 'foot muted' }, 'Découpage et nature des mots : Quranic Arabic Corpus (corpus.quran.com). Traduction du sens : Muhammad Hamidullah. Récitation : everyayah.com et quran.com.'),
  );
}

/* ---------- Une sourate ---------- */
async function renderSourate() {
  const s = UI.sourate;
  const app = $('#app');
  app.innerHTML = '';
  const meta = SOURATES[s - 1];
  if (!meta) return go('#/coran');
  const [n, nom, sens, ar, nv, juz, lieu] = meta;
  const pages = Math.ceil(nv / PAR_PAGE);
  const page = Math.max(1, Math.min(pages, UI.page || 1));
  const debut = (page - 1) * PAR_PAGE + 1, fin = Math.min(nv, page * PAR_PAGE);

  const selRec = h('select', { class: 'select', 'aria-label': 'Récitateur', onchange: e => { Coran.setPrefs({ recitateur: e.target.value }); Coran.stop(); } },
    RECITATEURS.map(r => h('option', { value: r.id, selected: r.id === Coran.recitateur().id }, r.nom)));
  const selVerset = h('select', { class: 'select', 'aria-label': 'Aller au verset', onchange: e => { const v = +e.target.value; const p = Math.floor((v - 1) / PAR_PAGE) + 1; UI.cible = v; go('#/coran/' + s + '/' + p); } },
    Array.from({ length: nv }, (_, i) => h('option', { value: i + 1, selected: i + 1 === debut }, 'Verset ' + (i + 1))));

  const P = Coran.prefs();
  const opt = (k, label) => h('label', { class: 'chip-toggle' }, h('input', { type: 'checkbox', checked: P[k] !== false, onchange: e => { Coran.setPrefs({ [k]: e.target.checked }); document.body.classList.toggle('sans-' + k, !e.target.checked); } }), h('span', null, label));
  ['trad', 'mots', 'compo'].forEach(k => document.body.classList.toggle('sans-' + k, P[k] === false));

  const nav = () => h('nav', { class: 'pager' },
    h('button', { class: 'round small', 'aria-label': 'Versets précédents', disabled: page === 1, onclick: () => go('#/coran/' + s + '/' + (page - 1)), html: ICON.arrowL }),
    h('span', null, 'Versets ', h('b', null, debut + '–' + fin), ' sur ' + nv),
    h('button', { class: 'round small', 'aria-label': 'Versets suivants', disabled: page === pages, onclick: () => go('#/coran/' + s + '/' + (page + 1)), html: ICON.arrowR }));

  const liste = h('div', { class: 'versets' }, h('div', { class: 'chargement' }, h('i'), 'Chargement de la sourate…'));
  put(app,
    h('header', { class: 'top coran-top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Toutes les sourates', onclick: () => go('#/coran'), html: ICON.arrowL }),
      h('div', { class: 'top-title' },
        h('h1', null, n + '. ' + nom),
        h('small', null, sens + ' · ' + nv + ' versets · révélée à ' + lieu)),
      h('div', { class: 'sourate-ar ar' }, ar)),
    h('section', { class: 'card sourate-bar' },
      h('button', { class: 'btn btn-dark', id: 'ecouter-tout', onclick: () => { if (Coran.lecture && Coran.lecture.suite) Coran.stop(); else Coran.jouerVerset(s, debut, true); } }, icon('play'), h('span', null, 'Écouter la sourate')),
      h('div', { class: 'sb-selects' }, selRec, selVerset),
      h('div', { class: 'chips' }, opt('trad', 'Traduction'), opt('mots', 'Mots en tuiles'), opt('compo', 'Mots composés'))),
    nav(),
    liste,
    nav(),
    h('div', { class: 'legende' },
      h('span', { class: 'nat nom' }, 'Nom'), h('span', { class: 'nat verbe' }, 'Verbe'), h('span', { class: 'nat petit' }, 'Petit mot'),
      h('small', null, 'Petit mot : préposition, pronom, particule… Touche une tuile pour l\'écouter.')),
    h('p', { class: 'foot muted' }, 'Traduction du sens : Muhammad Hamidullah. Nature des mots : Quranic Arabic Corpus. Récitation : everyayah.com, mots : quran.com.'),
  );

  let d;
  try { d = await Coran.charger(s); }
  catch (e) {
    liste.innerHTML = '';
    liste.append(h('div', { class: 'card erreur' }, h('p', null, 'Impossible de charger la sourate. Vérifie ta connexion Internet.'), h('button', { class: 'btn btn-primary', onclick: () => renderSourate() }, 'Réessayer')));
    return;
  }
  if (UI.view !== 'sourate' || UI.sourate !== s) return;
  liste.innerHTML = '';
  if (page === 1 && s !== 1 && s !== 9) {
    liste.append(h('div', { class: 'basmala card' },
      h('span', { class: 'ar' }, 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'),
      h('button', { class: 'round small', 'aria-label': 'Écouter la basmala', onclick: () => Coran.jouerVerset(s, 0, false), html: ICON.play })));
  }
  for (let v = debut; v <= fin; v++) liste.append(carteVerset(s, v, d.v[v - 1]));

  const P2 = Coran.prefs();
  const lues = Object.assign({}, P2.lues);
  lues[s] = Math.max(lues[s] || 0, fin);
  Coran.setPrefs({ lues, derniere: { s, v: debut } });

  if (UI.cible) { const el = $('#v-' + UI.cible); UI.cible = null; if (el) { el.scrollIntoView({ block: 'start' }); setTimeout(() => el.scrollIntoView({ block: 'start' }), 350); } }
  if (UI.autoplay) { const v = UI.autoplay; UI.autoplay = null; Coran.jouerVerset(s, v, true); }
}

function carteVerset(s, v, data) {
  const mots = data.m;
  const label = 'Écouter la récitation';
  const ligne = h('p', { class: 'verset-ar ar', dir: 'rtl', lang: 'ar' },
    mots.flatMap((m, i) => [h('span', { class: 'mot-ar', 'data-mot': s + ':' + v + ':' + (i + 1), role: 'button', tabindex: 0,
      onclick: e => Coran.jouerMot(s, v, i + 1, e.currentTarget, m[0]),
      onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Coran.jouerMot(s, v, i + 1, e.currentTarget, m[0]); } } }, m[0]), ' ']),
    h('span', { class: 'fin-verset' }, numAr(v)));
  const tuiles = h('div', { class: 'tuiles', dir: 'rtl' }, mots.map((m, i) => tuileMot(s, v, i + 1, m)));
  const composes = mots.map((m, i) => [m, i]).filter(([m]) => m[5] && m[5].length > 1);
  return h('article', { class: 'verset card', id: 'v-' + v },
    h('div', { class: 'v-head' },
      h('span', { class: 'v-num' }, s + ':' + v),
      h('button', { class: 'btn btn-primary small btn-reciter', 'data-label': label, onclick: e => {
        if (Coran.lecture && Coran.lecture.v === v) Coran.stop(); else Coran.jouerVerset(s, v, false);
      } }, icon('play'), h('span', null, label))),
    ligne,
    h('p', { class: 'v-astuce' }, 'Touche un mot du verset pour l\'entendre seul.'),
    h('blockquote', { class: 'v-trad' }, data.fr, h('small', null, 'Traduction du sens : Muhammad Hamidullah')),
    h('div', { class: 'v-mots' }, h('h4', null, 'Les mots de ce verset'), tuiles),
    composes.length ? h('div', { class: 'v-compo' }, h('h4', null, composes.length > 1 ? 'Les mots composés' : 'Le mot composé'),
      composes.map(([m, i]) => decomposition(s, v, i + 1, m))) : null);
}

function tuileMot(s, v, w, m) {
  const [ar, nat, sens, gram] = m;
  const N = NATURES[nat];
  return h('button', { class: 'tuile ' + N.cls, 'data-mot': s + ':' + v + ':' + w, title: sens || '', onclick: () => Coran.jouerMot(s, v, w, null, ar) },
    h('span', { class: 'ar t-ar' }, ar),
    h('span', { class: 't-nat' }, N.label),
    h('span', { class: 't-sens', dir: 'ltr' }, sens || '…'),
    gram ? h('span', { class: 't-gram', dir: 'ltr' }, gram) : null);
}

function decomposition(s, v, w, m) {
  const parts = m[5];
  const eq = h('div', { class: 'eq', dir: 'rtl' });
  parts.forEach((p, i) => {
    if (i) eq.append(h('span', { class: 'eq-op' }, '+'));
    eq.append(h('span', { class: 'eq-part ' + (p[2] === 'm' ? NATURES[m[1]].cls : 'colle') },
      h('span', { class: 'ar' }, p[0].replace(/^[ً-ْٰ]+/, '')), h('small', { dir: 'ltr' }, p[1] || '')));
  });
  eq.append(h('span', { class: 'eq-op' }, '='),
    h('button', { class: 'eq-part total ' + NATURES[m[1]].cls, 'data-mot': s + ':' + v + ':' + w, onclick: () => Coran.jouerMot(s, v, w, null, m[0]) }, h('span', { class: 'ar' }, m[0]), h('small', null, icon('play'))));
  return h('div', { class: 'compo' }, eq, h('p', { class: 'compo-txt' }, explication(m)));
}

function explication(m) {
  const parts = m[5];
  const tige = parts.find(p => p[2] === 'm');
  const nat = { N: 'au nom', V: 'au verbe', P: 'au petit mot' }[m[1]];
  const out = [];
  parts.forEach(p => {
    const a = p[0].replace(/^[ً-ْٰ]+/, '');
    if (p[2] === 'd') {
      if (/^[ٱا]ل/.test(a)) out.push(h('span', null, h('b', { class: 'ar' }, a), ' (« le, la, les ») est l\'article, collé devant ' + nat + '.'));
      else out.push(h('span', null, h('b', { class: 'ar' }, a), ' (« ' + (p[1] || '…') + ' ») est un petit mot collé au début.'));
    } else if (p[2] === 'f') {
      out.push(h('span', null, h('b', { class: 'ar' }, a), ' (« ' + (p[1] || '…') + ' ») est ' + (/adressé/.test(p[1]) ? 'une terminaison' : 'un pronom') + ' collé à la fin.'));
    }
  });
  if (tige && m[2]) out.push(h('span', null, 'Le cœur du mot, ', h('b', { class: 'ar' }, tige[0]), ', veut dire « ' + m[2] + ' »' + (m[4] ? ' (racine ' : '.'), m[4] ? h('b', { class: 'ar' }, m[4].split('').join(' ')) : null, m[4] ? ').' : ''));
  return out.flatMap((x, i) => i ? [' ', x] : [x]);
}

const numAr = n => String(n).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]);

/* Clavier sur ordinateur : flèches pour changer de page, Espace pour écouter / arrêter */
document.addEventListener('keydown', e => {
  if (UI.view !== 'sourate' || e.target.closest('input, select, textarea, button, [role=button]')) return;
  const meta = SOURATES[UI.sourate - 1]; if (!meta) return;
  const pages = Math.ceil(meta[4] / PAR_PAGE);
  if (e.key === 'ArrowRight' && UI.page < pages) go('#/coran/' + UI.sourate + '/' + (UI.page + 1));
  else if (e.key === 'ArrowLeft' && UI.page > 1) go('#/coran/' + UI.sourate + '/' + (UI.page - 1));
  else if (e.key === ' ') { e.preventDefault(); $('#ecouter-tout') && $('#ecouter-tout').click(); }
});
