/* Harfi : données de l'app (lettres, étapes, mots).
   Pour ajouter des mots ou modifier un texte, c'est ici. */

// Voyelles et signes
const MARKS = {
  a:   { key: 'a',   label: 'Fatha',  ar: 'َ', tr: 'a',   icon: 'َ' },
  i:   { key: 'i',   label: 'Kasra',  ar: 'ِ', tr: 'i',   icon: 'ِ' },
  u:   { key: 'u',   label: 'Damma',  ar: 'ُ', tr: 'ou',  icon: 'ُ' },
  aa:  { key: 'aa',  label: 'â long', ar: 'َا', tr: 'â',  icon: 'َا' },
  ii:  { key: 'ii',  label: 'î long', ar: 'ِي', tr: 'î',  icon: 'ِي' },
  uu:  { key: 'uu',  label: 'oû long',ar: 'ُو', tr: 'oû', icon: 'ُو' },
  o:   { key: 'o',   label: 'Soukoune', ar: 'ْ', tr: '',   icon: 'ْ' },
  an:  { key: 'an',  label: 'Tanwin a', ar: 'ًا', tr: 'an',  icon: 'ً' },
  in:  { key: 'in',  label: 'Tanwin i', ar: 'ٍ', tr: 'in',  icon: 'ٍ' },
  un:  { key: 'un',  label: 'Tanwin ou',ar: 'ٌ', tr: 'oun', icon: 'ٌ' },
};
const SHADDA = 'ّ';

// Les 28 lettres. zone = point d'articulation (voir ZONES)
const LETTERS = {
  'ب': { name: 'Ba',    ar: 'باء',  tr: 'b',  zone: 'levres',   tip: 'Comme le « b » français.' },
  'ت': { name: 'Ta',    ar: 'تاء',  tr: 't',  zone: 'dents',    tip: 'Comme le « t » français, langue contre les dents du haut.' },
  'ل': { name: 'Lam',   ar: 'لام',  tr: 'l',  zone: 'gencive',  tip: 'Comme le « l » français.' },
  'ج': { name: 'Jim',   ar: 'جيم',  tr: 'dj', zone: 'palais',   tip: 'Un « dj » comme dans « djinn ».' },
  'ش': { name: 'Chin',  ar: 'شين',  tr: 'ch', zone: 'palais',   tip: 'Comme le « ch » de « chat ».' },
  'ي': { name: 'Ya',    ar: 'ياء',  tr: 'y',  zone: 'palais',   tip: 'Comme le « y » de « yaourt ». Sert aussi au son long « î ».' },
  'ق': { name: 'Qaf',   ar: 'قاف',  tr: 'q',  zone: 'luette',   tip: 'Un « k » très profond, tout au fond de la bouche, sans souffle.' },
  'ك': { name: 'Kaf',   ar: 'كاف',  tr: 'k',  zone: 'voile',    tip: 'Comme le « k » français.' },
  'خ': { name: 'Kha',   ar: 'خاء',  tr: 'kh', zone: 'gorgeHaut',tip: 'Comme la « jota » espagnole, un raclement léger.' },
  'و': { name: 'Waw',   ar: 'واو',  tr: 'w',  zone: 'levres',   tip: 'Comme le « w » de « week-end ». Sert aussi au son long « oû ».' },
  'ف': { name: 'Fa',    ar: 'فاء',  tr: 'f',  zone: 'levreDent',tip: 'Comme le « f » français.' },
  'م': { name: 'Mim',   ar: 'ميم',  tr: 'm',  zone: 'levres',   tip: 'Comme le « m » français.' },
  'ر': { name: 'Ra',    ar: 'راء',  tr: 'r',  zone: 'gencive',  tip: 'Un « r » roulé, comme en espagnol.' },
  'ن': { name: 'Noun',  ar: 'نون',  tr: 'n',  zone: 'gencive',  tip: 'Comme le « n » français.' },
  'غ': { name: 'Ghayn', ar: 'غين',  tr: 'gh', zone: 'gorgeHaut',tip: 'Comme le « r » parisien, grasseyé.' },
  'ز': { name: 'Zay',   ar: 'زاي',  tr: 'z',  zone: 'sifflante',tip: 'Comme le « z » de « zoo ».' },
  'س': { name: 'Sin',   ar: 'سين',  tr: 's',  zone: 'sifflante',tip: 'Comme le « s » de « soleil ».' },
  'ص': { name: 'Sad',   ar: 'صاد',  tr: 'ṣ',  zone: 'sifflante',tip: 'Un « s » épais : la langue se creuse, le son devient grave.' },
  'ذ': { name: 'Dhal',  ar: 'ذال',  tr: 'dh', zone: 'pointeDents', tip: 'Le « th » anglais de « this » : la langue sort un peu entre les dents.' },
  'ث': { name: 'Tha',   ar: 'ثاء',  tr: 'th', zone: 'pointeDents', tip: 'Le « th » anglais de « think » : la langue sort un peu entre les dents.' },
  'ظ': { name: 'Dha',   ar: 'ظاء',  tr: 'ẓ',  zone: 'pointeDents', tip: 'Un « dh » épais et grave, langue entre les dents.' },
  'د': { name: 'Dal',   ar: 'دال',  tr: 'd',  zone: 'dents',    tip: 'Comme le « d » français.' },
  'ض': { name: 'Dad',   ar: 'ضاد',  tr: 'ḍ',  zone: 'cote',     tip: 'Un « d » épais : le côté de la langue appuie contre les molaires.' },
  'ط': { name: 'Ta (épais)', ar: 'طاء', tr: 'ṭ', zone: 'dents', tip: 'Un « t » épais et grave, langue creusée.' },
  'ا': { name: 'Alif',  ar: 'ألف',  tr: '',   zone: 'gorgeBas', tip: 'Porte la hamza (petit coup de glotte) : أَ a, إِ i, أُ ou. Sert aussi au son long « â ».' },
  'ه': { name: 'Ha',    ar: 'هاء',  tr: 'h',  zone: 'gorgeBas', tip: 'Un « h » soufflé, comme en anglais « hello ».' },
  'ع': { name: '‘Ayn',  ar: 'عين',  tr: '‘',  zone: 'gorgeMilieu', tip: 'Un son serré du milieu de la gorge, propre à l\'arabe.' },
  'ح': { name: 'Ḥa',    ar: 'حاء',  tr: 'ḥ',  zone: 'gorgeMilieu', tip: 'Un « h » chaud et soufflé du milieu de la gorge, comme pour embuer une vitre.' },
};

