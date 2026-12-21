/* Iqra · Phrases à décoder : une phrase en arabe, on touche chaque mot pour le comprendre.

   Pour ajouter une phrase : copie un bloc { id, ar, fr, mots } dans le bon groupe.
   - id    : unique et définitif (il sert à garder la progression).
   - illu  : l'illustration de la phrase (un à trois emoji), montrée en haut de la phrase et dans la liste.
   - fr    : la traduction. Entre crochets, le morceau qui traduit un mot : [texte|n]
             où n est la place du mot dans « mots » (0 = le premier mot arabe, à droite).
   - astuce: (facultatif) une remarque affichée quand la phrase est comprise.
   - mots  : les mots dans l'ordre de lecture arabe. Chaque mot a :
       ar    le mot tel qu'il est dans la phrase (voyellé)
       tr    la phonétique (mêmes règles que vocab-data.js)
       fr    le sens dans la phrase (affiché sous le mot)
       k     'v' vocabulaire, 'g' grammaire, 'c' conjugaison
       img   (vocabulaire) emoji de la carte ; base : la forme du dictionnaire si elle diffère
       note  (facultatif) petite explication
     Pour 'g' et 'c' :
       regle  le titre de la règle (« Le féminin »)
       mot    (facultatif) [arabe, sens, emoji] : le mot de base montré d'abord, comme une carte de vocabulaire
       de, a  (facultatif) [arabe, sens] : la transformation montrée avec une flèche (de → a)
       lecon  (facultatif) numéro de la leçon de grammaire liée, ou 'conj' pour l'atelier de conjugaison */

