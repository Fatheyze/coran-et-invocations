/* Son : voix arabe du téléphone ou de l'ordinateur (speechSynthesis).
   Pour remplacer un son par un vrai enregistrement, ajoute une entrée dans
   AUDIO_FILES : clé = texte arabe exact, valeur = chemin du fichier
   (ex. 'بَ': 'audio/ba.mp3'). Le fichier passe alors avant la voix de synthèse. */

const AUDIO_FILES = {};

const Sound = {
  voice: null,
  voicesLoaded: false,
  unlocked: false,
  muted: false,
  ctx: null,
  onStatus: null, // callback(status) : 'ok' | 'locked' | 'novoice' | 'unsupported'

  init() {
    if (!('speechSynthesis' in window)) { this.status('unsupported'); return; }
    const load = () => {
      const voices = speechSynthesis.getVoices();
      if (!voices.length) return;
      this.voicesLoaded = true;
      const ar = voices.filter(v => /^ar/i.test(v.lang));
      this.voice = ar.find(v => /ar[-_]SA/i.test(v.lang) && /premium|enhanced|amélioré/i.test(v.name))
        || ar.find(v => /ar[-_]SA/i.test(v.lang)) || ar[0] || null;
      this.refresh();
    };
    load();
    speechSynthesis.onvoiceschanged = load;
    setTimeout(load, 600);
    setTimeout(() => { this.voicesLoaded = true; load(); this.refresh(); }, 2500);
    this.refresh();
  },

  refresh() {
    if (!('speechSynthesis' in window)) return this.status('unsupported');
    if (!this.unlocked) return this.status('locked');
    if (this.voicesLoaded && !this.voice) return this.status('novoice');
    this.status('ok');
  },
  status(s) { this.current = s; if (this.onStatus) this.onStatus(s); },

  // À appeler dans un geste de l'utilisateur (obligatoire sur iPhone)
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0; if (this.voice) u.voice = this.voice; u.lang = 'ar-SA';
      speechSynthesis.speak(u);
    } catch (e) {}
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
    this.refresh();
  },

  stop() {
    try { speechSynthesis.cancel(); } catch (e) {}
    if (this._audio) { this._audio.pause(); this._audio = null; }
  },

  // Prononce un texte arabe. Renvoie une promesse résolue à la fin.
  say(text, opts = {}) {
    this.unlock();
    if (this.muted || !text) return Promise.resolve();
    const file = AUDIO_FILES[text];
    if (file) return this.playFile(file);
    if (!('speechSynthesis' in window)) return Promise.resolve();
    return new Promise(resolve => {
      try { speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-SA';
      if (this.voice) u.voice = this.voice;
      u.rate = opts.rate || 0.75;
      u.pitch = 1;
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      u.onend = finish; u.onerror = finish;
      // filet de sécurité si onend ne se déclenche pas (Safari)
      setTimeout(finish, 900 + text.length * 260 / (u.rate || 1));
      setTimeout(() => speechSynthesis.speak(u), 40);
    });
  },

  playFile(src) {
    return new Promise(resolve => {
      this.stop();
      const a = new Audio(src);
      this._audio = a;
      a.onended = resolve; a.onerror = resolve;
      a.play().catch(resolve);
    });
  },

  // Petits effets sonores (bonne / mauvaise réponse, clic)
  fx(kind) {
    if (this.muted) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const ctx = this.ctx;
      const notes = {
        good: [[660, 0], [880, 0.09], [1175, 0.18]],
        bad: [[220, 0], [180, 0.12]],
        pop: [[520, 0]],
        win: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [1319, 0.5]],
      }[kind] || [];
      notes.forEach(([f, t]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine';
        o.frequency.value = f;
        const start = ctx.currentTime + t;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + (kind === 'pop' ? 0.08 : 0.22));
        o.connect(g); g.connect(ctx.destination);
        o.start(start); o.stop(start + 0.3);
      });
    } catch (e) {}
  },
};