// Lettres qui ne s'attachent jamais à la lettre suivante
const NON_JOINING = new Set(['ا', 'د', 'ذ', 'ر', 'ز', 'و', 'أ', 'إ']);

// Points d'articulation (coordonnées dans le schéma de profil, viewBox 300x260)
const ZONES = {
  levres:      { x: 52,  y: 127, label: 'Les deux lèvres' },
  levreDent:   { x: 60,  y: 132, label: 'Lèvre du bas contre les dents du haut' },
  pointeDents: { x: 70,  y: 125, label: 'Pointe de la langue entre les dents' },
  sifflante:   { x: 74,  y: 133, label: 'Pointe de la langue derrière les dents du bas (son sifflant)' },
  dents:       { x: 80,  y: 117, label: 'Pointe de la langue contre la base des dents du haut' },
  gencive:     { x: 92,  y: 110, label: 'Bout de la langue contre la gencive du haut' },
  cote:        { x: 118, y: 117, label: 'Côté de la langue contre les molaires' },
  palais:      { x: 135, y: 100, label: 'Milieu de la langue contre le palais' },
  voile:       { x: 168, y: 100, label: 'Arrière de la langue contre le palais mou' },
  luette:      { x: 186, y: 110, label: 'Fond de la langue contre la luette' },
  gorgeHaut:   { x: 200, y: 128, label: 'Haut de la gorge' },
  gorgeMilieu: { x: 205, y: 160, label: 'Milieu de la gorge' },
  gorgeBas:    { x: 207, y: 192, label: 'Bas de la gorge' },
};

const SUN = ['ت','ث','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ل','ن'];
const MOON = ['ا','ب','ج','ح','خ','ع','غ','ف','ق','ك','م','ه','و','ي'];

