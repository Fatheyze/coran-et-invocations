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
    return this.state;
  },
  set(patch) {
    Object.assign(this.state, patch, { updatedAt: Date.now() });
    this.adapter.save(this.state);
    this.listeners.forEach(fn => fn(this.state));
  },
  onChange(fn) { this.listeners.push(fn); },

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