const PHR_GROUPS = [
  {
    id: 'bases', titre: 'Premières phrases', emoji: '🌱', color: '#2F6BDE',
    phrases: [
      {
        id: 'fille-lit', illu: '👧📖', ar: 'بِنْتٌ صَغِيرَةٌ تَقْرَأُ كِتَابًا', fr: 'Une [petite|1] [fille|0] [lit|2] [un livre|3].',
        mots: [
          { ar: 'بِنْتٌ', tr: 'bintoun', fr: 'une fille', k: 'v', img: '👧', base: 'بِنْت' },
          { ar: 'صَغِيرَةٌ', tr: 'ṣaghîratoun', fr: 'petite', k: 'g', regle: 'Le féminin', mot: ['صَغِير', 'petit', '🐭'], de: ['صَغِير', 'petit'], a: ['صَغِيرَة', 'petite'], note: 'La fille est au féminin, alors l’adjectif aussi : on ajoute ة (ta marbouta).', lecon: 3 },
          { ar: 'تَقْرَأُ', tr: 'taqra’ou', fr: 'lit', k: 'c', regle: 'La personne', mot: ['قَرَأَ', 'lire', '📚'], de: ['يَقْرَأُ', 'il lit'], a: ['تَقْرَأُ', 'elle lit'], note: 'Au présent, la première lettre dit qui agit : ي = il, ت = elle.', lecon: 'conj' },
          { ar: 'كِتَابًا', tr: 'kitâban', fr: 'un livre', k: 'v', img: '📕', base: 'كِتَاب', note: 'La fin « -an » montre que c’est ce qu’on lit (le complément).' },
        ],
      },
      {
        id: 'grande-maison', illu: '🏠✨', ar: 'هٰذَا بَيْتٌ كَبِيرٌ', fr: '[C’est|0] [une grande|2] [maison|1].',
        astuce: 'Pas de verbe « être » en arabe au présent : « ceci maison grande » suffit.',
        mots: [
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'c’est, ceci', k: 'g', regle: 'Le démonstratif', note: 'هٰذَا veut dire « ceci, c’est », devant un nom masculin.', lecon: 4 },
          { ar: 'بَيْتٌ', tr: 'baytoun', fr: 'une maison', k: 'v', img: '🏠', base: 'بَيْت', note: 'En arabe, « maison » est un mot masculin.' },
          { ar: 'كَبِيرٌ', tr: 'kabîroun', fr: 'grand', k: 'v', img: '🐘', base: 'كَبِير', note: 'L’adjectif se met après le nom.' },
        ],
      },
      {
        id: 'voiture-neuve', illu: '🚗✨', ar: 'هٰذِهِ سَيَّارَةٌ جَدِيدَةٌ', fr: '[C’est|0] [une voiture|1] [neuve|2].',
        mots: [
          { ar: 'هٰذِهِ', tr: 'hâdhihi', fr: 'c’est, ceci', k: 'g', regle: 'Le démonstratif féminin', de: ['هٰذَا', 'ceci (masculin)'], a: ['هٰذِهِ', 'ceci (féminin)'], note: 'سَيَّارَة finit par ة : elle est féminine, alors on dit هٰذِهِ.', lecon: 4 },
          { ar: 'سَيَّارَةٌ', tr: 'sayyâratoun', fr: 'une voiture', k: 'v', img: '🚗', base: 'سَيَّارَة' },
          { ar: 'جَدِيدَةٌ', tr: 'djadîdatoun', fr: 'neuve', k: 'g', regle: 'Le féminin', mot: ['جَدِيد', 'neuf, nouveau', '✨'], de: ['جَدِيد', 'neuf'], a: ['جَدِيدَة', 'neuve'], note: 'La voiture est féminine : l’adjectif prend ة lui aussi.', lecon: 7 },
        ],
      },
      {
        id: 'garcon-maison', illu: '👦🏠', ar: 'الْوَلَدُ فِي الْبَيْتِ', fr: '[Le garçon|0] est [dans|1] [la maison|2].',
        astuce: 'Encore une phrase sans verbe : le « est » français n’a pas de mot en arabe.',
        mots: [
          { ar: 'الْوَلَدُ', tr: 'al-waladou', fr: 'le garçon', k: 'g', regle: 'L’article الْ', mot: ['وَلَد', 'un garçon', '👦'], de: ['وَلَدٌ', 'un garçon'], a: ['الْوَلَدُ', 'le garçon'], note: 'الْ devant un nom veut dire « le, la ». Le « -oun » de la fin (tanwin) disparaît.', lecon: 2 },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans. Le nom qui suit finit en « -i » : الْبَيْتِ.', lecon: 8 },
          { ar: 'الْبَيْتِ', tr: 'al-bayti', fr: 'la maison', k: 'v', img: '🏠', base: 'بَيْت' },
        ],
      },
      {
        id: 'eleve-prof', illu: '🎒🧑‍🏫', ar: 'أَنَا طَالِبٌ وَأَنْتَ مُعَلِّمٌ', fr: '[Je|0] suis [élève|1] [et tu|2] es [professeur|3].',
        mots: [
          { ar: 'أَنَا', tr: 'anâ', fr: 'je, moi', k: 'g', regle: 'Les pronoms', note: 'أَنَا = je, moi.', lecon: 5 },
          { ar: 'طَالِبٌ', tr: 'ṭâliboun', fr: 'un élève', k: 'v', img: '🎒', base: 'طَالِب' },
          { ar: 'وَأَنْتَ', tr: 'wa-anta', fr: 'et toi', k: 'g', regle: 'Les pronoms', de: ['أَنْتَ', 'tu, toi'], a: ['وَأَنْتَ', 'et toi'], note: 'وَ veut dire « et ». Il se colle toujours au mot qui suit.', lecon: 5 },
          { ar: 'مُعَلِّمٌ', tr: 'mou‘allimoun', fr: 'un professeur', k: 'v', img: '🧑‍🏫', base: 'مُعَلِّم' },
        ],
      },
      {
        id: 'chat-table', illu: '🐱🪑', ar: 'الْقِطُّ تَحْتَ الطَّاوِلَةِ', fr: '[Le chat|0] est [sous|1] [la table|2].',
        mots: [
          { ar: 'الْقِطُّ', tr: 'al-qiṭṭou', fr: 'le chat', k: 'v', img: '🐱', base: 'قِطّ' },
          { ar: 'تَحْتَ', tr: 'taḥta', fr: 'sous', k: 'g', regle: 'Les prépositions', note: 'تَحْتَ = sous. Son contraire : فَوْقَ = au-dessus.', lecon: 8 },
          { ar: 'الطَّاوِلَةِ', tr: 'aṭ-ṭâwilati', fr: 'la table', k: 'v', img: '🪑', base: 'طَاوِلَة', note: 'Devant ط, le ل de الْ ne se prononce pas : on dit « aṭ-ṭâwila » (lettre solaire).' },
        ],
      },
      {
        id: 'frere-soeur', illu: '👦👧', ar: 'عِنْدِي أَخٌ وَأُخْتٌ', fr: '[J’ai|0] [un frère|1] [et une sœur|2].',
        mots: [
          { ar: 'عِنْدِي', tr: '‘indî', fr: 'j’ai', k: 'g', regle: 'Avoir : عِنْدَ', de: ['عِنْدَ', 'chez'], a: ['عِنْدِي', 'chez moi = j’ai'], note: 'L’arabe dit « chez moi un frère » pour « j’ai un frère ». عِنْدَكَ = tu as.', lecon: 9 },
          { ar: 'أَخٌ', tr: 'akhoun', fr: 'un frère', k: 'v', img: '👦', base: 'أَخ' },
          { ar: 'وَأُخْتٌ', tr: 'wa-oukhtoun', fr: 'et une sœur', k: 'v', img: '👧', base: 'أُخْت', note: 'وَ (et) est collé au mot.' },
        ],
      },
      {
        id: 'porte-ouverte', illu: '🚪🔓', ar: 'الْبَابُ مَفْتُوحٌ', fr: '[La porte|0] est [ouverte|1].',
        astuce: 'Deux mots suffisent : le nom avec الْ, puis l’adjectif sans الْ.',
        mots: [
          { ar: 'الْبَابُ', tr: 'al-bâbou', fr: 'la porte', k: 'v', img: '🚪', base: 'بَاب' },
          { ar: 'مَفْتُوحٌ', tr: 'maftoûḥoun', fr: 'ouverte', k: 'v', img: '🔓', base: 'مَفْتُوح', note: 'Même racine que فَتَحَ (ouvrir) : مَفْتُوح = ce qui est ouvert.' },
        ],
      },
      {
        id: 'eau-froide', illu: '💧🧊', ar: 'الْمَاءُ بَارِدٌ', fr: '[L’eau|0] est [froide|1].',
        mots: [
          { ar: 'الْمَاءُ', tr: 'al-mâ’ou', fr: 'l’eau', k: 'v', img: '💧', base: 'مَاء', note: 'En arabe, مَاء est masculin : l’adjectif reste au masculin.' },
          { ar: 'بَارِدٌ', tr: 'bâridoun', fr: 'froide', k: 'v', img: '🧊', base: 'بَارِد', note: 'بَارِد = froid. Son contraire : حَارّ = chaud.' },
        ],
      },
      {
        id: 'ciel-bleu', illu: '🌤️💙', ar: 'السَّمَاءُ زَرْقَاءُ', fr: '[Le ciel|0] est [bleu|1].',
        mots: [
          { ar: 'السَّمَاءُ', tr: 'as-samâ’ou', fr: 'le ciel', k: 'v', img: '🌤️', base: 'سَمَاء', note: 'سَمَاء est féminin en arabe. Et س est une lettre solaire : « as-samâ’ ».' },
          { ar: 'زَرْقَاءُ', tr: 'zarqâ’ou', fr: 'bleu (fém.)', k: 'g', regle: 'Le féminin des couleurs', mot: ['أَزْرَق', 'bleu', '🔵'], de: ['أَزْرَق', 'bleu'], a: ['زَرْقَاء', 'bleue'], note: 'Les couleurs ont un féminin spécial : أَحْمَر → حَمْرَاء, أَزْرَق → زَرْقَاء.', lecon: 3 },
        ],
      },
      {
        id: 'soleil', illu: '☀️', ar: 'الشَّمْسُ كَبِيرَةٌ', fr: '[Le soleil|0] est [grand|1].',
        mots: [
          { ar: 'الشَّمْسُ', tr: 'ach-chamsou', fr: 'le soleil', k: 'v', img: '☀️', base: 'شَمْس', note: 'شَمْس est féminin en arabe, et ش est une lettre solaire : on dit « ach-chams ».' },
          { ar: 'كَبِيرَةٌ', tr: 'kabîratoun', fr: 'grand (fém.)', k: 'g', regle: 'Le féminin', mot: ['كَبِير', 'grand', '🐘'], de: ['كَبِير', 'grand'], a: ['كَبِيرَة', 'grande'], note: 'Le soleil est féminin en arabe, alors l’adjectif prend ة.', lecon: 3 },
        ],
      },
      {
        id: 'rose-belle', illu: '🌹😍', ar: 'الْوَرْدَةُ جَمِيلَةٌ', fr: '[La rose|0] est [belle|1].',
        mots: [
          { ar: 'الْوَرْدَةُ', tr: 'al-wardatou', fr: 'la rose', k: 'v', img: '🌹', base: 'وَرْدَة' },
          { ar: 'جَمِيلَةٌ', tr: 'djamîlatoun', fr: 'belle', k: 'g', regle: 'Le féminin', mot: ['جَمِيل', 'beau', '😍'], de: ['جَمِيل', 'beau'], a: ['جَمِيلَة', 'belle'], note: 'وَرْدَة finit par ة : elle est féminine, l’adjectif aussi.', lecon: 3 },
        ],
      },
      {
        id: 'mon-stylo', illu: '🖊️👆', ar: 'هٰذَا قَلَمِي', fr: '[C’est|0] [mon stylo|1].',
        mots: [
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'c’est, ceci', k: 'g', regle: 'Le démonstratif', note: 'هٰذَا = ceci, c’est (masculin).', lecon: 4 },
          { ar: 'قَلَمِي', tr: 'qalamî', fr: 'mon stylo', k: 'g', regle: 'Les pronoms attachés', mot: ['قَلَم', 'un stylo', '🖊️'], de: ['قَلَم', 'un stylo'], a: ['قَلَمِي', 'mon stylo'], note: 'ـِي collé à la fin = mon, ma.', lecon: 11 },
        ],
      },
      {
        id: 'pere-medecin', illu: '👨‍⚕️🩺', ar: 'أَبِي طَبِيبٌ', fr: '[Mon père|0] est [médecin|1].',
        mots: [
          { ar: 'أَبِي', tr: 'abî', fr: 'mon père', k: 'g', regle: 'Les pronoms attachés', mot: ['أَب', 'un père', '👨'], de: ['أَب', 'un père'], a: ['أَبِي', 'mon père'], note: 'ـِي collé à la fin = mon.', lecon: 11 },
          { ar: 'طَبِيبٌ', tr: 'ṭabîboun', fr: 'médecin', k: 'v', img: '🩺', base: 'طَبِيب' },
        ],
      },
      {
        id: 'elle-prof', illu: '👩‍🏫📚', ar: 'هِيَ مُعَلِّمَةٌ', fr: '[Elle|0] est [professeure|1].',
        mots: [
          { ar: 'هِيَ', tr: 'hiya', fr: 'elle', k: 'g', regle: 'Les pronoms', note: 'هِيَ = elle. هُوَ = il.', lecon: 5 },
          { ar: 'مُعَلِّمَةٌ', tr: 'mou‘allimatoun', fr: 'professeure', k: 'g', regle: 'Le féminin', mot: ['مُعَلِّم', 'un professeur', '🧑‍🏫'], de: ['مُعَلِّم', 'un professeur'], a: ['مُعَلِّمَة', 'une professeure'], note: 'Pour une femme, on ajoute ة au métier.', lecon: 3 },
        ],
      },
      {
        id: 'celle-la-ecole', illu: '👉🏫', ar: 'تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ', fr: '[Celle-là|0], c’est [une grande|2] [école|1].',
        mots: [
          { ar: 'تِلْكَ', tr: 'tilka', fr: 'celle-là', k: 'g', regle: 'Proche ou loin', de: ['هٰذِهِ', 'celle-ci (près)'], a: ['تِلْكَ', 'celle-là (loin)'], note: 'Pour montrer une chose féminine qui est loin, on dit تِلْكَ.', lecon: 4 },
          { ar: 'مَدْرَسَةٌ', tr: 'madrasatoun', fr: 'une école', k: 'v', img: '🏫', base: 'مَدْرَسَة' },
          { ar: 'كَبِيرَةٌ', tr: 'kabîratoun', fr: 'grande', k: 'g', regle: 'L’adjectif', mot: ['كَبِير', 'grand', '🐘'], de: ['كَبِير', 'grand'], a: ['كَبِيرَة', 'grande'], note: 'L’école est féminine : l’adjectif prend ة.', lecon: 7 },
        ],
      },
      {
        id: 'celui-la-homme', illu: '👉👨', ar: 'ذٰلِكَ رَجُلٌ طَوِيلٌ', fr: '[Celui-là|0], c’est [un homme|1] [grand|2].',
        mots: [
          { ar: 'ذٰلِكَ', tr: 'dhâlika', fr: 'celui-là', k: 'g', regle: 'Proche ou loin', de: ['هٰذَا', 'celui-ci (près)'], a: ['ذٰلِكَ', 'celui-là (loin)'], note: 'Pour montrer une chose masculine qui est loin, on dit ذٰلِكَ.', lecon: 4 },
          { ar: 'رَجُلٌ', tr: 'radjouloun', fr: 'un homme', k: 'v', img: '👨', base: 'رَجُل' },
          { ar: 'طَوِيلٌ', tr: 'ṭawîloun', fr: 'grand (de taille)', k: 'v', img: '🦒', base: 'طَوِيل', note: 'طَوِيل = long, grand de taille. Son contraire : قَصِير = court, petit.' },
        ],
      },
    ],
  },
  {
    id: 'questions', titre: 'Questions, lieux et « avoir »', emoji: '❓', color: '#8A4FD8',
    phrases: [
      {
        id: 'quest-ce', illu: '❓📕', ar: 'مَا هٰذَا؟ هٰذَا كِتَابٌ', fr: '[Qu’est-ce que|0] [c’est|1] ? [C’est|2] [un livre|3].',
        mots: [
          { ar: 'مَا', tr: 'mâ', fr: 'qu’est-ce que', k: 'g', regle: 'Les questions', note: 'مَا = quoi, qu’est-ce que (pour une chose).', lecon: 10 },
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'ceci', k: 'g', regle: 'Le démonstratif', note: 'هٰذَا = ceci, c’est.', lecon: 4 },
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'c’est', k: 'g', regle: 'Le démonstratif', note: 'Dans la réponse, on reprend هٰذَا.', lecon: 4 },
          { ar: 'كِتَابٌ', tr: 'kitâboun', fr: 'un livre', k: 'v', img: '📕', base: 'كِتَاب' },
        ],
      },
      {
        id: 'qui-est-ce', illu: '❓👦', ar: 'مَنْ هٰذَا؟ هٰذَا أَخِي', fr: '[Qui|0] [est-ce|1] ? [C’est|2] [mon frère|3].',
        mots: [
          { ar: 'مَنْ', tr: 'man', fr: 'qui', k: 'g', regle: 'Les questions', note: 'مَنْ = qui (pour une personne). مَا = quoi (pour une chose).', lecon: 10 },
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'celui-ci', k: 'g', regle: 'Le démonstratif', note: 'هٰذَا sert aussi pour une personne.', lecon: 4 },
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'c’est', k: 'g', regle: 'Le démonstratif', note: 'Dans la réponse, on reprend هٰذَا.', lecon: 4 },
          { ar: 'أَخِي', tr: 'akhî', fr: 'mon frère', k: 'g', regle: 'Les pronoms attachés', mot: ['أَخ', 'un frère', '👦'], de: ['أَخ', 'un frère'], a: ['أَخِي', 'mon frère'], note: 'ـِي collé à la fin = mon.', lecon: 11 },
        ],
      },
      {
        id: 'ou-stylo', illu: '❓🖊️📕', ar: 'أَيْنَ الْقَلَمُ؟ الْقَلَمُ تَحْتَ الْكِتَابِ', fr: '[Où est|0] [le stylo|1] ? [Le stylo|2] est [sous|3] [le livre|4].',
        mots: [
          { ar: 'أَيْنَ', tr: 'ayna', fr: 'où', k: 'g', regle: 'Les questions', note: 'أَيْنَ = où.', lecon: 10 },
          { ar: 'الْقَلَمُ', tr: 'al-qalamou', fr: 'le stylo', k: 'v', img: '🖊️', base: 'قَلَم' },
          { ar: 'الْقَلَمُ', tr: 'al-qalamou', fr: 'le stylo', k: 'v', img: '🖊️', base: 'قَلَم' },
          { ar: 'تَحْتَ', tr: 'taḥta', fr: 'sous', k: 'g', regle: 'Les prépositions', note: 'تَحْتَ = sous.', lecon: 8 },
          { ar: 'الْكِتَابِ', tr: 'al-kitâbi', fr: 'le livre', k: 'v', img: '📕', base: 'كِتَاب', note: 'Après تَحْتَ, le nom finit en « -i ».' },
        ],
      },
      {
        id: 'livre-sac', illu: '📕🎒', ar: 'الْكِتَابُ فِي الْحَقِيبَةِ', fr: '[Le livre|0] est [dans|1] [le sac|2].',
        mots: [
          { ar: 'الْكِتَابُ', tr: 'al-kitâbou', fr: 'le livre', k: 'v', img: '📕', base: 'كِتَاب' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْحَقِيبَةِ', tr: 'al-ḥaqîbati', fr: 'le sac', k: 'v', img: '🎒', base: 'حَقِيبَة' },
        ],
      },
      {
        id: 'maison-proche', illu: '🏠📍🕌', ar: 'بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ', fr: '[Ma maison|0] est [près|1] [de|2] [la mosquée|3].',
        mots: [
          { ar: 'بَيْتِي', tr: 'baytî', fr: 'ma maison', k: 'g', regle: 'Les pronoms attachés', mot: ['بَيْت', 'une maison', '🏠'], de: ['بَيْت', 'une maison'], a: ['بَيْتِي', 'ma maison'], note: 'ـِي collé à la fin = ma.', lecon: 11 },
          { ar: 'قَرِيبٌ', tr: 'qarîboun', fr: 'proche', k: 'v', img: '📍', base: 'قَرِيب', note: 'قَرِيب = proche. Son contraire : بَعِيد = loin.' },
          { ar: 'مِنَ', tr: 'mina', fr: 'de', k: 'g', regle: 'Les prépositions', note: 'مِنْ = de. Devant الْ, on dit مِنَ pour lier les mots.', lecon: 8 },
          { ar: 'الْمَسْجِدِ', tr: 'al-masdjidi', fr: 'la mosquée', k: 'v', img: '🕌', base: 'مَسْجِد' },
        ],
      },
      {
        id: 'as-tu-chat', illu: '❓🐱', ar: 'هَلْ عِنْدَكَ قِطٌّ؟', fr: '[Est-ce que|0] [tu as|1] [un chat|2] ?',
        mots: [
          { ar: 'هَلْ', tr: 'hal', fr: 'est-ce que', k: 'g', regle: 'Les questions', note: 'هَلْ = est-ce que (réponse oui ou non).', lecon: 10 },
          { ar: 'عِنْدَكَ', tr: '‘indaka', fr: 'tu as', k: 'g', regle: 'Avoir : عِنْدَ', de: ['عِنْدِي', 'j’ai'], a: ['عِنْدَكَ', 'tu as'], note: 'ـكَ = toi (à un homme). À une femme : عِنْدَكِ.', lecon: 9 },
          { ar: 'قِطٌّ', tr: 'qiṭṭoun', fr: 'un chat', k: 'v', img: '🐱', base: 'قِطّ' },
        ],
      },
      {
        id: 'oui-chatte', illu: '✅🐈', ar: 'نَعَمْ، عِنْدِي قِطَّةٌ صَغِيرَةٌ', fr: '[Oui|0], [j’ai|1] [une petite|3] [chatte|2].',
        mots: [
          { ar: 'نَعَمْ', tr: 'na‘am', fr: 'oui', k: 'v', img: '✅', note: 'نَعَمْ = oui. Non : لَا.' },
          { ar: 'عِنْدِي', tr: '‘indî', fr: 'j’ai', k: 'g', regle: 'Avoir : عِنْدَ', note: 'عِنْدِي = chez moi, donc « j’ai ».', lecon: 9 },
          { ar: 'قِطَّةٌ', tr: 'qiṭṭatoun', fr: 'une chatte', k: 'g', regle: 'Le féminin', mot: ['قِطّ', 'un chat', '🐱'], de: ['قِطّ', 'un chat'], a: ['قِطَّة', 'une chatte'], note: 'Pour un animal femelle, on ajoute ة.', lecon: 3 },
          { ar: 'صَغِيرَةٌ', tr: 'ṣaghîratoun', fr: 'petite', k: 'g', regle: 'L’adjectif', mot: ['صَغِير', 'petit', '🐭'], de: ['صَغِير', 'petit'], a: ['صَغِيرَة', 'petite'], note: 'L’adjectif suit le nom et prend ة comme lui.', lecon: 7 },
        ],
      },
      {
        id: 'combien-freres', illu: '🔢👦👦', ar: 'كَمْ أَخًا عِنْدَكَ؟', fr: '[Combien de|0] [frères|1] [as-tu|2] ?',
        mots: [
          { ar: 'كَمْ', tr: 'kam', fr: 'combien', k: 'g', regle: 'Les questions', note: 'كَمْ = combien.', lecon: 10 },
          { ar: 'أَخًا', tr: 'akhan', fr: 'frères', k: 'v', img: '👦', base: 'أَخ', note: 'Après كَمْ, le nom reste au singulier et finit en « -an ».' },
          { ar: 'عِنْدَكَ', tr: '‘indaka', fr: 'tu as', k: 'g', regle: 'Avoir : عِنْدَ', note: 'عِنْدَكَ = chez toi, donc « tu as ».', lecon: 9 },
        ],
      },
      {
        id: 'comment-vas', illu: '👋🙂', ar: 'كَيْفَ حَالُكَ؟', fr: '[Comment|0] [vas-tu|1] ?',
        astuce: 'Mot à mot : « comment (est) ton état ? ». On répond : الْحَمْدُ لِلَّهِ.',
        mots: [
          { ar: 'كَيْفَ', tr: 'kayfa', fr: 'comment', k: 'g', regle: 'Les questions', note: 'كَيْفَ = comment.', lecon: 10 },
          { ar: 'حَالُكَ', tr: 'ḥâlouka', fr: 'ton état', k: 'g', regle: 'Les pronoms attachés', mot: ['حَال', 'un état', '🙂'], de: ['حَال', 'un état'], a: ['حَالُكَ', 'ton état'], note: 'ـكَ collé à la fin = ton (à un homme).', lecon: 11 },
        ],
      },
      {
        id: 'quand-mosquee', illu: '🕰️🕌', ar: 'مَتَى تَذْهَبُ إِلَى الْمَسْجِدِ؟', fr: '[Quand|0] [vas-tu|1] [à|2] [la mosquée|3] ?',
        mots: [
          { ar: 'مَتَى', tr: 'matâ', fr: 'quand', k: 'g', regle: 'Les questions', note: 'مَتَى = quand.', lecon: 10 },
          { ar: 'تَذْهَبُ', tr: 'tadh-habou', fr: 'tu vas', k: 'c', regle: 'La personne', mot: ['ذَهَبَ', 'aller', '🚶'], de: ['يَذْهَبُ', 'il va'], a: ['تَذْهَبُ', 'tu vas'], note: 'ت au début = tu (ou elle).', lecon: 'conj' },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à, vers', k: 'g', regle: 'Les prépositions', note: 'إِلَى = vers, à.', lecon: 8 },
          { ar: 'الْمَسْجِدِ', tr: 'al-masdjidi', fr: 'la mosquée', k: 'v', img: '🕌', base: 'مَسْجِد' },
        ],
      },
    ],
  },
  {
    id: 'verbes', titre: 'Avec des verbes', emoji: '🏃', color: '#E2672C',
    phrases: [
      {
        id: 'fille-ecole', illu: '👧🚶🏫', ar: 'ذَهَبَتِ الْبِنْتُ إِلَى الْمَدْرَسَةِ', fr: '[La fille|1] [est allée|0] [à|2] [l’école|3].',
        astuce: 'Dans la phrase verbale, le verbe vient en premier.',
        mots: [
          { ar: 'ذَهَبَتِ', tr: 'dhahabati', fr: 'est allée', k: 'c', regle: 'Le passé · il ou elle', mot: ['ذَهَبَ', 'aller', '🚶'], de: ['ذَهَبَ', 'il est allé'], a: ['ذَهَبَتْ', 'elle est allée'], note: 'ـَتْ à la fin = elle. Devant الْ, on dit « -ti » pour lier les mots.', lecon: 13 },
          { ar: 'الْبِنْتُ', tr: 'al-bintou', fr: 'la fille', k: 'v', img: '👧', base: 'بِنْت' },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à, vers', k: 'g', regle: 'Les prépositions', note: 'إِلَى = vers, à (pour aller quelque part).', lecon: 8 },
          { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', fr: 'l’école', k: 'v', img: '🏫', base: 'مَدْرَسَة' },
        ],
      },
      {
        id: 'enfant-lait', illu: '👶🥛', ar: 'يَشْرَبُ الطِّفْلُ الْحَلِيبَ', fr: '[L’enfant|1] [boit|0] [le lait|2].',
        mots: [
          { ar: 'يَشْرَبُ', tr: 'yachrabou', fr: 'boit', k: 'c', regle: 'Le présent', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['يَشْرَبُ', 'il boit'], note: 'Au présent, on ajoute une lettre devant : ي pour « il ».', lecon: 'conj' },
          { ar: 'الطِّفْلُ', tr: 'aṭ-ṭiflou', fr: 'l’enfant', k: 'v', img: '👶', base: 'طِفْل' },
          { ar: 'الْحَلِيبَ', tr: 'al-ḥalîba', fr: 'le lait', k: 'v', img: '🥛', base: 'حَلِيب', note: 'La fin « -a » : c’est ce qui est bu (le complément).' },
        ],
      },
      {
        id: 'lettre-mere', illu: '✍️✉️👩', ar: 'أَكْتُبُ رِسَالَةً إِلَى أُمِّي', fr: '[J’écris|0] [une lettre|1] [à|2] [ma mère|3].',
        mots: [
          { ar: 'أَكْتُبُ', tr: 'aktoubou', fr: 'j’écris', k: 'c', regle: 'La personne', mot: ['كَتَبَ', 'écrire', '✍️'], de: ['يَكْتُبُ', 'il écrit'], a: ['أَكْتُبُ', 'j’écris'], note: 'Au présent, أ au début = je.', lecon: 'conj' },
          { ar: 'رِسَالَةً', tr: 'risâlatan', fr: 'une lettre', k: 'v', img: '✉️', base: 'رِسَالَة' },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à', k: 'g', regle: 'Les prépositions', note: 'إِلَى = à, vers.', lecon: 8 },
          { ar: 'أُمِّي', tr: 'oummî', fr: 'ma mère', k: 'g', regle: 'Les pronoms attachés', mot: ['أُمّ', 'une mère', '👩'], de: ['أُمّ', 'une mère'], a: ['أُمِّي', 'ma mère'], note: 'ـِي collé à la fin d’un nom = mon, ma.', lecon: 11 },
        ],
      },
      {
        id: 'jouer-jardin', illu: '⚽🌳', ar: 'نَحْنُ نَلْعَبُ فِي الْحَدِيقَةِ', fr: '[Nous|0] [jouons|1] [dans|2] [le jardin|3].',
        mots: [
          { ar: 'نَحْنُ', tr: 'naḥnou', fr: 'nous', k: 'g', regle: 'Les pronoms', note: 'نَحْنُ = nous.', lecon: 17 },
          { ar: 'نَلْعَبُ', tr: 'nal‘abou', fr: 'jouons', k: 'c', regle: 'La personne', mot: ['لَعِبَ', 'jouer', '⚽'], de: ['يَلْعَبُ', 'il joue'], a: ['نَلْعَبُ', 'nous jouons'], note: 'Au présent, ن au début = nous.', lecon: 'conj' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْحَدِيقَةِ', tr: 'al-ḥadîqati', fr: 'le jardin', k: 'v', img: '🌳', base: 'حَدِيقَة' },
        ],
      },
      {
        id: 'prof-porte', illu: '🧑‍🏫🚪', ar: 'فَتَحَ الْمُعَلِّمُ الْبَابَ', fr: '[Le professeur|1] [a ouvert|0] [la porte|2].',
        mots: [
          { ar: 'فَتَحَ', tr: 'fataḥa', fr: 'a ouvert', k: 'c', regle: 'Le passé', mot: ['فَتَحَ', 'ouvrir', '🔓'], de: ['يَفْتَحُ', 'il ouvre'], a: ['فَتَحَ', 'il a ouvert'], note: 'Au passé avec « il », rien devant : juste les 3 lettres de la racine ف ت ح.', lecon: 13 },
          { ar: 'الْمُعَلِّمُ', tr: 'al-mou‘allimou', fr: 'le professeur', k: 'v', img: '🧑‍🏫', base: 'مُعَلِّم' },
          { ar: 'الْبَابَ', tr: 'al-bâba', fr: 'la porte', k: 'v', img: '🚪', base: 'بَاب', note: 'La fin « -a » : c’est ce qui est ouvert (le complément).' },
        ],
      },
      {
        id: 'livre-bureau', illu: '📕🗄️', ar: 'كِتَابُ الطَّالِبِ عَلَى الْمَكْتَبِ', fr: '[Le livre|0] [de l’élève|1] est [sur|2] [le bureau|3].',
        mots: [
          { ar: 'كِتَابُ', tr: 'kitâbou', fr: 'le livre (de)', k: 'g', regle: 'L’idafa', mot: ['كِتَاب', 'un livre', '📕'], de: ['كِتَابٌ', 'un livre'], a: ['كِتَابُ الطَّالِبِ', 'le livre de l’élève'], note: 'Deux noms collés = « le … de … ». Le premier n’a ni الْ ni « -oun ».', lecon: 12 },
          { ar: 'الطَّالِبِ', tr: 'aṭ-ṭâlibi', fr: 'de l’élève', k: 'v', img: '🎒', base: 'طَالِب' },
          { ar: 'عَلَى', tr: '‘alâ', fr: 'sur', k: 'g', regle: 'Les prépositions', note: 'عَلَى = sur.', lecon: 8 },
          { ar: 'الْمَكْتَبِ', tr: 'al-maktabi', fr: 'le bureau', k: 'v', img: '🗄️', base: 'مَكْتَب', note: 'Même racine que كِتَاب (ك ت ب) : le bureau, c’est « l’endroit où l’on écrit ».' },
        ],
      },
      {
        id: 'pas-cafe', illu: '🚫☕', ar: 'مَا شَرِبْتُ الْقَهْوَةَ', fr: 'Je [n’ai pas|0] [bu|1] [le café|2].',
        mots: [
          { ar: 'مَا', tr: 'mâ', fr: 'ne … pas', k: 'g', regle: 'La négation', note: 'مَا devant un verbe au passé = ne … pas.', lecon: 16 },
          { ar: 'شَرِبْتُ', tr: 'charibtou', fr: 'j’ai bu', k: 'c', regle: 'Le passé · je', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['شَرِبْتُ', 'j’ai bu'], note: 'ـْتُ à la fin du verbe au passé = je.', lecon: 14 },
          { ar: 'الْقَهْوَةَ', tr: 'al-qahwata', fr: 'le café', k: 'v', img: '☕', base: 'قَهْوَة' },
        ],
      },
      {
        id: 'eleve-lecon', illu: '🎒📝', ar: 'كَتَبَ الطَّالِبُ الدَّرْسَ', fr: '[L’élève|1] [a écrit|0] [la leçon|2].',
        mots: [
          { ar: 'كَتَبَ', tr: 'kataba', fr: 'a écrit', k: 'c', regle: 'Le passé', mot: ['كَتَبَ', 'écrire', '✍️'], de: ['يَكْتُبُ', 'il écrit'], a: ['كَتَبَ', 'il a écrit'], note: 'Au passé avec « il » : juste les 3 lettres de la racine ك ت ب.', lecon: 13 },
          { ar: 'الطَّالِبُ', tr: 'aṭ-ṭâlibou', fr: 'l’élève', k: 'v', img: '🎒', base: 'طَالِب' },
          { ar: 'الدَّرْسَ', tr: 'ad-darsa', fr: 'la leçon', k: 'v', img: '📝', base: 'دَرْس', note: 'La fin « -a » : c’est ce qui est écrit (le complément).' },
        ],
      },
      {
        id: 'fatima-jus', illu: '👩🧃', ar: 'شَرِبَتْ فَاطِمَةُ الْعَصِيرَ', fr: '[Fatima|1] [a bu|0] [le jus|2].',
        mots: [
          { ar: 'شَرِبَتْ', tr: 'charibat', fr: 'a bu', k: 'c', regle: 'Le passé · il ou elle', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['شَرِبَتْ', 'elle a bu'], note: 'ـَتْ à la fin = elle. Fatima est une femme.', lecon: 13 },
          { ar: 'فَاطِمَةُ', tr: 'fâṭimatou', fr: 'Fatima', k: 'v', img: '👩', note: 'Un prénom. Pas de « -oun » à la fin des prénoms féminins.' },
          { ar: 'الْعَصِيرَ', tr: 'al-‘aṣîra', fr: 'le jus', k: 'v', img: '🧃', base: 'عَصِير' },
        ],
      },
      {
        id: 'entre-maison', illu: '🚶🏠', ar: 'دَخَلْتُ الْبَيْتَ', fr: '[Je suis entré|0] [dans la maison|1].',
        mots: [
          { ar: 'دَخَلْتُ', tr: 'dakhaltou', fr: 'je suis entré', k: 'c', regle: 'Le passé · je', mot: ['دَخَلَ', 'entrer', '🚪'], de: ['دَخَلَ', 'il est entré'], a: ['دَخَلْتُ', 'je suis entré'], note: 'ـْتُ à la fin du verbe au passé = je.', lecon: 14 },
          { ar: 'الْبَيْتَ', tr: 'al-bayta', fr: 'la maison', k: 'v', img: '🏠', base: 'بَيْت', note: 'En arabe, on « entre la maison » : pas besoin de « dans ».' },
        ],
      },
      {
        id: 'ouvert-fenetre', illu: '❓🪟', ar: 'هَلْ فَتَحْتَ النَّافِذَةَ؟', fr: '[Est-ce que|0] [tu as ouvert|1] [la fenêtre|2] ?',
        mots: [
          { ar: 'هَلْ', tr: 'hal', fr: 'est-ce que', k: 'g', regle: 'Les questions', note: 'هَلْ = est-ce que.', lecon: 10 },
          { ar: 'فَتَحْتَ', tr: 'fataḥta', fr: 'tu as ouvert', k: 'c', regle: 'Le passé · tu', mot: ['فَتَحَ', 'ouvrir', '🔓'], de: ['فَتَحْتُ', 'j’ai ouvert'], a: ['فَتَحْتَ', 'tu as ouvert'], note: 'ـْتُ = je, ـْتَ = tu (à un homme). Une seule voyelle change !', lecon: 14 },
          { ar: 'النَّافِذَةَ', tr: 'an-nâfidhata', fr: 'la fenêtre', k: 'v', img: '🪟', base: 'نَافِذَة' },
        ],
      },
      {
        id: 'enfants-sortis', illu: '🏫🏃🏃', ar: 'خَرَجَ الْأَوْلَادُ مِنَ الْمَدْرَسَةِ', fr: '[Les enfants|1] [sont sortis|0] [de|2] [l’école|3].',
        astuce: 'Quand le verbe vient avant un sujet au pluriel, il reste au singulier : خَرَجَ.',
        mots: [
          { ar: 'خَرَجَ', tr: 'kharadja', fr: 'sont sortis', k: 'c', regle: 'La phrase verbale', mot: ['خَرَجَ', 'sortir', '🏃'], note: 'Le verbe est en premier, alors il reste au singulier même si le sujet est pluriel.', lecon: 15 },
          { ar: 'الْأَوْلَادُ', tr: 'al-awlâdou', fr: 'les enfants', k: 'g', regle: 'Le pluriel brisé', mot: ['وَلَد', 'un garçon', '👦'], de: ['وَلَد', 'un garçon'], a: ['أَوْلَاد', 'des garçons, des enfants'], note: 'Beaucoup de pluriels changent l’intérieur du mot : on les apprend avec le mot.' },
          { ar: 'مِنَ', tr: 'mina', fr: 'de', k: 'g', regle: 'Les prépositions', note: 'مِنْ = de. Devant الْ : مِنَ.', lecon: 8 },
          { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', fr: 'l’école', k: 'v', img: '🏫', base: 'مَدْرَسَة' },
        ],
      },
      {
        id: 'enfants-jouent', illu: '🧒🧒🌳', ar: 'يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', fr: '[Les enfants|1] [jouent|0] [dans|2] [le jardin|3].',
        mots: [
          { ar: 'يَلْعَبُ', tr: 'yal‘abou', fr: 'jouent', k: 'c', regle: 'La phrase verbale', mot: ['لَعِبَ', 'jouer', '⚽'], de: ['لَعِبَ', 'il a joué'], a: ['يَلْعَبُ', 'il joue'], note: 'Le verbe vient en premier : il reste au singulier.', lecon: 15 },
          { ar: 'الْأَطْفَالُ', tr: 'al-aṭfâlou', fr: 'les enfants', k: 'g', regle: 'Le pluriel brisé', mot: ['طِفْل', 'un enfant', '👶'], de: ['طِفْل', 'un enfant'], a: ['أَطْفَال', 'des enfants'], note: 'Pluriel « brisé » : l’intérieur du mot change.' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْحَدِيقَةِ', tr: 'al-ḥadîqati', fr: 'le jardin', k: 'v', img: '🌳', base: 'حَدِيقَة' },
        ],
      },
      {
        id: 'mere-lave', illu: '👩🧼🍽️', ar: 'تَغْسِلُ أُمِّي الصُّحُونَ', fr: '[Ma mère|1] [lave|0] [les assiettes|2].',
        mots: [
          { ar: 'تَغْسِلُ', tr: 'taghsilou', fr: 'lave', k: 'c', regle: 'La personne', mot: ['غَسَلَ', 'laver', '🧼'], de: ['يَغْسِلُ', 'il lave'], a: ['تَغْسِلُ', 'elle lave'], note: 'ت au début = elle : c’est la mère qui lave.', lecon: 'conj' },
          { ar: 'أُمِّي', tr: 'oummî', fr: 'ma mère', k: 'g', regle: 'Les pronoms attachés', mot: ['أُمّ', 'une mère', '👩'], de: ['أُمّ', 'une mère'], a: ['أُمِّي', 'ma mère'], note: 'ـِي collé à la fin = ma.', lecon: 11 },
          { ar: 'الصُّحُونَ', tr: 'aṣ-ṣouḥoûna', fr: 'les assiettes', k: 'v', img: '🍽️', base: 'صَحْن', note: 'صَحْن = une assiette, صُحُون = des assiettes.' },
        ],
      },
      {
        id: 'tu-etudies', illu: '👩📖🔤', ar: 'أَنْتِ تَدْرُسِينَ الْعَرَبِيَّةَ', fr: '[Tu|0] [étudies|1] [l’arabe|2].',
        astuce: 'Ici on parle à une femme : أَنْتِ (avec « i ») et le verbe en ـِينَ.',
        mots: [
          { ar: 'أَنْتِ', tr: 'anti', fr: 'tu (à une femme)', k: 'g', regle: 'Les pronoms', de: ['أَنْتَ', 'tu (à un homme)'], a: ['أَنْتِ', 'tu (à une femme)'], note: 'Seule la dernière voyelle change : « anta » pour un homme, « anti » pour une femme.', lecon: 5 },
          { ar: 'تَدْرُسِينَ', tr: 'tadrousîna', fr: 'étudies', k: 'c', regle: 'La personne', mot: ['دَرَسَ', 'étudier', '📖'], de: ['تَدْرُسُ', 'tu étudies (homme)'], a: ['تَدْرُسِينَ', 'tu étudies (femme)'], note: 'ت au début et ـِينَ à la fin = tu, quand on parle à une femme.', lecon: 'conj' },
          { ar: 'الْعَرَبِيَّةَ', tr: 'al-‘arabiyyata', fr: 'l’arabe', k: 'v', img: '🔤', base: 'الْعَرَبِيَّة' },
        ],
      },
      {
        id: 'entendu-adhan', illu: '👂📢🕌', ar: 'سَمِعْنَا الْأَذَانَ', fr: '[Nous avons entendu|0] [l’appel à la prière|1].',
        mots: [
          { ar: 'سَمِعْنَا', tr: 'sami‘nâ', fr: 'nous avons entendu', k: 'c', regle: 'Le passé · nous', mot: ['سَمِعَ', 'entendre', '👂'], de: ['سَمِعَ', 'il a entendu'], a: ['سَمِعْنَا', 'nous avons entendu'], note: 'ـْنَا à la fin du verbe au passé = nous.', lecon: 17 },
          { ar: 'الْأَذَانَ', tr: 'al-adhâna', fr: 'l’appel à la prière', k: 'v', img: '📢', base: 'أَذَان' },
        ],
      },
      {
        id: 'frere-marche', illu: '👦🚫🛒', ar: 'مَا ذَهَبَ أَخِي إِلَى السُّوقِ', fr: '[Mon frère|2] [n’est pas|0] [allé|1] [au|3] [marché|4].',
        mots: [
          { ar: 'مَا', tr: 'mâ', fr: 'ne … pas', k: 'g', regle: 'La négation', note: 'مَا devant un verbe au passé = ne … pas.', lecon: 16 },
          { ar: 'ذَهَبَ', tr: 'dhahaba', fr: 'est allé', k: 'c', regle: 'Le passé', mot: ['ذَهَبَ', 'aller', '🚶'], note: 'ذَهَبَ = il est allé. Avec مَا devant : il n’est pas allé.', lecon: 13 },
          { ar: 'أَخِي', tr: 'akhî', fr: 'mon frère', k: 'g', regle: 'Les pronoms attachés', mot: ['أَخ', 'un frère', '👦'], de: ['أَخ', 'un frère'], a: ['أَخِي', 'mon frère'], note: 'ـِي collé à la fin = mon.', lecon: 11 },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à, vers', k: 'g', regle: 'Les prépositions', note: 'إِلَى = vers, à.', lecon: 8 },
          { ar: 'السُّوقِ', tr: 'as-soûqi', fr: 'le marché', k: 'v', img: '🛒', base: 'سُوق' },
        ],
      },
    ],
  },
  {
    id: 'loin', titre: 'Plus loin', emoji: '🚀', color: '#14946B',
    phrases: [
      {
        id: 'grande-ville', illu: '❓🏙️', ar: 'هَلْ تَسْكُنُ فِي مَدِينَةٍ كَبِيرَةٍ؟', fr: '[Est-ce que|0] [tu habites|1] [dans|2] [une grande|4] [ville|3] ?',
        mots: [
          { ar: 'هَلْ', tr: 'hal', fr: 'est-ce que', k: 'g', regle: 'Les questions', note: 'هَلْ au début = une question à laquelle on répond par oui ou non.', lecon: 10 },
          { ar: 'تَسْكُنُ', tr: 'taskounou', fr: 'tu habites', k: 'c', regle: 'La personne', mot: ['سَكَنَ', 'habiter', '🏘️'], de: ['يَسْكُنُ', 'il habite'], a: ['تَسْكُنُ', 'tu habites'], note: 'ت au début = tu (ou elle). Ici on parle à quelqu’un : c’est « tu ».', lecon: 'conj' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans. Après lui, le nom finit en « -in » : مَدِينَةٍ.', lecon: 8 },
          { ar: 'مَدِينَةٍ', tr: 'madînatin', fr: 'une ville', k: 'v', img: '🏙️', base: 'مَدِينَة' },
          { ar: 'كَبِيرَةٍ', tr: 'kabîratin', fr: 'grande', k: 'g', regle: 'L’adjectif', mot: ['كَبِير', 'grand', '🐘'], de: ['كَبِير', 'grand'], a: ['كَبِيرَة', 'grande'], note: 'L’adjectif copie le nom : féminin (ة) et même fin (« -in »).', lecon: 7 },
        ],
      },
      {
        id: 'musulmans-prient', illu: '🕌🤲', ar: 'الْمُسْلِمُونَ يُصَلُّونَ فِي الْمَسْجِدِ', fr: '[Les musulmans|0] [prient|1] [à|2] [la mosquée|3].',
        mots: [
          { ar: 'الْمُسْلِمُونَ', tr: 'al-mouslimoûna', fr: 'les musulmans', k: 'g', regle: 'Le pluriel régulier', mot: ['مُسْلِم', 'un musulman', '🧑'], de: ['مُسْلِمٌ', 'un musulman'], a: ['مُسْلِمُونَ', 'des musulmans'], note: 'ـُونَ à la fin = pluriel masculin.', lecon: 19 },
          { ar: 'يُصَلُّونَ', tr: 'youṣalloûna', fr: 'prient', k: 'c', regle: 'La personne', mot: ['صَلَّى', 'prier', '🤲'], de: ['يُصَلِّي', 'il prie'], a: ['يُصَلُّونَ', 'ils prient'], note: 'ي au début et ـُونَ à la fin = ils.', lecon: 17 },
          { ar: 'فِي', tr: 'fî', fr: 'dans, à', k: 'g', regle: 'Les prépositions', note: 'فِي = dans, à.', lecon: 8 },
          { ar: 'الْمَسْجِدِ', tr: 'al-masdjidi', fr: 'la mosquée', k: 'v', img: '🕌', base: 'مَسْجِد' },
        ],
      },
      {
        id: 'deux-chambres', illu: '🏠🛏️🛏️', ar: 'فِي الْبَيْتِ غُرْفَتَانِ', fr: '[Dans|0] [la maison|1], il y a [deux chambres|2].',
        astuce: 'فِي + un lieu au début de la phrase = « il y a … dans ».',
        mots: [
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْبَيْتِ', tr: 'al-bayti', fr: 'la maison', k: 'v', img: '🏠', base: 'بَيْت' },
          { ar: 'غُرْفَتَانِ', tr: 'ghourfatâni', fr: 'deux chambres', k: 'g', regle: 'Le duel', mot: ['غُرْفَة', 'une chambre', '🛏️'], de: ['غُرْفَةٌ', 'une chambre'], a: ['غُرْفَتَانِ', 'deux chambres'], note: 'ـَانِ à la fin = deux. Le ة redevient un ت normal.', lecon: 18 },
        ],
      },
      {
        id: 'bois-eau', illu: '🧒💧', ar: 'اِشْرَبِ الْمَاءَ يَا أَحْمَدُ', fr: '[Bois|0] [l’eau|1], [Ahmed|3] !',
        mots: [
          { ar: 'اِشْرَبِ', tr: 'ichrabi', fr: 'bois !', k: 'c', regle: 'L’impératif', mot: ['شَرِبَ', 'boire', '🥤'], de: ['تَشْرَبُ', 'tu bois'], a: ['اِشْرَبْ', 'bois !'], note: 'Pour donner un ordre : on enlève le ت du présent et on met اِ devant. Devant الْ, on dit « -bi ».', lecon: 'conj' },
          { ar: 'الْمَاءَ', tr: 'al-mâ’a', fr: 'l’eau', k: 'v', img: '💧', base: 'مَاء' },
          { ar: 'يَا', tr: 'yâ', fr: 'ô (on appelle)', k: 'g', regle: 'L’appel', note: 'يَا devant un nom = on appelle quelqu’un. Le français ne le traduit pas.' },
          { ar: 'أَحْمَدُ', tr: 'aḥmadou', fr: 'Ahmed', k: 'v', img: '🧒', note: 'Un prénom : il vient de la même racine que الْحَمْد (la louange).' },
        ],
      },
      {
        id: 'deux-eleves', illu: '🎒🎒🧑‍🎓', ar: 'الطَّالِبَانِ فِي الْفَصْلِ', fr: '[Les deux élèves|0] sont [dans|1] [la classe|2].',
        mots: [
          { ar: 'الطَّالِبَانِ', tr: 'aṭ-ṭâlibâni', fr: 'les deux élèves', k: 'g', regle: 'Le duel', mot: ['طَالِب', 'un élève', '🎒'], de: ['طَالِب', 'un élève'], a: ['طَالِبَانِ', 'deux élèves'], note: 'ـَانِ à la fin = deux.', lecon: 18 },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْفَصْلِ', tr: 'al-faṣli', fr: 'la classe', k: 'v', img: '🧑‍🎓', base: 'فَصْل' },
        ],
      },
      {
        id: 'ils-ecrivent', illu: '✍️✍️✍️', ar: 'هُمْ يَكْتُبُونَ الدَّرْسَ', fr: '[Ils|0] [écrivent|1] [la leçon|2].',
        mots: [
          { ar: 'هُمْ', tr: 'houm', fr: 'ils', k: 'g', regle: 'Les pronoms', note: 'هُمْ = ils. هُوَ = il.', lecon: 17 },
          { ar: 'يَكْتُبُونَ', tr: 'yaktouboûna', fr: 'écrivent', k: 'c', regle: 'La personne', mot: ['كَتَبَ', 'écrire', '✍️'], de: ['يَكْتُبُ', 'il écrit'], a: ['يَكْتُبُونَ', 'ils écrivent'], note: 'ي au début et ـُونَ à la fin = ils.', lecon: 17 },
          { ar: 'الدَّرْسَ', tr: 'ad-darsa', fr: 'la leçon', k: 'v', img: '📝', base: 'دَرْس' },
        ],
      },
      {
        id: 'vous-mecque', illu: '🕋✈️', ar: 'أَنْتُمْ ذَهَبْتُمْ إِلَى مَكَّةَ', fr: '[Vous|0] [êtes allés|1] [à|2] [La Mecque|3].',
        mots: [
          { ar: 'أَنْتُمْ', tr: 'antoum', fr: 'vous', k: 'g', regle: 'Les pronoms', note: 'أَنْتُمْ = vous (plusieurs personnes).', lecon: 17 },
          { ar: 'ذَهَبْتُمْ', tr: 'dhahabtoum', fr: 'êtes allés', k: 'c', regle: 'Le passé · vous', mot: ['ذَهَبَ', 'aller', '🚶'], de: ['ذَهَبَ', 'il est allé'], a: ['ذَهَبْتُمْ', 'vous êtes allés'], note: 'ـْتُمْ à la fin du verbe au passé = vous.', lecon: 17 },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à', k: 'g', regle: 'Les prépositions', note: 'إِلَى = vers, à.', lecon: 8 },
          { ar: 'مَكَّةَ', tr: 'makkata', fr: 'La Mecque', k: 'v', img: '🕋', note: 'Un nom de ville : pas de « -in » à la fin, on dit مَكَّةَ.' },
        ],
      },
      {
        id: 'profs-travailleuses', illu: '👩‍🏫👩‍🏫💪', ar: 'الْمُعَلِّمَاتُ مُجْتَهِدَاتٌ', fr: '[Les professeures|0] sont [travailleuses|1].',
        mots: [
          { ar: 'الْمُعَلِّمَاتُ', tr: 'al-mou‘allimâtou', fr: 'les professeures', k: 'g', regle: 'Le pluriel régulier', mot: ['مُعَلِّمَة', 'une professeure', '🧑‍🏫'], de: ['مُعَلِّمَة', 'une professeure'], a: ['مُعَلِّمَات', 'des professeures'], note: 'On enlève ة et on ajoute ـَات : pluriel féminin.', lecon: 19 },
          { ar: 'مُجْتَهِدَاتٌ', tr: 'moudjtahidâtoun', fr: 'travailleuses', k: 'g', regle: 'Le pluriel régulier', mot: ['مُجْتَهِد', 'travailleur', '💪'], de: ['مُجْتَهِد', 'travailleur'], a: ['مُجْتَهِدَات', 'travailleuses'], note: 'L’adjectif copie le nom : féminin pluriel en ـَات.', lecon: 19 },
        ],
      },
      {
        id: 'porte-maison', illu: '🏠🚪', ar: 'بَابُ الْبَيْتِ كَبِيرٌ', fr: '[La porte|0] [de la maison|1] est [grande|2].',
        mots: [
          { ar: 'بَابُ', tr: 'bâbou', fr: 'la porte (de)', k: 'g', regle: 'L’idafa', mot: ['بَاب', 'une porte', '🚪'], de: ['بَابٌ', 'une porte'], a: ['بَابُ الْبَيْتِ', 'la porte de la maison'], note: 'Deux noms collés = « le … de … ». Le premier n’a ni الْ ni « -oun ».', lecon: 12 },
          { ar: 'الْبَيْتِ', tr: 'al-bayti', fr: 'de la maison', k: 'v', img: '🏠', base: 'بَيْت' },
          { ar: 'كَبِيرٌ', tr: 'kabîroun', fr: 'grande', k: 'v', img: '🐘', base: 'كَبِير', note: 'بَاب est masculin : l’adjectif reste au masculin.' },
        ],
      },
      {
        id: 'voiture-pere', illu: '👨🚗✨', ar: 'سَيَّارَةُ أَبِي جَدِيدَةٌ', fr: '[La voiture|0] [de mon père|1] est [neuve|2].',
        mots: [
          { ar: 'سَيَّارَةُ', tr: 'sayyâratou', fr: 'la voiture (de)', k: 'g', regle: 'L’idafa', mot: ['سَيَّارَة', 'une voiture', '🚗'], de: ['سَيَّارَةٌ', 'une voiture'], a: ['سَيَّارَةُ أَبِي', 'la voiture de mon père'], note: 'Le ة se prononce « t » quand on lie : « sayyâratou abî ».', lecon: 12 },
          { ar: 'أَبِي', tr: 'abî', fr: 'mon père', k: 'g', regle: 'Les pronoms attachés', mot: ['أَب', 'un père', '👨'], de: ['أَب', 'un père'], a: ['أَبِي', 'mon père'], note: 'ـِي = mon.', lecon: 11 },
          { ar: 'جَدِيدَةٌ', tr: 'djadîdatoun', fr: 'neuve', k: 'g', regle: 'L’adjectif', mot: ['جَدِيد', 'neuf', '✨'], de: ['جَدِيد', 'neuf'], a: ['جَدِيدَة', 'neuve'], note: 'La voiture est féminine : l’adjectif prend ة.', lecon: 7 },
        ],
      },
      {
        id: 'petit-garcon-lait', illu: '👦🥛', ar: 'الْوَلَدُ الصَّغِيرُ يَشْرَبُ الْحَلِيبَ', fr: '[Le petit|1] [garçon|0] [boit|2] [le lait|3].',
        mots: [
          { ar: 'الْوَلَدُ', tr: 'al-waladou', fr: 'le garçon', k: 'v', img: '👦', base: 'وَلَد' },
          { ar: 'الصَّغِيرُ', tr: 'aṣ-ṣaghîrou', fr: 'petit', k: 'g', regle: 'L’adjectif', mot: ['صَغِير', 'petit', '🐭'], de: ['صَغِيرٌ', 'petit'], a: ['الصَّغِيرُ', 'le petit'], note: 'Le nom a الْ, alors l’adjectif aussi : « le garçon le petit ».', lecon: 7 },
          { ar: 'يَشْرَبُ', tr: 'yachrabou', fr: 'boit', k: 'c', regle: 'Le présent', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['يَشْرَبُ', 'il boit'], note: 'ي au début = il, au présent.', lecon: 'conj' },
          { ar: 'الْحَلِيبَ', tr: 'al-ḥalîba', fr: 'le lait', k: 'v', img: '🥛', base: 'حَلِيب' },
        ],
      },
      {
        id: 'ne-joue-pas', illu: '🚫⚽🛣️', ar: 'لَا تَلْعَبْ فِي الشَّارِعِ', fr: '[Ne|0] [joue|1] [pas|0] [dans|2] [la rue|3] !',
        mots: [
          { ar: 'لَا', tr: 'lâ', fr: 'ne … pas !', k: 'g', regle: 'L’interdiction', note: 'لَا + verbe au présent qui finit par ـْ = ne … pas ! (on interdit).' },
          { ar: 'تَلْعَبْ', tr: 'tal‘ab', fr: 'joue', k: 'c', regle: 'L’interdiction', mot: ['لَعِبَ', 'jouer', '⚽'], de: ['تَلْعَبُ', 'tu joues'], a: ['لَا تَلْعَبْ', 'ne joue pas !'], note: 'Après لَا d’interdiction, la fin du verbe devient ـْ (soukoun).', lecon: 'conj' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الشَّارِعِ', tr: 'ach-châri‘i', fr: 'la rue', k: 'v', img: '🛣️', base: 'شَارِع' },
        ],
      },
      {
        id: 'musulmanes-jeunent', illu: '🧕🌙', ar: 'الْمُسْلِمَاتُ صَائِمَاتٌ فِي رَمَضَانَ', fr: '[Les musulmanes|0] [jeûnent|1] [pendant|2] [le Ramadan|3].',
        mots: [
          { ar: 'الْمُسْلِمَاتُ', tr: 'al-mouslimâtou', fr: 'les musulmanes', k: 'g', regle: 'Le pluriel régulier', mot: ['مُسْلِمَة', 'une musulmane', '🧕'], de: ['مُسْلِمَة', 'une musulmane'], a: ['مُسْلِمَات', 'des musulmanes'], note: 'ـَات = pluriel féminin.', lecon: 19 },
          { ar: 'صَائِمَاتٌ', tr: 'ṣâ’imâtoun', fr: 'jeûnent', k: 'g', regle: 'Le pluriel régulier', mot: ['صَائِم', 'qui jeûne', '🌙'], de: ['صَائِم', 'qui jeûne'], a: ['صَائِمَات', 'qui jeûnent (fém.)'], note: 'Mot à mot : « les musulmanes (sont) jeûneuses ». Pas de verbe ici.', lecon: 19 },
          { ar: 'فِي', tr: 'fî', fr: 'pendant', k: 'g', regle: 'Les prépositions', note: 'فِي = dans, et aussi « pendant » pour le temps.', lecon: 8 },
          { ar: 'رَمَضَانَ', tr: 'ramaḍâna', fr: 'le Ramadan', k: 'v', img: '🌙', note: 'Nom d’un mois : pas de « -in » à la fin.' },
        ],
      },
    ],
  },
  {
    id: 'coran', titre: 'Dans le Coran', emoji: '📖', color: '#B8860B',
    phrases: [
      {
        id: 'basmala', illu: '📖✨', ar: 'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ', fr: '[Au nom|0] [d’Allah|1], [le Tout Miséricordieux|2], [le Très Miséricordieux|3].',
        astuce: 'الرَّحْمٰن et الرَّحِيم viennent de la même racine ر ح م : la miséricorde.',
        mots: [
          { ar: 'بِسْمِ', tr: 'bismi', fr: 'au nom de', k: 'g', regle: 'بِ : avec, par', mot: ['اِسْم', 'un nom', '🏷️'], de: ['اِسْم', 'un nom'], a: ['بِسْمِ', 'au nom de'], note: 'بِ + اِسْم : l’alif du début tombe à l’écrit.', lecon: 8 },
          { ar: 'اللَّهِ', tr: 'allâhi', fr: 'd’Allah', k: 'v', img: '☝️', base: 'اللَّه', note: 'Après « au nom de », le nom finit en « -i ».' },
          { ar: 'الرَّحْمٰنِ', tr: 'ar-raḥmâni', fr: 'le Tout Miséricordieux', k: 'v', img: '🌧️', base: 'الرَّحْمٰن', note: 'Une miséricorde immense, qui touche tout.' },
          { ar: 'الرَّحِيمِ', tr: 'ar-raḥîmi', fr: 'le Très Miséricordieux', k: 'v', img: '🤍', base: 'الرَّحِيم', note: 'Une miséricorde qui dure, envers les croyants.' },
        ],
      },
      {
        id: 'hamd', illu: '🤲🌍', ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', fr: '[La louange|0] est [à Allah|1], [Seigneur|2] [des mondes|3].',
        astuce: 'Sourate 1, verset 2.',
        mots: [
          { ar: 'الْحَمْدُ', tr: 'al-ḥamdou', fr: 'la louange', k: 'v', img: '🤲', base: 'حَمْد' },
          { ar: 'لِلَّهِ', tr: 'lillâhi', fr: 'à Allah', k: 'g', regle: 'لِ : à, pour', de: ['اللَّه', 'Allah'], a: ['لِلَّهِ', 'à Allah, pour Allah'], note: 'لِ veut dire « à, pour ». Il se colle au mot.', lecon: 8 },
          { ar: 'رَبِّ', tr: 'rabbi', fr: 'Seigneur (de)', k: 'g', regle: 'L’idafa', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبّ', 'Seigneur'], a: ['رَبِّ الْعَالَمِينَ', 'Seigneur des mondes'], note: 'Deux noms collés = « le … de … ».', lecon: 12 },
          { ar: 'الْعَالَمِينَ', tr: 'al-‘âlamîna', fr: 'des mondes', k: 'g', regle: 'Le pluriel régulier', mot: ['عَالَم', 'un monde', '🌍'], de: ['عَالَم', 'un monde'], a: ['عَالَمِينَ', 'des mondes'], note: 'ـِينَ = pluriel masculin quand le mot n’est pas le sujet.', lecon: 19 },
        ],
      },
      {
        id: 'ikhlas', illu: '☝️', ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', fr: '[Dis|0] : [Il|1] est [Allah|2], [Unique|3].',
        astuce: 'Sourate 112, verset 1.',
        mots: [
          { ar: 'قُلْ', tr: 'qoul', fr: 'dis !', k: 'c', regle: 'L’impératif', mot: ['قَالَ', 'dire', '💬'], de: ['تَقُولُ', 'tu dis'], a: ['قُلْ', 'dis !'], note: 'Pour l’ordre, on enlève le ت du présent. Le « oû » long devient court.', lecon: 'conj' },
          { ar: 'هُوَ', tr: 'houwa', fr: 'il, lui', k: 'g', regle: 'Les pronoms', note: 'هُوَ = il, lui.', lecon: 5 },
          { ar: 'اللَّهُ', tr: 'allâhou', fr: 'Allah', k: 'v', img: '☝️', base: 'اللَّه' },
          { ar: 'أَحَدٌ', tr: 'aḥadoun', fr: 'Unique', k: 'v', img: '1️⃣', base: 'أَحَد' },
        ],
      },
      {
        id: 'samad', illu: '🙏✨', ar: 'اللَّهُ الصَّمَدُ', fr: '[Allah|0], [le Seul à être imploré pour ce que nous désirons|1].',
        astuce: 'Sourate 112, verset 2.',
        mots: [
          { ar: 'اللَّهُ', tr: 'allâhou', fr: 'Allah', k: 'v', img: '☝️', base: 'اللَّه' },
          { ar: 'الصَّمَدُ', tr: 'aṣ-ṣamadou', fr: 'le Seul imploré', k: 'v', img: '🙏', base: 'الصَّمَد', note: 'Celui vers qui tous se tournent dans le besoin, et qui n’a besoin de personne.' },
        ],
      },
      {
        id: 'zidni-ilma', illu: '🤲📚', ar: 'رَبِّ زِدْنِي عِلْمًا', fr: '[Ô mon Seigneur|0], [accroîs-moi|1] [en savoir|2] !',
        astuce: 'Sourate 20, verset 114 : une invocation courte à apprendre par cœur.',
        mots: [
          { ar: 'رَبِّ', tr: 'rabbi', fr: 'ô mon Seigneur', k: 'g', regle: 'L’appel', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبِّي', 'mon Seigneur'], a: ['رَبِّ', 'ô mon Seigneur'], note: 'Quand on appelle, le ي de « mon » tombe souvent : il reste juste « -i ».' },
          { ar: 'زِدْنِي', tr: 'zidnî', fr: 'accroîs-moi', k: 'c', regle: 'L’impératif + pronom', mot: ['زَادَ', 'augmenter', '📈'], de: ['زِدْ', 'augmente !'], a: ['زِدْنِي', 'augmente-moi !'], note: 'ـنِي collé à un verbe = me, moi.', lecon: 'conj' },
          { ar: 'عِلْمًا', tr: '‘ilman', fr: 'en savoir', k: 'v', img: '📚', base: 'عِلْم', note: 'عِلْم = le savoir, la science.' },
        ],
      },
      {
        id: 'alim-hakim', illu: '📖⚖️', ar: 'وَاللَّهُ عَلِيمٌ حَكِيمٌ', fr: '[Et Allah|0] est [Omniscient|1] et [Sage|2].',
        astuce: 'Une fin de verset très fréquente (par exemple sourate 4, verset 26).',
        mots: [
          { ar: 'وَاللَّهُ', tr: 'wallâhou', fr: 'et Allah', k: 'v', img: '☝️', base: 'اللَّه', note: 'وَ (et) est collé au mot.' },
          { ar: 'عَلِيمٌ', tr: '‘alîmoun', fr: 'Omniscient', k: 'v', img: '📖', base: 'عَلِيم', note: 'Même racine que عِلْم (le savoir) : Celui qui sait tout.' },
          { ar: 'حَكِيمٌ', tr: 'ḥakîmoun', fr: 'Sage', k: 'v', img: '⚖️', base: 'حَكِيم', note: 'Même racine que حِكْمَة (la sagesse).' },
        ],
      },
      {
        id: 'maliki', illu: '📅⚖️', ar: 'مَالِكِ يَوْمِ الدِّينِ', fr: '[Maître|0] [du Jour|1] [de la Rétribution|2].',
        astuce: 'Sourate 1, verset 4. Trois noms en chaîne : maître → du jour → de la rétribution.',
        mots: [
          { ar: 'مَالِكِ', tr: 'mâliki', fr: 'Maître (de)', k: 'g', regle: 'L’idafa', mot: ['مَالِك', 'un maître, un possesseur', '👑'], de: ['مَالِك', 'un maître'], a: ['مَالِكِ يَوْمِ', 'Maître du Jour'], note: 'Deux noms collés = « le … de … ».', lecon: 12 },
          { ar: 'يَوْمِ', tr: 'yawmi', fr: 'du Jour', k: 'g', regle: 'L’idafa', mot: ['يَوْم', 'un jour', '📅'], de: ['يَوْم', 'un jour'], a: ['يَوْمِ الدِّينِ', 'le Jour de la Rétribution'], note: 'Ce mot est à la fois « de » pour مَالِكِ, et le début d’une nouvelle idafa.', lecon: 12 },
          { ar: 'الدِّينِ', tr: 'ad-dîni', fr: 'de la Rétribution', k: 'v', img: '⚖️', base: 'دِين', note: 'دِين veut dire « religion » ; ici, c’est le Jugement, la Rétribution.' },
        ],
      },
      {
        id: 'iyyaka', illu: '🤲🆘', ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', fr: '[C’est Toi|0] [que nous adorons|1], [et c’est Toi|2] [dont nous implorons le secours|3].',
        astuce: 'Sourate 1, verset 5. Mettre إِيَّاكَ en premier veut dire « Toi seul ».',
        mots: [
          { ar: 'إِيَّاكَ', tr: 'iyyâka', fr: 'c’est Toi', k: 'g', regle: 'Toi seul', note: 'إِيَّا + كَ = toi. Placé avant le verbe, il insiste : « Toi seul ».' },
          { ar: 'نَعْبُدُ', tr: 'na‘boudou', fr: 'nous adorons', k: 'c', regle: 'La personne', mot: ['عَبَدَ', 'adorer', '🤲'], de: ['يَعْبُدُ', 'il adore'], a: ['نَعْبُدُ', 'nous adorons'], note: 'ن au début = nous.', lecon: 'conj' },
          { ar: 'وَإِيَّاكَ', tr: 'wa-iyyâka', fr: 'et c’est Toi', k: 'g', regle: 'Toi seul', note: 'وَ (et) + إِيَّاكَ.' },
          { ar: 'نَسْتَعِينُ', tr: 'nasta‘înou', fr: 'nous demandons l’aide', k: 'c', regle: 'La personne', mot: ['اِسْتَعَانَ', 'demander de l’aide', '🆘'], de: ['يَسْتَعِينُ', 'il demande de l’aide'], a: ['نَسْتَعِينُ', 'nous demandons de l’aide'], note: 'Encore ن au début = nous.', lecon: 'conj' },
        ],
      },
      {
        id: 'ihdina', illu: '🧭🛤️', ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', fr: '[Guide-nous|0] [dans le chemin|1] [droit|2].',
        astuce: 'Sourate 1, verset 6.',
        mots: [
          { ar: 'اهْدِنَا', tr: 'ihdinâ', fr: 'guide-nous', k: 'c', regle: 'L’impératif + pronom', mot: ['هَدَى', 'guider', '🧭'], de: ['اِهْدِ', 'guide !'], a: ['اِهْدِنَا', 'guide-nous !'], note: 'ـنَا collé au verbe = nous.', lecon: 'conj' },
          { ar: 'الصِّرَاطَ', tr: 'aṣ-ṣirâṭa', fr: 'le chemin', k: 'v', img: '🛤️', base: 'صِرَاط' },
          { ar: 'الْمُسْتَقِيمَ', tr: 'al-moustaqîma', fr: 'droit', k: 'g', regle: 'L’adjectif', mot: ['مُسْتَقِيم', 'droit', '📏'], de: ['مُسْتَقِيمٌ', 'droit'], a: ['الْمُسْتَقِيمَ', 'le droit'], note: 'L’adjectif copie le nom : الْ et même fin « -a ».', lecon: 7 },
        ],
      },
      {
        id: 'sabirin', illu: '🧗💪', ar: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', fr: '[Certes|0], [Allah|1] est [avec|2] [les endurants|3].',
        astuce: 'Sourate 2, verset 153.',
        mots: [
          { ar: 'إِنَّ', tr: 'inna', fr: 'certes', k: 'g', regle: 'إِنَّ : certes', note: 'إِنَّ insiste : « vraiment, certes ». Le nom qui suit finit en « -a ».' },
          { ar: 'اللَّهَ', tr: 'allâha', fr: 'Allah', k: 'v', img: '☝️', base: 'اللَّه', note: 'Après إِنَّ, on dit « Allâha ».' },
          { ar: 'مَعَ', tr: 'ma‘a', fr: 'avec', k: 'g', regle: 'Les prépositions', note: 'مَعَ = avec.', lecon: 8 },
          { ar: 'الصَّابِرِينَ', tr: 'aṣ-ṣâbirîna', fr: 'les endurants', k: 'g', regle: 'Le pluriel régulier', mot: ['صَابِر', 'endurant, patient', '🧗'], de: ['صَابِر', 'endurant'], a: ['صَابِرِينَ', 'des endurants'], note: 'ـِينَ = pluriel masculin quand le mot n’est pas le sujet.', lecon: 19 },
        ],
      },
      {
        id: 'kawthar', illu: '🌊🎁', ar: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', fr: '[Nous|0] [t’avons certes accordé|1] [l’Abondance|2].',
        astuce: 'Sourate 108, verset 1.',
        mots: [
          { ar: 'إِنَّا', tr: 'innâ', fr: 'certes, Nous', k: 'g', regle: 'إِنَّ : certes', de: ['إِنَّ', 'certes'], a: ['إِنَّا', 'certes, Nous'], note: 'إِنَّ + نَا (nous) = إِنَّا.' },
          { ar: 'أَعْطَيْنَاكَ', tr: 'a‘ṭaynâka', fr: 'nous t’avons accordé', k: 'c', regle: 'Le passé + pronom', mot: ['أَعْطَى', 'donner', '🎁'], de: ['أَعْطَيْنَا', 'nous avons donné'], a: ['أَعْطَيْنَاكَ', 'nous t’avons donné'], note: 'ـْنَا = nous (qui donnons), puis ـكَ = toi (qui reçois).', lecon: 17 },
          { ar: 'الْكَوْثَرَ', tr: 'al-kawthara', fr: 'l’Abondance', k: 'v', img: '🌊', base: 'الْكَوْثَر', note: 'Al-Kawthar : un bien immense, et un fleuve du Paradis.' },
        ],
      },
      {
        id: 'fasalli', illu: '🤲🐑', ar: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', fr: '[Prie donc|0] [pour ton Seigneur|1] [et sacrifie|2].',
        astuce: 'Sourate 108, verset 2.',
        mots: [
          { ar: 'فَصَلِّ', tr: 'faṣalli', fr: 'prie donc', k: 'c', regle: 'L’impératif', mot: ['صَلَّى', 'prier', '🤲'], de: ['تُصَلِّي', 'tu pries'], a: ['صَلِّ', 'prie !'], note: 'فَ devant = « alors, donc ». Le ي de la fin tombe à l’impératif.', lecon: 'conj' },
          { ar: 'لِرَبِّكَ', tr: 'lirabbika', fr: 'pour ton Seigneur', k: 'g', regle: 'Les pronoms attachés', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبّ', 'Seigneur'], a: ['لِرَبِّكَ', 'pour ton Seigneur'], note: 'لِ (pour) + رَبّ + ـكَ (ton) : trois morceaux dans un seul mot.', lecon: 11 },
          { ar: 'وَانْحَرْ', tr: 'wanḥar', fr: 'et sacrifie', k: 'c', regle: 'L’impératif', mot: ['نَحَرَ', 'sacrifier', '🐑'], de: ['تَنْحَرُ', 'tu sacrifies'], a: ['اِنْحَرْ', 'sacrifie !'], note: 'وَ (et) + اِنْحَرْ. Après وَ, le اِ ne se prononce pas.', lecon: 'conj' },
        ],
      },
      {
        id: 'lam-yalid', illu: '☝️', ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', fr: '[Il n’a jamais|0] [engendré|1], [et n’a pas|2] [été engendré|3].',
        astuce: 'Sourate 112, verset 3.',
        mots: [
          { ar: 'لَمْ', tr: 'lam', fr: 'n’a pas', k: 'g', regle: 'La négation du passé', note: 'لَمْ + verbe au présent (fin en ـْ) = n’a pas … (au passé).' },
          { ar: 'يَلِدْ', tr: 'yalid', fr: 'engendré', k: 'c', regle: 'Après لَمْ', mot: ['وَلَدَ', 'engendrer', '👶'], de: ['يَلِدُ', 'il engendre'], a: ['لَمْ يَلِدْ', 'il n’a pas engendré'], note: 'Après لَمْ, la fin du verbe devient ـْ.' },
          { ar: 'وَلَمْ', tr: 'wa-lam', fr: 'et n’a pas', k: 'g', regle: 'La négation du passé', note: 'وَ (et) + لَمْ.' },
          { ar: 'يُولَدْ', tr: 'yoûlad', fr: 'été engendré', k: 'c', regle: 'Le passif', mot: ['وَلَدَ', 'engendrer', '👶'], de: ['يَلِدُ', 'il engendre'], a: ['يُولَدُ', 'il est engendré'], note: 'Voyelle « ou » au début : l’action est subie (passif).' },
        ],
      },
      {
        id: 'lam-yakun', illu: '☝️🟰', ar: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ', fr: '[Et|0] [nul|4] [n’est|1] [égal|3] [à Lui|2].',
        astuce: 'Sourate 112, verset 4. Mot à mot : « et n’a pas été, pour Lui, égal, personne ».',
        mots: [
          { ar: 'وَلَمْ', tr: 'wa-lam', fr: 'et … pas', k: 'g', regle: 'La négation du passé', note: 'وَ (et) + لَمْ (n’a pas).' },
          { ar: 'يَكُنْ', tr: 'yakoun', fr: 'été', k: 'c', regle: 'Après لَمْ', mot: ['كَانَ', 'être', '✨'], de: ['يَكُونُ', 'il est'], a: ['لَمْ يَكُنْ', 'il n’a pas été'], note: 'Après لَمْ, le « oû » long devient court : يَكُنْ.' },
          { ar: 'لَهُ', tr: 'lahou', fr: 'à Lui', k: 'g', regle: 'Les pronoms attachés', de: ['لِ', 'à, pour'], a: ['لَهُ', 'à lui'], note: 'لِ + هُ (lui) = لَهُ.', lecon: 11 },
          { ar: 'كُفُوًا', tr: 'koufouwan', fr: 'égal', k: 'v', img: '🟰', base: 'كُفُو', note: 'Égal, équivalent.' },
          { ar: 'أَحَدٌ', tr: 'aḥadoun', fr: 'nul, personne', k: 'v', img: '1️⃣', base: 'أَحَد', note: 'أَحَد = un, quelqu’un. Avec la négation : personne.' },
        ],
      },
      {
        id: 'naas', illu: '🛡️👥', ar: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', fr: '[Dis|0] : [je cherche protection|1] [auprès du Seigneur|2] [des hommes|3].',
        astuce: 'Sourate 114, verset 1.',
        mots: [
          { ar: 'قُلْ', tr: 'qoul', fr: 'dis !', k: 'c', regle: 'L’impératif', mot: ['قَالَ', 'dire', '💬'], de: ['تَقُولُ', 'tu dis'], a: ['قُلْ', 'dis !'], note: 'On enlève le ت du présent, et le « oû » long devient court.', lecon: 'conj' },
          { ar: 'أَعُوذُ', tr: 'a‘oûdhou', fr: 'je cherche protection', k: 'c', regle: 'La personne', mot: ['عَاذَ', 'chercher protection', '🛡️'], de: ['يَعُوذُ', 'il cherche protection'], a: ['أَعُوذُ', 'je cherche protection'], note: 'أ au début = je. Comme dans أَعُوذُ بِاللَّهِ.', lecon: 'conj' },
          { ar: 'بِرَبِّ', tr: 'birabbi', fr: 'auprès du Seigneur (de)', k: 'g', regle: 'بِ + idafa', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبّ', 'Seigneur'], a: ['بِرَبِّ النَّاسِ', 'auprès du Seigneur des hommes'], note: 'بِ = auprès de, par. Puis deux noms collés : « Seigneur des hommes ».', lecon: 12 },
          { ar: 'النَّاسِ', tr: 'an-nâsi', fr: 'des hommes', k: 'v', img: '👥', base: 'النَّاس', note: 'النَّاس = les gens, les hommes.' },
        ],
      },
      {
        id: 'khousr', illu: '⏳📉', ar: 'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ', fr: '[Certes|0], [l’homme|1] est [en|2] [perdition|3].',
        astuce: 'Sourate 103, verset 2.',
        mots: [
          { ar: 'إِنَّ', tr: 'inna', fr: 'certes', k: 'g', regle: 'إِنَّ : certes', note: 'إِنَّ insiste. Le nom qui suit finit en « -a » : الْإِنْسَانَ.' },
          { ar: 'الْإِنْسَانَ', tr: 'al-insâna', fr: 'l’homme', k: 'v', img: '🧑', base: 'إِنْسَان', note: 'إِنْسَان = l’être humain.' },
          { ar: 'لَفِي', tr: 'lafî', fr: 'vraiment dans', k: 'g', regle: 'لَ d’insistance', de: ['فِي', 'dans'], a: ['لَفِي', 'vraiment dans'], note: 'لَ collé devant ajoute encore de la force, avec إِنَّ.', lecon: 8 },
          { ar: 'خُسْرٍ', tr: 'khousrin', fr: 'perdition', k: 'v', img: '📉', base: 'خُسْر', note: 'خُسْر = la perte. Après فِي, la fin est « -in ».' },
        ],
      },
      {
        id: 'iqra', illu: '📖✍️🌍', ar: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', fr: '[Lis|0], [au nom|1] [de ton Seigneur|2] [qui|3] [a créé|4].',
        astuce: 'Sourate 96, verset 1 : les premiers mots révélés du Coran.',
        mots: [
          { ar: 'اقْرَأْ', tr: 'iqra’', fr: 'lis !', k: 'c', regle: 'L’impératif', mot: ['قَرَأَ', 'lire', '📚'], de: ['تَقْرَأُ', 'tu lis'], a: ['اِقْرَأْ', 'lis !'], note: 'On enlève le ت et on met اِ devant. C’est le nom de cette app : Iqra !', lecon: 'conj' },
          { ar: 'بِاسْمِ', tr: 'bismi', fr: 'au nom', k: 'g', regle: 'بِ : avec, par', mot: ['اِسْم', 'un nom', '🏷️'], de: ['اِسْم', 'un nom'], a: ['بِاسْمِ', 'au nom de'], note: 'Ici l’alif reste écrit (dans la basmala, il tombe), mais il ne se prononce pas.', lecon: 8 },
          { ar: 'رَبِّكَ', tr: 'rabbika', fr: 'de ton Seigneur', k: 'g', regle: 'Les pronoms attachés', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبّ', 'Seigneur'], a: ['رَبِّكَ', 'ton Seigneur'], note: 'ـكَ collé à la fin = ton.', lecon: 11 },
          { ar: 'الَّذِي', tr: 'alladhî', fr: 'qui', k: 'g', regle: 'Le relatif', note: 'الَّذِي = qui, celui qui (masculin). Un des mots les plus fréquents du Coran.' },
          { ar: 'خَلَقَ', tr: 'khalaqa', fr: 'a créé', k: 'c', regle: 'Le passé', mot: ['خَلَقَ', 'créer', '🌍'], note: 'خَلَقَ = il a créé : passé, personne « il ».', lecon: 13 },
        ],
      },
    ],
  },
];

// Liste à plat, avec le groupe de chaque phrase
const PHRASES = PHR_GROUPS.flatMap(g => g.phrases.map(p => Object.assign(p, { group: g })));