// Un mot exemple pour chaque lettre avec l'article (étapes 14 et 15)
const ARTICLE_WORDS = {
  'ت': ['التَّوْبَة', 'at-tawba', 'le repentir'],
  'ث': ['الثَّوْب', 'ath-thawb', 'le vêtement'],
  'د': ['الدِّين', 'ad-dîn', 'la religion'],
  'ذ': ['الذِّكْر', 'adh-dhikr', 'le rappel'],
  'ر': ['الرَّبّ', 'ar-rabb', 'le Seigneur'],
  'ز': ['الزَّكَاة', 'az-zakâ', 'l\'aumône'],
  'س': ['السَّمَاء', 'as-samâ\'', 'le ciel'],
  'ش': ['الشَّمْس', 'ach-chams', 'le soleil'],
  'ص': ['الصَّلَاة', 'aṣ-ṣalâ', 'la prière'],
  'ض': ['الضُّحَى', 'aḍ-ḍouḥâ', 'le matin'],
  'ط': ['الطَّيِّب', 'aṭ-ṭayyib', 'le bon'],
  'ظ': ['الظُّلْم', 'aẓ-ẓoulm', 'l\'injustice'],
  'ل': ['اللَّيْل', 'al-layl', 'la nuit'],
  'ن': ['النُّور', 'an-noûr', 'la lumière'],
  'ا': ['الْأَرْض', 'al-\'arḍ', 'la terre'],
  'ب': ['الْبَيْت', 'al-bayt', 'la maison'],
  'ج': ['الْجَنَّة', 'al-djanna', 'le paradis'],
  'ح': ['الْحَمْد', 'al-ḥamd', 'la louange'],
  'خ': ['الْخَيْر', 'al-khayr', 'le bien'],
  'ع': ['الْعِلْم', 'al-‘ilm', 'le savoir'],
  'غ': ['الْغَيْب', 'al-ghayb', 'l\'invisible'],
  'ف': ['الْفَجْر', 'al-fadjr', 'l\'aube'],
  'ق': ['الْقَمَر', 'al-qamar', 'la lune'],
  'ك': ['الْكِتَاب', 'al-kitâb', 'le livre'],
  'م': ['الْمَلِك', 'al-malik', 'le roi'],
  'ه': ['الْهُدَى', 'al-houdâ', 'la guidée'],
  'و': ['الْوَلَد', 'al-walad', 'l\'enfant'],
  'ي': ['الْيَوْم', 'al-yawm', 'le jour'],
};

// Étape 16 : mots du Coran à lire seul
const READ_WORDS = [
  ['بِسْمِ', 'bismi', 'au nom de'],
  ['اللَّهِ', 'llâhi', 'Allah'],
  ['الرَّحْمَٰنِ', 'ar-raḥmâni', 'le Tout Miséricordieux'],
  ['الرَّحِيمِ', 'ar-raḥîmi', 'le Très Miséricordieux'],
  ['الْحَمْدُ', 'al-ḥamdou', 'la louange'],
  ['رَبِّ', 'rabbi', 'Seigneur'],
  ['الْعَالَمِينَ', 'al-‘âlamîna', 'des mondes'],
  ['مَالِكِ', 'mâliki', 'Maître'],
  ['يَوْمِ', 'yawmi', 'du jour'],
  ['الدِّينِ', 'ad-dîni', 'de la rétribution'],
  ['نَعْبُدُ', 'na‘boudou', 'nous adorons'],
  ['نَسْتَعِينُ', 'nasta‘înou', 'nous demandons l\'aide'],
  ['الصِّرَاطَ', 'aṣ-ṣirâṭa', 'le chemin'],
  ['قُلْ', 'qoul', 'dis'],
  ['هُوَ', 'houwa', 'il'],
  ['أَحَدٌ', 'aḥadoun', 'unique'],
  ['كِتَابٌ', 'kitâboun', 'un livre'],
  ['عَلِيمٌ', '‘alîmoun', 'savant'],
  ['غَفُورٌ', 'ghafoûroun', 'pardonneur'],
  ['سَمِيعٌ', 'samî‘oun', 'qui entend tout'],
  ['النَّاسِ', 'an-nâsi', 'les gens'],
  ['الْفَلَقِ', 'al-falaqi', 'l\'aube naissante'],
];

/* Les 16 étapes.
   type : letters (lettres), long, sukun, tanwin, shadda, sun, moon, read */
