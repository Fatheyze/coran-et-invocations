/* Son : voix arabe du téléphone ou de l'ordinateur (speechSynthesis).
   Pour remplacer un son par un vrai enregistrement, ajoute une entrée dans
   AUDIO_FILES : clé = texte arabe exact, valeur = chemin du fichier
   (ex. 'بَ': 'audio/ba.mp3'). Le fichier passe alors avant la voix de synthèse. */

const AUDIO_FILES = {
  "بِسْمِ": "audio/029.mp3",
  "اللَّهِ": "audio/030.mp3",
  "الرَّحْمَٰنِ": "audio/031.mp3",
  "الرَّحِيمِ": "audio/032.mp3",
  "الْحَمْدُ": "audio/033.mp3",
  "رَبِّ": "audio/034.mp3",
  "الْعَالَمِينَ": "audio/035.mp3",
  "مَالِكِ": "audio/036.mp3",
  "يَوْمِ": "audio/037.mp3",
  "الدِّينِ": "audio/038.mp3",
  "نَعْبُدُ": "audio/039.mp3",
  "نَسْتَعِينُ": "audio/040.mp3",
  "الصِّرَاطَ": "audio/041.mp3",
  "قُلْ": "audio/042.mp3",
  "هُوَ": "audio/043.mp3",
  "أَحَدٌ": "audio/044.mp3",
  "كِتَابٌ": "audio/045.mp3",
  "عَلِيمٌ": "audio/046.mp3",
  "غَفُورٌ": "audio/047.mp3",
  "سَمِيعٌ": "audio/048.mp3",
  "النَّاسِ": "audio/049.mp3",
  "الْفَلَقِ": "audio/050.mp3",
  "بِنْتٌ صَغِيرَةٌ تَقْرَأُ كِتَابًا": "audio/051.mp3",
  "هٰذَا بَيْتٌ كَبِيرٌ": "audio/052.mp3",
  "هٰذِهِ سَيَّارَةٌ جَدِيدَةٌ": "audio/053.mp3",
  "الْوَلَدُ فِي الْبَيْتِ": "audio/054.mp3",
  "أَنَا طَالِبٌ وَأَنْتَ مُعَلِّمٌ": "audio/055.mp3",
  "الْقِطُّ تَحْتَ الطَّاوِلَةِ": "audio/056.mp3",
  "عِنْدِي أَخٌ وَأُخْتٌ": "audio/057.mp3",
  "الْبَابُ مَفْتُوحٌ": "audio/058.mp3",
  "الْمَاءُ بَارِدٌ": "audio/059.mp3",
  "السَّمَاءُ زَرْقَاءُ": "audio/060.mp3",
  "الشَّمْسُ كَبِيرَةٌ": "audio/061.mp3",
  "الْوَرْدَةُ جَمِيلَةٌ": "audio/062.mp3",
  "هٰذَا قَلَمِي": "audio/063.mp3",
  "أَبِي طَبِيبٌ": "audio/064.mp3",
  "هِيَ مُعَلِّمَةٌ": "audio/065.mp3",
  "تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ": "audio/066.mp3",
  "ذٰلِكَ رَجُلٌ طَوِيلٌ": "audio/067.mp3",
  "مَا هٰذَا هٰذَا كِتَابٌ": "audio/068.mp3",
  "مَنْ هٰذَا هٰذَا أَخِي": "audio/069.mp3",
  "أَيْنَ الْقَلَمُ الْقَلَمُ تَحْتَ الْكِتَابِ": "audio/070.mp3",
  "الْكِتَابُ فِي الْحَقِيبَةِ": "audio/071.mp3",
  "بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ": "audio/072.mp3",
  "هَلْ عِنْدَكَ قِطٌّ": "audio/073.mp3",
  "نَعَمْ عِنْدِي قِطَّةٌ صَغِيرَةٌ": "audio/074.mp3",
  "كَمْ أَخًا عِنْدَكَ": "audio/075.mp3",
  "كَيْفَ حَالُكَ": "audio/076.mp3",
  "مَتَى تَذْهَبُ إِلَى الْمَسْجِدِ": "audio/077.mp3",
  "ذَهَبَتِ الْبِنْتُ إِلَى الْمَدْرَسَةِ": "audio/078.mp3",
  "يَشْرَبُ الطِّفْلُ الْحَلِيبَ": "audio/079.mp3",
  "أَكْتُبُ رِسَالَةً إِلَى أُمِّي": "audio/080.mp3",
  "نَحْنُ نَلْعَبُ فِي الْحَدِيقَةِ": "audio/081.mp3",
  "فَتَحَ الْمُعَلِّمُ الْبَابَ": "audio/082.mp3",
  "كِتَابُ الطَّالِبِ عَلَى الْمَكْتَبِ": "audio/083.mp3",
  "مَا شَرِبْتُ الْقَهْوَةَ": "audio/084.mp3",
  "كَتَبَ الطَّالِبُ الدَّرْسَ": "audio/085.mp3",
  "شَرِبَتْ فَاطِمَةُ الْعَصِيرَ": "audio/086.mp3",
  "دَخَلْتُ الْبَيْتَ": "audio/087.mp3",
  "هَلْ فَتَحْتَ النَّافِذَةَ": "audio/088.mp3",
  "خَرَجَ الْأَوْلَادُ مِنَ الْمَدْرَسَةِ": "audio/089.mp3",
  "يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ": "audio/090.mp3",
  "تَغْسِلُ أُمِّي الصُّحُونَ": "audio/091.mp3",
  "أَنْتِ تَدْرُسِينَ الْعَرَبِيَّةَ": "audio/092.mp3",
  "سَمِعْنَا الْأَذَانَ": "audio/093.mp3",
  "مَا ذَهَبَ أَخِي إِلَى السُّوقِ": "audio/094.mp3",
  "هَلْ تَسْكُنُ فِي مَدِينَةٍ كَبِيرَةٍ": "audio/095.mp3",
  "الْمُسْلِمُونَ يُصَلُّونَ فِي الْمَسْجِدِ": "audio/096.mp3",
  "فِي الْبَيْتِ غُرْفَتَانِ": "audio/097.mp3",
  "اِشْرَبِ الْمَاءَ يَا أَحْمَدُ": "audio/098.mp3",
  "الطَّالِبَانِ فِي الْفَصْلِ": "audio/099.mp3",
  "هُمْ يَكْتُبُونَ الدَّرْسَ": "audio/100.mp3",
  "أَنْتُمْ ذَهَبْتُمْ إِلَى مَكَّةَ": "audio/101.mp3",
  "الْمُعَلِّمَاتُ مُجْتَهِدَاتٌ": "audio/102.mp3",
  "بَابُ الْبَيْتِ كَبِيرٌ": "audio/103.mp3",
  "سَيَّارَةُ أَبِي جَدِيدَةٌ": "audio/104.mp3",
  "الْوَلَدُ الصَّغِيرُ يَشْرَبُ الْحَلِيبَ": "audio/105.mp3",
  "لَا تَلْعَبْ فِي الشَّارِعِ": "audio/106.mp3",
  "الْمُسْلِمَاتُ صَائِمَاتٌ فِي رَمَضَانَ": "audio/107.mp3",
  "بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ": "audio/108.mp3",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ": "audio/109.mp3",
  "قُلْ هُوَ اللَّهُ أَحَدٌ": "audio/110.mp3",
  "اللَّهُ الصَّمَدُ": "audio/111.mp3",
  "رَبِّ زِدْنِي عِلْمًا": "audio/112.mp3",
  "وَاللَّهُ عَلِيمٌ حَكِيمٌ": "audio/113.mp3",
  "مَالِكِ يَوْمِ الدِّينِ": "audio/114.mp3",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ": "audio/115.mp3",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ": "audio/116.mp3",
  "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ": "audio/117.mp3",
  "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ": "audio/118.mp3",
  "فَصَلِّ لِرَبِّكَ وَانْحَرْ": "audio/119.mp3",
  "لَمْ يَلِدْ وَلَمْ يُولَدْ": "audio/120.mp3",
  "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ": "audio/121.mp3",
  "قُلْ أَعُوذُ بِرَبِّ النَّاسِ": "audio/122.mp3",
  "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ": "audio/123.mp3",
  "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ": "audio/124.mp3",
};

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
