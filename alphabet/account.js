/* Compte email et sauvegarde de la progression (optionnel).
   Sans configuration (config.js vide) : rien ne change, l'app marche sur l'appareil.
   Avec configuration : connexion par code envoyé par email, progression sauvegardée
   dans Supabase, une ligne par compte, protégée par RLS (chacun ne voit que la sienne).
   Voir supabase/README.md pour la mise en place. */

const Account = {
  SDK_URL: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js',
  client: null,
  user: null,
  ready: false,        // vrai une fois la progression du serveur récupérée et fusionnée
  loading: false,
  step: 'email',       // 'email' : saisir l'adresse, 'code' : saisir le code reçu
  pendingEmail: '',
  msg: '',
  pushTimer: null,

  get enabled() {
    const c = window.IQRA_CONFIG || {};
    return !!(c.supabaseUrl && c.supabaseAnonKey);
  },

  _loadSdk() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = this.SDK_URL;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('sdk'));
      document.head.append(s);
    });
  },

  async init() {
    if (!this.enabled) return;
    try {
      await this._loadSdk();
      const c = window.IQRA_CONFIG;
      this.client = window.supabase.createClient(c.supabaseUrl, c.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'iqra.auth' },
      });
      const { data } = await this.client.auth.getSession();
      if (data.session) await this._signedIn(data.session.user);
      this.client.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT') this._signedOut();
      });
    } catch (e) {
      this.msg = 'Compte indisponible pour le moment (pas de connexion ?). L\'app marche quand même.';
      this._changed();
    }
  },

  // Étape 1 : envoyer le code à l'adresse email
  async sendCode(email) {
    email = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { this.msg = 'Cette adresse ne semble pas valide.'; return this._changed(); }
    this.loading = true; this.msg = ''; this._changed();
    const { error } = await this.client.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    this.loading = false;
    if (error) { this.msg = 'Impossible d\'envoyer le code. Réessaie dans un moment.'; }
    else { this.pendingEmail = email; this.step = 'code'; this.msg = 'Code envoyé à ' + email + '. Regarde aussi les spams.'; }
    this._changed();
  },

  // Étape 2 : valider le code reçu
  async verifyCode(code) {
    code = String(code || '').replace(/\s/g, '');
    if (!/^\d{6,8}$/.test(code)) { this.msg = 'Le code contient 6 chiffres.'; return this._changed(); }
    this.loading = true; this.msg = ''; this._changed();
    const { data, error } = await this.client.auth.verifyOtp({ email: this.pendingEmail, token: code, type: 'email' });
    this.loading = false;
    if (error || !data.session) { this.msg = 'Code incorrect ou expiré. Réessaie ou demande un nouveau code.'; return this._changed(); }
    await this._signedIn(data.session.user);
  },

  async signOut() {
    this.loading = true; this._changed();
    await this.client.auth.signOut();
    this._signedOut();
  },

  // Supprime le compte et toute la progression sur le serveur (et sur cet appareil)
  async deleteAccount() {
    this.loading = true; this.msg = ''; this._changed();
    const { error } = await this.client.rpc('delete_my_account');
    if (error) { this.loading = false; this.msg = 'Suppression impossible pour le moment. Réessaie.'; return this._changed(); }
    await this.client.auth.signOut();
    this._signedOut();
    this.msg = 'Ton compte et ta progression en ligne ont été supprimés.';
    this._changed();
  },

  async _signedIn(user) {
    this.user = user;
    this.step = 'email'; this.msg = ''; this.loading = true; this._changed();
    try {
      const { data, error } = await this.client.from('progress').select('state').maybeSingle();
      if (error) throw error;
      // Fusion : rien n'est perdu, on garde le meilleur des deux (appareil et serveur)
      if (data && data.state) Store.merge(data.state);
      this.ready = true;
      await this.push(Store.state);
      Store.adapter = RemoteAdapter;
    } catch (e) {
      this.msg = 'Progression non récupérée (pas de connexion ?). Elle sera sauvegardée dès que possible.';
      this.ready = false;
    }
    this.loading = false;
    this._changed();
  },

  _signedOut() {
    this.user = null; this.ready = false; this.loading = false;
    this.step = 'email';
    clearTimeout(this.pushTimer);
    Store.adapter = LocalAdapter;
    // Le téléphone ou l'ordinateur partagé ne garde pas la progression de la personne partie
    Store.state = DEFAULT_STATE();
    LocalAdapter.save(Store.state);
    this._changed();
  },

  // Quand l'app revient au premier plan : récupère ce que l'autre appareil a sauvegardé
  async refresh() {
    if (!this.user || !this.ready) return;
    try {
      const { data, error } = await this.client.from('progress').select('state').maybeSingle();
      if (error) throw error;
      if (data && data.state) { Store.merge(data.state); this._changed(); }
    } catch (e) { /* hors ligne : on réessaiera au prochain retour */ }
  },

  // Appelé à chaque sauvegarde locale quand un compte est connecté
  queue(state) {
    if (!this.user || !this.ready) return;
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.push(state), 1200);
  },

  async push(state) {
    if (!this.client || !this.user) return;
    const row = { state: JSON.parse(JSON.stringify(state)), updated_at: new Date().toISOString() };
    try {
      const { error } = await this.client.from('progress').upsert(row, { onConflict: 'user_id' });
      if (error) throw error;
    } catch (e) {
      // Hors ligne : la progression reste sur l'appareil et repartira à la prochaine sauvegarde
      setTimeout(() => { if (this.user && this.ready) this.queue(Store.state); }, 15000);
    }
  },

  _changed() { window.dispatchEvent(new Event('account-change')); },
};

// Adaptateur de Store quand un compte est connecté : local d'abord, puis serveur
const RemoteAdapter = {
  load() { return LocalAdapter.load(); },
  save(state) {
    LocalAdapter.save(state);
    Account.queue(state);
  },
};
