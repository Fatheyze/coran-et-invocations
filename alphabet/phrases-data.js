/* Iqra · Phrases à décoder : une phrase en arabe, on touche chaque mot pour le comprendre.

   Pour ajouter une phrase : copie un bloc { id, ar, fr, mots } dans le bon groupe.
   - id    : unique et définitif (il sert à garder la progression).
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
        id: 'fille-lit', ar: 'بِنْتٌ صَغِيرَةٌ تَقْرَأُ كِتَابًا', fr: 'Une [petite|1] [fille|0] [lit|2] [un livre|3].',
        mots: [
          { ar: 'بِنْتٌ', tr: 'bintoun', fr: 'une fille', k: 'v', img: '👧', base: 'بِنْت' },
          { ar: 'صَغِيرَةٌ', tr: 'ṣaghîratoun', fr: 'petite', k: 'g', regle: 'Le féminin', mot: ['صَغِير', 'petit', '🐭'], de: ['صَغِير', 'petit'], a: ['صَغِيرَة', 'petite'], note: 'La fille est au féminin, alors l’adjectif aussi : on ajoute ة (ta marbouta).', lecon: 3 },
          { ar: 'تَقْرَأُ', tr: 'taqra’ou', fr: 'lit', k: 'c', regle: 'La personne', mot: ['قَرَأَ', 'lire', '📚'], de: ['يَقْرَأُ', 'il lit'], a: ['تَقْرَأُ', 'elle lit'], note: 'Au présent, la première lettre dit qui agit : ي = il, ت = elle.', lecon: 'conj' },
          { ar: 'كِتَابًا', tr: 'kitâban', fr: 'un livre', k: 'v', img: '📕', base: 'كِتَاب', note: 'La fin « -an » montre que c’est ce qu’on lit (le complément).' },
        ],
      },
      {
        id: 'grande-maison', ar: 'هٰذَا بَيْتٌ كَبِيرٌ', fr: '[C’est|0] [une grande|2] [maison|1].',
        astuce: 'Pas de verbe « être » en arabe au présent : « ceci maison grande » suffit.',
        mots: [
          { ar: 'هٰذَا', tr: 'hâdhâ', fr: 'c’est, ceci', k: 'g', regle: 'Le démonstratif', note: 'هٰذَا veut dire « ceci, c’est », devant un nom masculin.', lecon: 4 },
          { ar: 'بَيْتٌ', tr: 'baytoun', fr: 'une maison', k: 'v', img: '🏠', base: 'بَيْت', note: 'En arabe, « maison » est un mot masculin.' },
          { ar: 'كَبِيرٌ', tr: 'kabîroun', fr: 'grand', k: 'v', img: '🐘', base: 'كَبِير', note: 'L’adjectif se met après le nom.' },
        ],
      },
      {
        id: 'voiture-neuve', ar: 'هٰذِهِ سَيَّارَةٌ جَدِيدَةٌ', fr: '[C’est|0] [une voiture|1] [neuve|2].',
        mots: [
          { ar: 'هٰذِهِ', tr: 'hâdhihi', fr: 'c’est, ceci', k: 'g', regle: 'Le démonstratif féminin', de: ['هٰذَا', 'ceci (masculin)'], a: ['هٰذِهِ', 'ceci (féminin)'], note: 'سَيَّارَة finit par ة : elle est féminine, alors on dit هٰذِهِ.', lecon: 4 },
          { ar: 'سَيَّارَةٌ', tr: 'sayyâratoun', fr: 'une voiture', k: 'v', img: '🚗', base: 'سَيَّارَة' },
          { ar: 'جَدِيدَةٌ', tr: 'djadîdatoun', fr: 'neuve', k: 'g', regle: 'Le féminin', mot: ['جَدِيد', 'neuf, nouveau', '✨'], de: ['جَدِيد', 'neuf'], a: ['جَدِيدَة', 'neuve'], note: 'La voiture est féminine : l’adjectif prend ة lui aussi.', lecon: 7 },
        ],
      },
      {
        id: 'garcon-maison', ar: 'الْوَلَدُ فِي الْبَيْتِ', fr: '[Le garçon|0] est [dans|1] [la maison|2].',
        astuce: 'Encore une phrase sans verbe : le « est » français n’a pas de mot en arabe.',
        mots: [
          { ar: 'الْوَلَدُ', tr: 'al-waladou', fr: 'le garçon', k: 'g', regle: 'L’article الْ', mot: ['وَلَد', 'un garçon', '👦'], de: ['وَلَدٌ', 'un garçon'], a: ['الْوَلَدُ', 'le garçon'], note: 'الْ devant un nom veut dire « le, la ». Le « -oun » de la fin (tanwin) disparaît.', lecon: 2 },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans. Le nom qui suit finit en « -i » : الْبَيْتِ.', lecon: 8 },
          { ar: 'الْبَيْتِ', tr: 'al-bayti', fr: 'la maison', k: 'v', img: '🏠', base: 'بَيْت' },
        ],
      },
      {
        id: 'eleve-prof', ar: 'أَنَا طَالِبٌ وَأَنْتَ مُعَلِّمٌ', fr: '[Je|0] suis [élève|1] [et tu|2] es [professeur|3].',
        mots: [
          { ar: 'أَنَا', tr: 'anâ', fr: 'je, moi', k: 'g', regle: 'Les pronoms', note: 'أَنَا = je, moi.', lecon: 5 },
          { ar: 'طَالِبٌ', tr: 'ṭâliboun', fr: 'un élève', k: 'v', img: '🎒', base: 'طَالِب' },
          { ar: 'وَأَنْتَ', tr: 'wa-anta', fr: 'et toi', k: 'g', regle: 'Les pronoms', de: ['أَنْتَ', 'tu, toi'], a: ['وَأَنْتَ', 'et toi'], note: 'وَ veut dire « et ». Il se colle toujours au mot qui suit.', lecon: 5 },
          { ar: 'مُعَلِّمٌ', tr: 'mou‘allimoun', fr: 'un professeur', k: 'v', img: '🧑‍🏫', base: 'مُعَلِّم' },
        ],
      },
      {
        id: 'chat-table', ar: 'الْقِطُّ تَحْتَ الطَّاوِلَةِ', fr: '[Le chat|0] est [sous|1] [la table|2].',
        mots: [
          { ar: 'الْقِطُّ', tr: 'al-qiṭṭou', fr: 'le chat', k: 'v', img: '🐱', base: 'قِطّ' },
          { ar: 'تَحْتَ', tr: 'taḥta', fr: 'sous', k: 'g', regle: 'Les prépositions', note: 'تَحْتَ = sous. Son contraire : فَوْقَ = au-dessus.', lecon: 8 },
          { ar: 'الطَّاوِلَةِ', tr: 'aṭ-ṭâwilati', fr: 'la table', k: 'v', img: '🪑', base: 'طَاوِلَة', note: 'Devant ط, le ل de الْ ne se prononce pas : on dit « aṭ-ṭâwila » (lettre solaire).' },
        ],
      },
      {
        id: 'frere-soeur', ar: 'عِنْدِي أَخٌ وَأُخْتٌ', fr: '[J’ai|0] [un frère|1] [et une sœur|2].',
        mots: [
          { ar: 'عِنْدِي', tr: '‘indî', fr: 'j’ai', k: 'g', regle: 'Avoir : عِنْدَ', de: ['عِنْدَ', 'chez'], a: ['عِنْدِي', 'chez moi = j’ai'], note: 'L’arabe dit « chez moi un frère » pour « j’ai un frère ». عِنْدَكَ = tu as.', lecon: 9 },
          { ar: 'أَخٌ', tr: 'akhoun', fr: 'un frère', k: 'v', img: '👦', base: 'أَخ' },
          { ar: 'وَأُخْتٌ', tr: 'wa-oukhtoun', fr: 'et une sœur', k: 'v', img: '👧', base: 'أُخْت', note: 'وَ (et) est collé au mot.' },
        ],
      },
    ],
  },
  {
    id: 'verbes', titre: 'Avec des verbes', emoji: '🏃', color: '#E2672C',
    phrases: [
      {
        id: 'fille-ecole', ar: 'ذَهَبَتِ الْبِنْتُ إِلَى الْمَدْرَسَةِ', fr: '[La fille|1] [est allée|0] [à|2] [l’école|3].',
        astuce: 'Dans la phrase verbale, le verbe vient en premier.',
        mots: [
          { ar: 'ذَهَبَتِ', tr: 'dhahabati', fr: 'est allée', k: 'c', regle: 'Le passé · il ou elle', mot: ['ذَهَبَ', 'aller', '🚶'], de: ['ذَهَبَ', 'il est allé'], a: ['ذَهَبَتْ', 'elle est allée'], note: 'ـَتْ à la fin = elle. Devant الْ, on dit « -ti » pour lier les mots.', lecon: 13 },
          { ar: 'الْبِنْتُ', tr: 'al-bintou', fr: 'la fille', k: 'v', img: '👧', base: 'بِنْت' },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à, vers', k: 'g', regle: 'Les prépositions', note: 'إِلَى = vers, à (pour aller quelque part).', lecon: 8 },
          { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', fr: 'l’école', k: 'v', img: '🏫', base: 'مَدْرَسَة' },
        ],
      },
      {
        id: 'enfant-lait', ar: 'يَشْرَبُ الطِّفْلُ الْحَلِيبَ', fr: '[L’enfant|1] [boit|0] [le lait|2].',
        mots: [
          { ar: 'يَشْرَبُ', tr: 'yachrabou', fr: 'boit', k: 'c', regle: 'Le présent', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['يَشْرَبُ', 'il boit'], note: 'Au présent, on ajoute une lettre devant : ي pour « il ».', lecon: 'conj' },
          { ar: 'الطِّفْلُ', tr: 'aṭ-ṭiflou', fr: 'l’enfant', k: 'v', img: '👶', base: 'طِفْل' },
          { ar: 'الْحَلِيبَ', tr: 'al-ḥalîba', fr: 'le lait', k: 'v', img: '🥛', base: 'حَلِيب', note: 'La fin « -a » : c’est ce qui est bu (le complément).' },
        ],
      },
      {
        id: 'lettre-mere', ar: 'أَكْتُبُ رِسَالَةً إِلَى أُمِّي', fr: '[J’écris|0] [une lettre|1] [à|2] [ma mère|3].',
        mots: [
          { ar: 'أَكْتُبُ', tr: 'aktoubou', fr: 'j’écris', k: 'c', regle: 'La personne', mot: ['كَتَبَ', 'écrire', '✍️'], de: ['يَكْتُبُ', 'il écrit'], a: ['أَكْتُبُ', 'j’écris'], note: 'Au présent, أ au début = je.', lecon: 'conj' },
          { ar: 'رِسَالَةً', tr: 'risâlatan', fr: 'une lettre', k: 'v', img: '✉️', base: 'رِسَالَة' },
          { ar: 'إِلَى', tr: 'ilâ', fr: 'à', k: 'g', regle: 'Les prépositions', note: 'إِلَى = à, vers.', lecon: 8 },
          { ar: 'أُمِّي', tr: 'oummî', fr: 'ma mère', k: 'g', regle: 'Les pronoms attachés', mot: ['أُمّ', 'une mère', '👩'], de: ['أُمّ', 'une mère'], a: ['أُمِّي', 'ma mère'], note: 'ـِي collé à la fin d’un nom = mon, ma.', lecon: 11 },
        ],
      },
      {
        id: 'jouer-jardin', ar: 'نَحْنُ نَلْعَبُ فِي الْحَدِيقَةِ', fr: '[Nous|0] [jouons|1] [dans|2] [le jardin|3].',
        mots: [
          { ar: 'نَحْنُ', tr: 'naḥnou', fr: 'nous', k: 'g', regle: 'Les pronoms', note: 'نَحْنُ = nous.', lecon: 17 },
          { ar: 'نَلْعَبُ', tr: 'nal‘abou', fr: 'jouons', k: 'c', regle: 'La personne', mot: ['لَعِبَ', 'jouer', '⚽'], de: ['يَلْعَبُ', 'il joue'], a: ['نَلْعَبُ', 'nous jouons'], note: 'Au présent, ن au début = nous.', lecon: 'conj' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْحَدِيقَةِ', tr: 'al-ḥadîqati', fr: 'le jardin', k: 'v', img: '🌳', base: 'حَدِيقَة' },
        ],
      },
      {
        id: 'prof-porte', ar: 'فَتَحَ الْمُعَلِّمُ الْبَابَ', fr: '[Le professeur|1] [a ouvert|0] [la porte|2].',
        mots: [
          { ar: 'فَتَحَ', tr: 'fataḥa', fr: 'a ouvert', k: 'c', regle: 'Le passé', mot: ['فَتَحَ', 'ouvrir', '🔓'], de: ['يَفْتَحُ', 'il ouvre'], a: ['فَتَحَ', 'il a ouvert'], note: 'Au passé avec « il », rien devant : juste les 3 lettres de la racine ف ت ح.', lecon: 13 },
          { ar: 'الْمُعَلِّمُ', tr: 'al-mou‘allimou', fr: 'le professeur', k: 'v', img: '🧑‍🏫', base: 'مُعَلِّم' },
          { ar: 'الْبَابَ', tr: 'al-bâba', fr: 'la porte', k: 'v', img: '🚪', base: 'بَاب', note: 'La fin « -a » : c’est ce qui est ouvert (le complément).' },
        ],
      },
      {
        id: 'livre-bureau', ar: 'كِتَابُ الطَّالِبِ عَلَى الْمَكْتَبِ', fr: '[Le livre|0] [de l’élève|1] est [sur|2] [le bureau|3].',
        mots: [
          { ar: 'كِتَابُ', tr: 'kitâbou', fr: 'le livre (de)', k: 'g', regle: 'L’idafa', mot: ['كِتَاب', 'un livre', '📕'], de: ['كِتَابٌ', 'un livre'], a: ['كِتَابُ الطَّالِبِ', 'le livre de l’élève'], note: 'Deux noms collés = « le … de … ». Le premier n’a ni الْ ni « -oun ».', lecon: 12 },
          { ar: 'الطَّالِبِ', tr: 'aṭ-ṭâlibi', fr: 'de l’élève', k: 'v', img: '🎒', base: 'طَالِب' },
          { ar: 'عَلَى', tr: '‘alâ', fr: 'sur', k: 'g', regle: 'Les prépositions', note: 'عَلَى = sur.', lecon: 8 },
          { ar: 'الْمَكْتَبِ', tr: 'al-maktabi', fr: 'le bureau', k: 'v', img: '🗄️', base: 'مَكْتَب', note: 'Même racine que كِتَاب (ك ت ب) : le bureau, c’est « l’endroit où l’on écrit ».' },
        ],
      },
      {
        id: 'pas-cafe', ar: 'مَا شَرِبْتُ الْقَهْوَةَ', fr: 'Je [n’ai pas|0] [bu|1] [le café|2].',
        mots: [
          { ar: 'مَا', tr: 'mâ', fr: 'ne … pas', k: 'g', regle: 'La négation', note: 'مَا devant un verbe au passé = ne … pas.', lecon: 16 },
          { ar: 'شَرِبْتُ', tr: 'charibtou', fr: 'j’ai bu', k: 'c', regle: 'Le passé · je', mot: ['شَرِبَ', 'boire', '🥤'], de: ['شَرِبَ', 'il a bu'], a: ['شَرِبْتُ', 'j’ai bu'], note: 'ـْتُ à la fin du verbe au passé = je.', lecon: 14 },
          { ar: 'الْقَهْوَةَ', tr: 'al-qahwata', fr: 'le café', k: 'v', img: '☕', base: 'قَهْوَة' },
        ],
      },
    ],
  },
  {
    id: 'loin', titre: 'Plus loin', emoji: '🚀', color: '#14946B',
    phrases: [
      {
        id: 'grande-ville', ar: 'هَلْ تَسْكُنُ فِي مَدِينَةٍ كَبِيرَةٍ؟', fr: '[Est-ce que|0] [tu habites|1] [dans|2] [une grande|4] [ville|3] ?',
        mots: [
          { ar: 'هَلْ', tr: 'hal', fr: 'est-ce que', k: 'g', regle: 'Les questions', note: 'هَلْ au début = une question à laquelle on répond par oui ou non.', lecon: 10 },
          { ar: 'تَسْكُنُ', tr: 'taskounou', fr: 'tu habites', k: 'c', regle: 'La personne', mot: ['سَكَنَ', 'habiter', '🏘️'], de: ['يَسْكُنُ', 'il habite'], a: ['تَسْكُنُ', 'tu habites'], note: 'ت au début = tu (ou elle). Ici on parle à quelqu’un : c’est « tu ».', lecon: 'conj' },
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans. Après lui, le nom finit en « -in » : مَدِينَةٍ.', lecon: 8 },
          { ar: 'مَدِينَةٍ', tr: 'madînatin', fr: 'une ville', k: 'v', img: '🏙️', base: 'مَدِينَة' },
          { ar: 'كَبِيرَةٍ', tr: 'kabîratin', fr: 'grande', k: 'g', regle: 'L’adjectif', mot: ['كَبِير', 'grand', '🐘'], de: ['كَبِير', 'grand'], a: ['كَبِيرَة', 'grande'], note: 'L’adjectif copie le nom : féminin (ة) et même fin (« -in »).', lecon: 7 },
        ],
      },
      {
        id: 'musulmans-prient', ar: 'الْمُسْلِمُونَ يُصَلُّونَ فِي الْمَسْجِدِ', fr: '[Les musulmans|0] [prient|1] [à|2] [la mosquée|3].',
        mots: [
          { ar: 'الْمُسْلِمُونَ', tr: 'al-mouslimoûna', fr: 'les musulmans', k: 'g', regle: 'Le pluriel régulier', mot: ['مُسْلِم', 'un musulman', '🧑'], de: ['مُسْلِمٌ', 'un musulman'], a: ['مُسْلِمُونَ', 'des musulmans'], note: 'ـُونَ à la fin = pluriel masculin.', lecon: 19 },
          { ar: 'يُصَلُّونَ', tr: 'youṣalloûna', fr: 'prient', k: 'c', regle: 'La personne', mot: ['صَلَّى', 'prier', '🤲'], de: ['يُصَلِّي', 'il prie'], a: ['يُصَلُّونَ', 'ils prient'], note: 'ي au début et ـُونَ à la fin = ils.', lecon: 17 },
          { ar: 'فِي', tr: 'fî', fr: 'dans, à', k: 'g', regle: 'Les prépositions', note: 'فِي = dans, à.', lecon: 8 },
          { ar: 'الْمَسْجِدِ', tr: 'al-masdjidi', fr: 'la mosquée', k: 'v', img: '🕌', base: 'مَسْجِد' },
        ],
      },
      {
        id: 'deux-chambres', ar: 'فِي الْبَيْتِ غُرْفَتَانِ', fr: '[Dans|0] [la maison|1], il y a [deux chambres|2].',
        astuce: 'فِي + un lieu au début de la phrase = « il y a … dans ».',
        mots: [
          { ar: 'فِي', tr: 'fî', fr: 'dans', k: 'g', regle: 'Les prépositions', note: 'فِي = dans.', lecon: 8 },
          { ar: 'الْبَيْتِ', tr: 'al-bayti', fr: 'la maison', k: 'v', img: '🏠', base: 'بَيْت' },
          { ar: 'غُرْفَتَانِ', tr: 'ghourfatâni', fr: 'deux chambres', k: 'g', regle: 'Le duel', mot: ['غُرْفَة', 'une chambre', '🛏️'], de: ['غُرْفَةٌ', 'une chambre'], a: ['غُرْفَتَانِ', 'deux chambres'], note: 'ـَانِ à la fin = deux. Le ة redevient un ت normal.', lecon: 18 },
        ],
      },
      {
        id: 'bois-eau', ar: 'اِشْرَبِ الْمَاءَ يَا أَحْمَدُ', fr: '[Bois|0] [l’eau|1], [Ahmed|3] !',
        mots: [
          { ar: 'اِشْرَبِ', tr: 'ichrabi', fr: 'bois !', k: 'c', regle: 'L’impératif', mot: ['شَرِبَ', 'boire', '🥤'], de: ['تَشْرَبُ', 'tu bois'], a: ['اِشْرَبْ', 'bois !'], note: 'Pour donner un ordre : on enlève le ت du présent et on met اِ devant. Devant الْ, on dit « -bi ».', lecon: 'conj' },
          { ar: 'الْمَاءَ', tr: 'al-mâ’a', fr: 'l’eau', k: 'v', img: '💧', base: 'مَاء' },
          { ar: 'يَا', tr: 'yâ', fr: 'ô (on appelle)', k: 'g', regle: 'L’appel', note: 'يَا devant un nom = on appelle quelqu’un. Le français ne le traduit pas.' },
          { ar: 'أَحْمَدُ', tr: 'aḥmadou', fr: 'Ahmed', k: 'v', img: '🧒', note: 'Un prénom : il vient de la même racine que الْحَمْد (la louange).' },
        ],
      },
    ],
  },
  {
    id: 'coran', titre: 'Dans le Coran', emoji: '📖', color: '#B8860B',
    phrases: [
      {
        id: 'basmala', ar: 'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ', fr: '[Au nom|0] [d’Allah|1], [le Tout Miséricordieux|2], [le Très Miséricordieux|3].',
        astuce: 'الرَّحْمٰن et الرَّحِيم viennent de la même racine ر ح م : la miséricorde.',
        mots: [
          { ar: 'بِسْمِ', tr: 'bismi', fr: 'au nom de', k: 'g', regle: 'بِ : avec, par', mot: ['اِسْم', 'un nom', '🏷️'], de: ['اِسْم', 'un nom'], a: ['بِسْمِ', 'au nom de'], note: 'بِ + اِسْم : l’alif du début tombe à l’écrit.', lecon: 8 },
          { ar: 'اللَّهِ', tr: 'allâhi', fr: 'd’Allah', k: 'v', img: '☝️', base: 'اللَّه', note: 'Après « au nom de », le nom finit en « -i ».' },
          { ar: 'الرَّحْمٰنِ', tr: 'ar-raḥmâni', fr: 'le Tout Miséricordieux', k: 'v', img: '🌧️', base: 'الرَّحْمٰن', note: 'Une miséricorde immense, qui touche tout.' },
          { ar: 'الرَّحِيمِ', tr: 'ar-raḥîmi', fr: 'le Très Miséricordieux', k: 'v', img: '🤍', base: 'الرَّحِيم', note: 'Une miséricorde qui dure, envers les croyants.' },
        ],
      },
      {
        id: 'hamd', ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', fr: '[La louange|0] est [à Allah|1], [Seigneur|2] [des mondes|3].',
        astuce: 'Sourate 1, verset 2.',
        mots: [
          { ar: 'الْحَمْدُ', tr: 'al-ḥamdou', fr: 'la louange', k: 'v', img: '🤲', base: 'حَمْد' },
          { ar: 'لِلَّهِ', tr: 'lillâhi', fr: 'à Allah', k: 'g', regle: 'لِ : à, pour', de: ['اللَّه', 'Allah'], a: ['لِلَّهِ', 'à Allah, pour Allah'], note: 'لِ veut dire « à, pour ». Il se colle au mot.', lecon: 8 },
          { ar: 'رَبِّ', tr: 'rabbi', fr: 'Seigneur (de)', k: 'g', regle: 'L’idafa', mot: ['رَبّ', 'Seigneur', '👑'], de: ['رَبّ', 'Seigneur'], a: ['رَبِّ الْعَالَمِينَ', 'Seigneur des mondes'], note: 'Deux noms collés = « le … de … ».', lecon: 12 },
          { ar: 'الْعَالَمِينَ', tr: 'al-‘âlamîna', fr: 'des mondes', k: 'g', regle: 'Le pluriel régulier', mot: ['عَالَم', 'un monde', '🌍'], de: ['عَالَم', 'un monde'], a: ['عَالَمِينَ', 'des mondes'], note: 'ـِينَ = pluriel masculin quand le mot n’est pas le sujet.', lecon: 19 },
        ],
      },
      {
        id: 'ikhlas', ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', fr: '[Dis|0] : [Il|1] est [Allah|2], [Unique|3].',
        astuce: 'Sourate 112, verset 1.',
        mots: [
          { ar: 'قُلْ', tr: 'qoul', fr: 'dis !', k: 'c', regle: 'L’impératif', mot: ['قَالَ', 'dire', '💬'], de: ['تَقُولُ', 'tu dis'], a: ['قُلْ', 'dis !'], note: 'Pour l’ordre, on enlève le ت du présent. Le « oû » long devient court.', lecon: 'conj' },
          { ar: 'هُوَ', tr: 'houwa', fr: 'il, lui', k: 'g', regle: 'Les pronoms', note: 'هُوَ = il, lui.', lecon: 5 },
          { ar: 'اللَّهُ', tr: 'allâhou', fr: 'Allah', k: 'v', img: '☝️', base: 'اللَّه' },
          { ar: 'أَحَدٌ', tr: 'aḥadoun', fr: 'Unique', k: 'v', img: '1️⃣', base: 'أَحَد' },
        ],
      },
    ],
  },
];

// Liste à plat, avec le groupe de chaque phrase
const PHRASES = PHR_GROUPS.flatMap(g => g.phrases.map(p => Object.assign(p, { group: g })));
