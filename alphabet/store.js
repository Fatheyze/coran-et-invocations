/* Couche de stockage de la progression.
   Aujourd'hui : localStorage (sur l'appareil).
   Plus tard : remplacer ou compléter LocalAdapter par un adaptateur distant
   (par ex. Supabase) qui implémente les mêmes méthodes load() et save(state),
   pour synchroniser le téléphone et le Mac. */

const LocalAdapter = {
  KEY: 'harfi.v1',
  load() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || null; } catch (e) { return null; }
  },
  save(state) {
    try { localStorage.setItem(this.KEY, JSON.stringify(state)); } catch (e) { /* stockage bloqué : on continue en mémoire */ }
  },
};

const DEFAULT_STATE = () => ({
  version: 1,
  updatedAt: Date.now(),
  currentStep: 1,
  tutoDone: false,
  unlockAll: false,
  // stars[step][levelId] = 0..3
  stars: {},
  // lettres entendues dans l'atelier, par étape
  heard: {},
});

const Store = {
  adapter: LocalAdapter,
  state: null,
  listeners: [],
  init() {
    this.state = Object.assign(DEFAULT_STATE(), this.adapter.load() || {});
    // Ancien écran « Entraînement des lettres » : ses lettres apprises rejoignent « Lettres et formes »
    if (this.state.entrAppris) {
      this.state.lettres = Object.assign({}, this.state.entrAppris, this.state.lettres);
      delete this.state.entrAppris;
      this.adapter.save(this.state);
    }
    return this.state;
  },
  set(patch) {
    Object.assign(this.state, patch, { updatedAt: Date.now() });
    this.adapter.save(this.state);
    this.listeners.forEach(fn => fn(this.state));
  },
  onChange(fn) { this.listeners.push(fn); },

  // Fusion avec une progression venue du compte : on ne perd jamais une étoile ni un progrès
  merge(remote) {
    if (!remote || typeof remote !== 'object') return;
    const local = this.state;
    const stars = {};
    const ls = local.stars || {}, rs = remote.stars || {};
    new Set([...Object.keys(ls), ...Object.keys(rs)]).forEach(step => {
      stars[step] = {};
      const a = ls[step] || {}, b = rs[step] || {};
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach(lvl => {
        stars[step][lvl] = Math.max(a[lvl] || 0, b[lvl] || 0);
      });
    });
    this.state = Object.assign(DEFAULT_STATE(), local, {
      stars,
      heard: Object.assign({}, remote.heard, local.heard),
      currentStep: Math.max(local.currentStep || 1, remote.currentStep || 1),
      tutoDone: !!(local.tutoDone || remote.tutoDone),
      unlockAll: !!(local.unlockAll || remote.unlockAll),
      methode: this.mergeMethode(local.methode, remote.methode),
      profile: local.profile || remote.profile || null,
      lastPractice: [local.lastPractice, remote.lastPractice].filter(Boolean).sort().pop() || null,
      updatedAt: Date.now(),
    });
    this.adapter.save(this.state);
    this.listeners.forEach(fn => fn(this.state));
  },

  // La méthode : meilleures étoiles et meilleurs bilans, et pour chaque carte la révision la plus récente
  mergeMethode(a, b) {
    if (!a || !b) return a || b || undefined;
    const union = (x = {}, y = {}, garde) => {
      const out = Object.assign({}, x);
      Object.keys(y).forEach(k => { out[k] = k in out ? garde(out[k], y[k]) : y[k]; });
      return out;
    };
    return {
      lecons: union(a.lecons, b.lecons, (x, y) => (y.e > x.e ? y : x)),
      bilans: union(a.bilans, b.bilans, (x, y) => (y.score > x.score ? y : x)),
      cartes: union(a.cartes, b.cartes, (x, y) => (y.vu > x.vu ? y : x)),
      jours: union(a.jours, b.jours, Math.max),
      comp: union(a.comp, b.comp, (x, y) => (y.n > x.n ? y : x)),
    };
  },

  getStars(step, level) { return (this.state.stars[step] || {})[level] || 0; },
  setStars(step, level, n) {
    const stars = Object.assign({}, this.state.stars);
    stars[step] = Object.assign({}, stars[step]);
    if (n > (stars[step][level] || 0)) stars[step][level] = n;
    this.set({ stars });
  },
  stepStars(step) {
    return Object.values(this.state.stars[step] || {}).reduce((a, b) => a + b, 0);
  },
  totalStars() {
    return Object.keys(this.state.stars).reduce((a, s) => a + this.stepStars(s), 0);
  },
  defiDone(step) { return this.getStars(step, 'defi') > 0; },
  stepUnlocked(n) {
    if (n <= 1 || this.state.unlockAll) return true;
    return this.defiDone(n - 1);
  },
  reset() {
    this.state = DEFAULT_STATE();
    this.adapter.save(this.state);
    this.listeners.forEach(fn => fn(this.state));
  },
};