const STEPS = [
  { n: 1,  type: 'letters', letters: ['ب','ت','ل'], title: 'ب ت ل' },
  { n: 2,  type: 'letters', letters: ['ج','ش','ي'], title: 'ج ش ي' },
  { n: 3,  type: 'letters', letters: ['ق','ك','خ'], title: 'ق ك خ' },
  { n: 4,  type: 'letters', letters: ['و','ف','م'], title: 'و ف م' },
  { n: 5,  type: 'letters', letters: ['ر','ن','غ'], title: 'ر ن غ' },
  { n: 6,  type: 'letters', letters: ['ز','س','ص'], title: 'ز س ص' },
  { n: 7,  type: 'letters', letters: ['ذ','ث','ظ'], title: 'ذ ث ظ' },
  { n: 8,  type: 'letters', letters: ['د','ض','ط'], title: 'د ض ط' },
  { n: 9,  type: 'letters', letters: ['ا','ه','ع','ح'], title: 'ا ه ع ح' },
  { n: 10, type: 'long',   title: 'Les voyelles longues', marks: ['a','i','u','aa','ii','uu'], focus: ['aa','ii','uu'] },
  { n: 11, type: 'sukun',  title: 'Le soukoune', marks: ['a','i','u','o'], focus: ['o'] },
  { n: 12, type: 'tanwin', title: 'Le tanwin', marks: ['a','i','u','an','in','un'], focus: ['an','in','un'] },
  { n: 13, type: 'shadda', title: 'La chadda', marks: ['a','i','u','o'], focus: ['shadda'], shadda: true },
  { n: 14, type: 'sun',    title: 'Les lettres solaires' },
  { n: 15, type: 'moon',   title: 'Les lettres lunaires' },
  { n: 16, type: 'read',   title: 'Je sais lire' },
];

// Cours en bref : textes des étapes de règles
const LESSONS = {
  long: {
    intro: 'Une voyelle courte devient longue quand on la fait suivre d\'une lettre « allongeante ». On tient alors le son deux fois plus longtemps.',
    points: [
      ['بَا', 'bâ', 'Fatha + alif = « â » long'],
      ['بِي', 'bî', 'Kasra + ya = « î » long'],
      ['بُو', 'boû', 'Damma + waw = « oû » long'],
    ],
  },
  sukun: {
    intro: 'Le soukoune (petit rond ْ ) indique que la lettre n\'a pas de voyelle : on la prononce sèche, collée à la syllabe d\'avant.',
    points: [
      ['بَلْ', 'bal', 'La lettre ل est sans voyelle'],
      ['قُلْ', 'qoul', '« dis »'],
      ['مِنْ', 'min', '« de »'],
    ],
  },
  tanwin: {
    intro: 'Le tanwin, c\'est la voyelle doublée à la fin d\'un mot : on ajoute un son « n ». Il s\'écrit deux fois le signe.',
    points: [
      ['بًا', 'ban', 'Double fatha (souvent avec un alif) = « an »'],
      ['بٍ', 'bin', 'Double kasra = « in »'],
      ['بٌ', 'boun', 'Double damma = « oun »'],
    ],
  },
  shadda: {
    intro: 'La chadda ( ّ ) double la lettre : la première est sans voyelle, la seconde porte la voyelle. On appuie sur le son.',
    points: [
      ['رَبَّ', 'rabba', 'On entend « b » deux fois : rab-ba'],
      ['أُمّ', 'oumm', '« mère »'],
      ['جَنَّة', 'djanna', '« paradis »'],
    ],
  },
  sun: {
    intro: 'Devant une lettre solaire, le ل de l\'article ال ne se prononce pas : la lettre suivante prend une chadda et on la double.',
    points: [
      ['الشَّمْس', 'ach-chams', 'On ne dit pas « al-chams »'],
      ['النُّور', 'an-noûr', 'Le ل disparaît'],
      ['الرَّبّ', 'ar-rabb', 'La lettre est doublée'],
    ],
  },
  moon: {
    intro: 'Devant une lettre lunaire, le ل de l\'article ال se prononce bien : il porte un soukoune. On dit « al- ».',
    points: [
      ['الْقَمَر', 'al-qamar', 'On entend bien le « l »'],
      ['الْكِتَاب', 'al-kitâb', '« le livre »'],
      ['الْبَيْت', 'al-bayt', '« la maison »'],
    ],
  },
  read: {
    intro: 'Tu connais toutes les lettres, les voyelles et les règles. Lis chaque mot seul, puis touche-le pour vérifier.',
    points: [
      ['بِسْمِ اللَّهِ', 'bismi llâhi', 'au nom d\'Allah'],
      ['الْحَمْدُ لِلَّهِ', 'al-ḥamdou lillâhi', 'louange à Allah'],
    ],
  },
};

// Une couleur vive par lettre (teinte répartie pour que des lettres voisines soient bien différentes)
const LETTER_ORDER = STEPS.filter(s => s.letters).flatMap(s => s.letters);
const PALETTE = ['#FF6B4A', '#12B39A', '#4A6CFF', '#F5A300', '#B657F2', '#FF4F8B', '#1FA9E0', '#7CC23D', '#E8564F', '#8A63FF', '#00B3B8', '#FF8A1F'];
LETTER_ORDER.forEach((ch, i) => { LETTERS[ch].color = PALETTE[i % PALETTE.length]; });
