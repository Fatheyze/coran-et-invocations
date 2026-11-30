/* Harfi · Grammaire et conjugaison : le contenu.
   Tout le texte des leçons et le vocabulaire des exercices sont ici.
   Pour ajouter un mot ou un verbe, complète simplement les listes. */
'use strict';

/* ---------- Vocabulaire ----------
   b  : le mot sans voyelle finale (la voyelle de cas est ajoutée par le code)
   fr : sens en français, fg : genre du mot en français (pour accorder la traduction)
   ta : 1 si le mot se termine par ة */
const G_NOUNS = [
  { b: 'كِتَاب', e: '📕', fr: 'livre', fg: 'm', g: 'm' },
  { b: 'بَيْت', e: '🏠', fr: 'maison', fg: 'f', g: 'm' },
  { b: 'قَلَم', e: '🖊️', fr: 'stylo', fg: 'm', g: 'm' },
  { b: 'بَاب', e: '🚪', fr: 'porte', fg: 'f', g: 'm' },
  { b: 'مَسْجِد', e: '🕌', fr: 'mosquée', fg: 'f', g: 'm' },
  { b: 'مَكْتَب', e: '🗄️', fr: 'bureau', fg: 'm', g: 'm' },
  { b: 'كُرْسِيّ', e: '🪑', fr: 'chaise', fg: 'f', g: 'm' },
  { b: 'سَرِير', e: '🛏️', fr: 'lit', fg: 'm', g: 'm' },
  { b: 'دَرْس', e: '📝', fr: 'leçon', fg: 'f', g: 'm' },
  { b: 'قَمَر', e: '🌙', fr: 'lune', fg: 'f', g: 'm' },
  { b: 'سَيَّارَة', e: '🚗', fr: 'voiture', fg: 'f', g: 'f', ta: 1 },
  { b: 'مَدْرَسَة', e: '🏫', fr: 'école', fg: 'f', g: 'f', ta: 1 },
  { b: 'طَاوِلَة', e: '🍽️', fr: 'table', fg: 'f', g: 'f', ta: 1 },
  { b: 'غُرْفَة', e: '🛋️', fr: 'chambre', fg: 'f', g: 'f', ta: 1 },
  { b: 'حَقِيبَة', e: '🎒', fr: 'sac', fg: 'm', g: 'f', ta: 1 },
  { b: 'نَافِذَة', e: '🪟', fr: 'fenêtre', fg: 'f', g: 'f', ta: 1 },
  { b: 'مَدِينَة', e: '🏙️', fr: 'ville', fg: 'f', g: 'f', ta: 1 },
  { b: 'حَدِيقَة', e: '🌳', fr: 'jardin', fg: 'm', g: 'f', ta: 1 },
  { b: 'سَاعَة', e: '⌚', fr: 'montre', fg: 'f', g: 'f', ta: 1 },
  { b: 'وَرَقَة', e: '📄', fr: 'feuille', fg: 'f', g: 'f', ta: 1 },
];

/* Personnes : masculin en arabe, puis le féminin se fait avec ة */
const G_PEOPLE = [
  { b: 'طَالِب', e: '🧑‍🎓', m: 'étudiant', f: 'étudiante' },
  { b: 'مُعَلِّم', e: '🧑‍🏫', m: 'enseignant', f: 'enseignante' },
  { b: 'مُهَنْدِس', e: '👷', m: 'ingénieur', f: 'ingénieure' },
  { b: 'مُسْلِم', e: '🤲', m: 'musulman', f: 'musulmane' },
  { b: 'لَاعِب', e: '⚽', m: 'joueur', f: 'joueuse' },
  { b: 'صَدِيق', e: '🤝', m: 'ami', f: 'amie' },
  { b: 'خَبَّاز', e: '🥖', m: 'boulanger', f: 'boulangère' },
  { b: 'طَبَّاخ', e: '🧑‍🍳', m: 'cuisinier', f: 'cuisinière' },
];

/* Adjectifs (pre : se place avant le nom en français) */
const G_ADJ = [
  { b: 'كَبِير', m: 'grand', f: 'grande', pre: 1 },
  { b: 'صَغِير', m: 'petit', f: 'petite', pre: 1 },
  { b: 'جَدِيد', m: 'nouveau', f: 'nouvelle', pre: 1 },
  { b: 'جَمِيل', m: 'beau', f: 'belle', pre: 1 },
  { b: 'نَظِيف', m: 'propre', f: 'propre' },
  { b: 'قَدِيم', m: 'ancien', f: 'ancienne' },
];

/* Petits mots (particules) */
const G_PARTICLES = [
  ['فِي', 'dans'], ['عَلَى', 'sur'], ['مِنْ', 'de'], ['إِلَى', 'vers'], ['عَنْ', 'au sujet de'],
  ['هَلْ', 'est-ce que ?'], ['وَ', 'et'], ['لَا', 'non'], ['ثُمَّ', 'puis'], ['لَمْ', 'ne… pas'], ['يَا', 'ô (pour appeler)'], ['قَدْ', 'déjà'],
];

/* Prépositions de la leçon 8, avec les noms qui vont bien avec chacune */
const G_PREPS = [
  { ar: 'فِي', fr: 'dans', with: ['بَيْت', 'غُرْفَة', 'مَدْرَسَة', 'سَيَّارَة', 'مَسْجِد', 'حَقِيبَة', 'مَدِينَة', 'حَدِيقَة'] },
  { ar: 'عَلَى', fr: 'sur', with: ['طَاوِلَة', 'كُرْسِيّ', 'مَكْتَب', 'سَرِير'] },
  { ar: 'مِنْ', fr: 'de', with: ['بَيْت', 'مَدْرَسَة', 'مَسْجِد', 'مَدِينَة', 'غُرْفَة'] },
  { ar: 'إِلَى', fr: 'vers', with: ['بَيْت', 'مَدْرَسَة', 'مَسْجِد', 'مَدِينَة', 'بَاب', 'نَافِذَة'] },
  { ar: 'مَعَ', fr: 'avec', people: true },
];

/* Pronoms et personnes de conjugaison
   fi : rang en français (0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles) */
const G_PERS = {
  huwa:    { ar: 'هُوَ', fr: 'il', lab: 'il', fi: 2 },
  hiya:    { ar: 'هِيَ', fr: 'elle', lab: 'elle', fi: 2, f: 1 },
  ana:     { ar: 'أَنَا', fr: 'je', lab: 'je', fi: 0 },
  anta:    { ar: 'أَنْتَ', fr: 'tu', lab: 'tu (garçon)', fi: 1 },
  anti:    { ar: 'أَنْتِ', fr: 'tu', lab: 'tu (fille)', fi: 1, f: 1 },
  nahnu:   { ar: 'نَحْنُ', fr: 'nous', lab: 'nous', fi: 3, pl: 1 },
  antum:   { ar: 'أَنْتُمْ', fr: 'vous', lab: 'vous (hommes)', fi: 4, pl: 1 },
  antunna: { ar: 'أَنْتُنَّ', fr: 'vous', lab: 'vous (femmes)', fi: 4, pl: 1, f: 1 },
  hum:     { ar: 'هُمْ', fr: 'ils', lab: 'ils', fi: 5, pl: 1 },
  hunna:   { ar: 'هُنَّ', fr: 'elles', lab: 'elles', fi: 5, pl: 1, f: 1 },
  antuma:  { ar: 'أَنْتُمَا', fr: 'vous', lab: 'vous deux', fi: 4, pl: 1, d: 1 },
  huma:    { ar: 'هُمَا', fr: 'ils', lab: 'eux deux', fi: 5, pl: 1, d: 1 },
  humaF:   { ar: 'هُمَا', fr: 'elles', lab: 'elles deux', fi: 5, pl: 1, f: 1, d: 1 },
};
const G_ORDER = {
  past: ['huwa', 'hiya', 'ana', 'anta', 'anti', 'nahnu', 'antum', 'antunna', 'hum', 'hunna', 'antuma', 'huma', 'humaF'],
  pres: ['huwa', 'hiya', 'ana', 'anta', 'anti', 'nahnu', 'antum', 'antunna', 'hum', 'hunna', 'antuma', 'huma', 'humaF'],
  imp: ['anta', 'anti', 'antum', 'antunna', 'antuma'],
};

/* Verbes réguliers à 3 lettres.
   r : les 3 lettres de la racine · pa : voyelle de la 2e lettre au passé · pr : au présent
   etre : passé composé avec « être » · pres : présent français (je, tu, il, nous, vous, ils)
   imp : impératif français (tu, vous) · comp : complément pour les phrases */
const G_VERBS = [
  { r: 'كتب', pa: 'a', pr: 'u', fr: 'écrire', pp: 'écrit', pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], imp: ['écris', 'écrivez'], comp: ['الدَّرْسَ', 'la leçon'] },
  { r: 'ذهب', pa: 'a', pr: 'a', fr: 'aller', pp: 'allé', etre: 1, pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], imp: ['va', 'allez'], comp: ['إِلَى الْمَسْجِدِ', 'à la mosquée'] },
  { r: 'دخل', pa: 'a', pr: 'u', fr: 'entrer', pp: 'entré', etre: 1, pres: ['entre', 'entres', 'entre', 'entrons', 'entrez', 'entrent'], imp: ['entre', 'entrez'], comp: ['الْبَيْتَ', 'dans la maison'] },
  { r: 'خرج', pa: 'a', pr: 'u', fr: 'sortir', pp: 'sorti', etre: 1, pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], imp: ['sors', 'sortez'], comp: ['مِنَ الْمَدْرَسَةِ', 'de l’école'] },
  { r: 'فتح', pa: 'a', pr: 'a', fr: 'ouvrir', pp: 'ouvert', pres: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], imp: ['ouvre', 'ouvrez'], comp: ['الْبَابَ', 'la porte'] },
  { r: 'شرب', pa: 'i', pr: 'a', fr: 'boire', pp: 'bu', pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], imp: ['bois', 'buvez'], comp: ['الْمَاءَ', 'l’eau'] },
  { r: 'درس', pa: 'a', pr: 'u', fr: 'étudier', pp: 'étudié', pres: ['étudie', 'étudies', 'étudie', 'étudions', 'étudiez', 'étudient'], imp: ['étudie', 'étudiez'], comp: ['الْعَرَبِيَّةَ', 'l’arabe'] },
  { r: 'سمع', pa: 'i', pr: 'a', fr: 'entendre', pp: 'entendu', pres: ['entends', 'entends', 'entend', 'entendons', 'entendez', 'entendent'], imp: ['écoute', 'écoutez'], comp: ['الْأَذَانَ', 'l’appel à la prière'] },
  { r: 'لعب', pa: 'i', pr: 'a', fr: 'jouer', pp: 'joué', pres: ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'], imp: ['joue', 'jouez'], comp: ['فِي الْحَدِيقَةِ', 'dans le jardin'] },
  { r: 'رجع', pa: 'a', pr: 'i', fr: 'revenir', pp: 'revenu', etre: 1, pres: ['reviens', 'reviens', 'revient', 'revenons', 'revenez', 'reviennent'], imp: ['reviens', 'revenez'], comp: ['إِلَى الْبَيْتِ', 'à la maison'] },
  { r: 'نزل', pa: 'a', pr: 'i', fr: 'descendre', pp: 'descendu', etre: 1, pres: ['descends', 'descends', 'descend', 'descendons', 'descendez', 'descendent'], imp: ['descends', 'descendez'], comp: ['مِنَ السَّيَّارَةِ', 'de la voiture'] },
  { r: 'غسل', pa: 'a', pr: 'i', fr: 'laver', pp: 'lavé', pres: ['lave', 'laves', 'lave', 'lavons', 'lavez', 'lavent'], imp: ['lave', 'lavez'], comp: ['السَّيَّارَةَ', 'la voiture'] },
  { r: 'فهم', pa: 'i', pr: 'a', fr: 'comprendre', pp: 'compris', pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], imp: ['comprends', 'comprenez'], comp: ['الدَّرْسَ', 'la leçon'] },
  { r: 'عمل', pa: 'i', pr: 'a', fr: 'travailler', pp: 'travaillé', pres: ['travaille', 'travailles', 'travaille', 'travaillons', 'travaillez', 'travaillent'], imp: ['travaille', 'travaillez'], comp: ['فِي الْمَدِينَةِ', 'en ville'] },
  { r: 'حمل', pa: 'a', pr: 'i', fr: 'porter', pp: 'porté', pres: ['porte', 'portes', 'porte', 'portons', 'portez', 'portent'], imp: ['porte', 'portez'], comp: ['الْحَقِيبَةَ', 'le sac'] },
  { r: 'جلس', pa: 'a', pr: 'i', fr: 's’asseoir', pp: 'assis', etre: 1, refl: 1, pres: ['m’assois', 't’assois', 's’assoit', 'nous asseyons', 'vous asseyez', 's’assoient'], imp: ['assieds-toi', 'asseyez-vous'], comp: ['عَلَى الْكُرْسِيِّ', 'sur la chaise'] },
];

/* Sujets des phrases verbales (leçon 15) */
const G_SUBJECTS = [
  { ar: 'الْوَلَدُ', fr: 'le garçon' }, { ar: 'الْبِنْتُ', fr: 'la fille', f: 1 },
  { ar: 'الْمُعَلِّمُ', fr: 'l’enseignant' }, { ar: 'الْمُعَلِّمَةُ', fr: 'l’enseignante', f: 1 },
  { ar: 'الطَّالِبُ', fr: 'l’étudiant' }, { ar: 'الطَّالِبَةُ', fr: 'l’étudiante', f: 1 },
];

/* Mots de question (leçon 10) */
const G_QWORDS = [
  ['هَلْ', 'est-ce que ?'], ['مَا', 'quoi ? (devant un nom)'], ['مَاذَا', 'quoi ? (devant un verbe)'], ['مَنْ', 'qui ?'],
  ['أَيْنَ', 'où ?'], ['كَيْفَ', 'comment ?'], ['مَتَى', 'quand ?'], ['كَمْ', 'combien ?'], ['لِمَاذَا', 'pourquoi ?'],
];
/* Une question, le mot qui manque, la réponse attendue */
const G_QA = [
  ['مَا', 'مَا هَذَا؟', 'Qu’est-ce que c’est ?', 'هَذَا كِتَابٌ', 'C’est un livre.'],
  ['مَا', 'مَا هَذِهِ؟', 'Qu’est-ce que c’est ?', 'هَذِهِ سَيَّارَةٌ', 'C’est une voiture.'],
  ['مَنْ', 'مَنْ هَذَا؟', 'Qui est-ce ?', 'هَذَا مُعَلِّمٌ', 'C’est un enseignant.'],
  ['مَنْ', 'مَنْ أَنْتِ؟', 'Qui es-tu ?', 'أَنَا طَالِبَةٌ', 'Je suis étudiante.'],
  ['أَيْنَ', 'أَيْنَ الْكِتَابُ؟', 'Où est le livre ?', 'الْكِتَابُ عَلَى الطَّاوِلَةِ', 'Le livre est sur la table.'],
  ['أَيْنَ', 'أَيْنَ الْمُعَلِّمُ؟', 'Où est l’enseignant ?', 'الْمُعَلِّمُ فِي الْمَدْرَسَةِ', 'L’enseignant est à l’école.'],
  ['هَلْ', 'هَلْ أَنْتَ طَالِبٌ؟', 'Es-tu étudiant ?', 'نَعَمْ، أَنَا طَالِبٌ', 'Oui, je suis étudiant.'],
  ['هَلْ', 'هَلِ الْبَيْتُ كَبِيرٌ؟', 'La maison est-elle grande ?', 'لَا، الْبَيْتُ صَغِيرٌ', 'Non, la maison est petite.'],
  ['كَيْفَ', 'كَيْفَ حَالُكَ؟', 'Comment vas-tu ?', 'بِخَيْرٍ، الْحَمْدُ لِلَّهِ', 'Bien, louange à Dieu.'],
  ['كَمْ', 'كَمْ كِتَابًا عِنْدَكَ؟', 'Combien de livres as-tu ?', 'عِنْدِي ثَلَاثَةُ كُتُبٍ', 'J’ai trois livres.'],
  ['مَاذَا', 'مَاذَا كَتَبْتَ؟', 'Qu’as-tu écrit ?', 'كَتَبْتُ الدَّرْسَ', 'J’ai écrit la leçon.'],
  ['مَتَى', 'مَتَى رَجَعْتَ؟', 'Quand es-tu revenu ?', 'رَجَعْتُ أَمْسِ', 'Je suis revenu hier.'],
  ['لِمَاذَا', 'لِمَاذَا ذَهَبْتَ إِلَى الْمَسْجِدِ؟', 'Pourquoi es-tu allé à la mosquée ?', 'ذَهَبْتُ لِلصَّلَاةِ', 'Je suis allé pour la prière.'],
];

/* Terminaisons des pronoms attachés (leçons 9 et 11) */
const G_SUFFIX = [
  { k: 'ana', ar: 'ي', mark: 'ِ', poss: 'mon', possF: 'ma', avoir: 'j’ai' },
  { k: 'anta', ar: 'كَ', mark: 'ُ', poss: 'ton', possF: 'ta', who: ' (à toi, garçon)', avoir: 'tu as (garçon)' },
  { k: 'anti', ar: 'كِ', mark: 'ُ', poss: 'ton', possF: 'ta', who: ' (à toi, fille)', avoir: 'tu as (fille)' },
  { k: 'huwa', ar: 'هُ', mark: 'ُ', poss: 'son', possF: 'sa', who: ' (à lui)', avoir: 'il a' },
  { k: 'hiya', ar: 'هَا', mark: 'ُ', poss: 'son', possF: 'sa', who: ' (à elle)', avoir: 'elle a' },
  { k: 'nahnu', ar: 'نَا', mark: 'ُ', poss: 'notre', possF: 'notre', avoir: 'nous avons' },
  { k: 'antum', ar: 'كُمْ', mark: 'ُ', poss: 'votre', possF: 'votre', avoir: 'vous avez' },
  { k: 'hum', ar: 'هُمْ', mark: 'ُ', poss: 'leur', possF: 'leur', avoir: 'ils ont' },
];

/* Pluriels brisés (leçon 19, pour la culture) */
const G_BROKEN = [['كِتَابٌ', 'كُتُبٌ', 'livre'], ['وَلَدٌ', 'أَوْلَادٌ', 'garçon'], ['بَيْتٌ', 'بُيُوتٌ', 'maison'], ['قَلَمٌ', 'أَقْلَامٌ', 'stylo']];

/* ---------- Les 20 leçons ----------
   Chaque écran : t (titre), p (texte), puis des blocs facultatifs :
   tiles [[arabe, français]], pairs [[[arabe, fr], [arabe, fr]]], rows [[arabe, français]],
   conj { v: racine, t: past|pres|imp, ps: [personnes] }, root : racine, tip : astuce */
const G_LESSONS = [
  { n: 1, title: 'Les 3 sortes de mots', ar: 'اِسْمٌ · فِعْلٌ · حَرْفٌ', levels: ['Nom, verbe ou particule ?', 'Sans l’aide du sens', 'Trouve le bon mot'],
    screens: [
      { t: 'Trois familles', p: 'En arabe, chaque mot fait partie d’une de ces trois familles. Savoir les reconnaître, c’est déjà voir comment la phrase est construite.',
        tiles: [['اِسْمٌ', 'le nom'], ['فِعْلٌ', 'le verbe'], ['حَرْفٌ', 'la particule']] },
      { t: 'Le nom', p: 'Il désigne une personne, un objet, un lieu ou une idée. Les adjectifs et les pronoms sont aussi rangés dans cette famille.',
        tiles: [['كِتَابٌ', 'un livre'], ['بَيْتٌ', 'une maison'], ['وَلَدٌ', 'un garçon'], ['كَبِيرٌ', 'grand'], ['هُوَ', 'il']] },
      { t: 'Le verbe', p: 'Il exprime une action, et il porte toujours un temps : le passé, le présent ou l’ordre.',
        tiles: [['كَتَبَ', 'il a écrit'], ['ذَهَبَ', 'il est allé'], ['يَفْتَحُ', 'il ouvre'], ['اِسْمَعْ', 'écoute !']] },
      { t: 'La particule', p: 'Ce sont de petits mots outils. Tout seuls, ils ne veulent pas dire grand-chose : ils servent à relier les autres mots.',
        tiles: [['فِي', 'dans'], ['عَلَى', 'sur'], ['مِنْ', 'de'], ['هَلْ', 'est-ce que ?'], ['وَ', 'et'], ['لَا', 'non']] },
      { t: 'Dans une phrase', p: 'Ici, ذَهَبَ est le verbe, الْوَلَدُ et الْمَسْجِدِ sont des noms, et إِلَى est une particule.',
        rows: [['ذَهَبَ الْوَلَدُ إِلَى الْمَسْجِدِ', 'Le garçon est allé à la mosquée.']],
        tip: 'Astuce : si un mot peut prendre الْ (le, la), c’est un nom.' },
    ] },
  { n: 2, title: 'Al- et le tanwin', ar: 'الْ · تَنْوِينٌ', levels: ['« Le » ou « un » ?', 'Écoute et trouve', 'Ajoute الْ'],
    screens: [
      { t: 'Un livre', p: 'Un nom sans article finit souvent par une voyelle doublée : c’est le tanwin. On l’entend comme un petit « n » à la fin. Il veut dire « un » ou « une ».',
        tiles: [['كِتَابٌ', 'un livre'], ['سَيَّارَةٌ', 'une voiture'], ['قَلَمٌ', 'un stylo']] },
      { t: 'Le livre', p: 'Pour dire « le » ou « la », on colle الْ devant le mot. C’est le même article au masculin, au féminin et au pluriel.',
        pairs: [[['كِتَابٌ', 'un livre'], ['الْكِتَابُ', 'le livre']], [['بَيْتٌ', 'une maison'], ['الْبَيْتُ', 'la maison']], [['قَلَمٌ', 'un stylo'], ['الْقَلَمُ', 'le stylo']]] },
      { t: 'Jamais les deux', p: 'Quand الْ arrive, le tanwin s’en va : il ne reste qu’une seule voyelle à la fin. Un mot ne peut pas être « un » et « le » à la fois.',
        pairs: [[['بَابٌ', 'une porte'], ['الْبَابُ', 'la porte']], [['مَسْجِدٌ', 'une mosquée'], ['الْمَسْجِدُ', 'la mosquée']]],
        tip: 'الْبَابٌ est une faute : c’est l’un ou l’autre.' },
      { t: 'Avec les lettres solaires', p: 'Tu l’as vu en lecture : devant une lettre solaire, le ل ne se prononce pas et la lettre suivante est doublée par une chadda.',
        pairs: [[['سَيَّارَةٌ', 'une voiture'], ['السَّيَّارَةُ', 'la voiture']], [['دَرْسٌ', 'une leçon'], ['الدَّرْسُ', 'la leçon']], [['طَاوِلَةٌ', 'une table'], ['الطَّاوِلَةُ', 'la table']]] },
    ] },
  { n: 3, title: 'Masculin et féminin', ar: 'مُذَكَّرٌ · مُؤَنَّثٌ', levels: ['Masculin ou féminin ?', 'Trouve le féminin', 'Écoute et choisis'],
    screens: [
      { t: 'Deux genres', p: 'Comme en français, chaque nom arabe est masculin ou féminin. Mais le genre n’est pas toujours le même : « maison » est féminin en français, بَيْتٌ est masculin en arabe.',
        tiles: [['كِتَابٌ', 'masculin'], ['بَيْتٌ', 'masculin'], ['سَيَّارَةٌ', 'féminin']] },
      { t: 'Le signe du féminin', p: 'La plupart des noms féminins finissent par ة, le « t » noué. On le prononce « a » quand on s’arrête, et « t » quand on enchaîne.',
        tiles: [['سَيَّارَةٌ', 'une voiture'], ['مَدْرَسَةٌ', 'une école'], ['طَاوِلَةٌ', 'une table'], ['غُرْفَةٌ', 'une chambre']] },
      { t: 'Du masculin au féminin', p: 'Pour les personnes, on ajoute ة au masculin, avec une fatha juste avant.',
        pairs: [[['مُعَلِّمٌ', 'un enseignant'], ['مُعَلِّمَةٌ', 'une enseignante']], [['طَالِبٌ', 'un étudiant'], ['طَالِبَةٌ', 'une étudiante']], [['صَدِيقٌ', 'un ami'], ['صَدِيقَةٌ', 'une amie']]] },
      { t: 'Quelques exceptions', p: 'Certains noms sont féminins sans ة, souvent parce qu’ils désignent une femme. Tu les retiendras peu à peu.',
        tiles: [['بِنْتٌ', 'une fille'], ['أُمٌّ', 'une mère'], ['شَمْسٌ', 'le soleil'], ['أَرْضٌ', 'la terre']],
        tip: 'Dans les exercices, cherche d’abord le ة à la fin.' },
    ] },
  { n: 4, title: 'Les démonstratifs', ar: 'هَذَا · هَذِهِ', levels: ['هَذَا ou هَذِهِ ?', 'Proche ou loin', 'Construis la phrase'],
    screens: [
      { t: 'Ceci', p: 'هَذَا sert à montrer une chose ou une personne proche, au masculin. هَذِهِ fait la même chose au féminin. On prononce « hâdhâ » et « hâdhihi ».',
        tiles: [['هَذَا', 'ceci (masc.)'], ['هَذِهِ', 'ceci (fém.)']] },
      { t: 'Ceci est un…', p: 'Pas besoin du verbe « être » : هَذَا suivi d’un nom avec tanwin, et la phrase est complète.',
        rows: [['هَذَا كِتَابٌ', 'C’est un livre.'], ['هَذِهِ سَيَّارَةٌ', 'C’est une voiture.'], ['هَذَا وَلَدٌ', 'C’est un garçon.'], ['هَذِهِ بِنْتٌ', 'C’est une fille.']] },
      { t: 'Cela, plus loin', p: 'Pour ce qui est loin, on prend ذَلِكَ au masculin et تِلْكَ au féminin.',
        rows: [['ذَلِكَ بَيْتٌ', 'Cela, c’est une maison.'], ['تِلْكَ مَدْرَسَةٌ', 'Cela, c’est une école.']] },
      { t: 'Le résumé', p: 'Le démonstratif suit le genre du nom qu’il montre.',
        tiles: [['هَذَا', 'proche · masc.'], ['هَذِهِ', 'proche · fém.'], ['ذَلِكَ', 'loin · masc.'], ['تِلْكَ', 'loin · fém.']],
        tip: 'Un ة à la fin du nom ? Alors c’est هَذِهِ ou تِلْكَ.' },
    ] },
  { n: 5, title: 'Les pronoms', ar: 'أَنَا · أَنْتَ · هُوَ', levels: ['Du français à l’arabe', 'De l’arabe au français', 'Écoute et trouve'],
    screens: [
      { t: 'Je et tu', p: 'L’arabe a deux « tu » : un pour parler à un garçon, un pour parler à une fille. Seule la dernière voyelle change.',
        tiles: [['أَنَا', 'je'], ['أَنْتَ', 'tu (garçon)'], ['أَنْتِ', 'tu (fille)']] },
      { t: 'Il et elle', p: 'Ils suivent le genre arabe : un livre, c’est هُوَ ; une voiture, c’est هِيَ.',
        tiles: [['هُوَ', 'il'], ['هِيَ', 'elle']] },
      { t: 'Avec un nom', p: 'Au présent, toujours pas de verbe « être » : le pronom, puis le nom.',
        rows: [['أَنَا طَالِبٌ', 'Je suis étudiant.'], ['أَنْتِ مُعَلِّمَةٌ', 'Tu es enseignante.'], ['هُوَ صَدِيقٌ', 'C’est un ami.'], ['هِيَ طَالِبَةٌ', 'Elle est étudiante.']] },
      { t: 'Et le pluriel ?', p: '« Nous », « vous », « ils » et « elles » arrivent à la leçon 17, avec leurs verbes. Pour l’instant, retiens bien ces cinq-là.',
        tiles: [['أَنَا', 'je'], ['أَنْتَ', 'tu (garçon)'], ['أَنْتِ', 'tu (fille)'], ['هُوَ', 'il'], ['هِيَ', 'elle']] },
    ] },
  { n: 6, title: 'La phrase nominale', ar: 'الْجُمْلَةُ الِاسْمِيَّةُ', levels: ['Que veut dire la phrase ?', 'Trouve la bonne phrase', 'Construis la phrase'],
    screens: [
      { t: 'Une phrase sans verbe', p: 'Au présent, l’arabe ne dit pas « est ». On pose le sujet, puis ce qu’on en dit.',
        rows: [['أَنَا طَالِبٌ', 'Je suis étudiant.'], ['الْبَيْتُ كَبِيرٌ', 'La maison est grande.']] },
      { t: 'Deux parties', p: 'Le sujet est le plus souvent défini, avec الْ. L’information qui suit est indéfinie, avec le tanwin.',
        pairs: [[['الْكِتَابُ', 'le livre (sujet)'], ['جَدِيدٌ', 'nouveau (information)']]],
        rows: [['الْكِتَابُ جَدِيدٌ', 'Le livre est nouveau.']] },
      { t: 'L’accord', p: 'L’information prend le genre du sujet : si le sujet est féminin, elle prend aussi ة.',
        rows: [['الْوَلَدُ صَغِيرٌ', 'Le garçon est petit.'], ['الْبِنْتُ صَغِيرَةٌ', 'La fille est petite.'], ['السَّيَّارَةُ جَدِيدَةٌ', 'La voiture est nouvelle.']] },
      { t: 'Avec un lieu', p: 'L’information peut aussi dire où se trouve le sujet.',
        rows: [['الْكِتَابُ عَلَى الطَّاوِلَةِ', 'Le livre est sur la table.'], ['الْمُعَلِّمُ فِي الْمَدْرَسَةِ', 'L’enseignant est à l’école.']] },
    ] },
  { n: 7, title: 'L’adjectif', ar: 'النَّعْتُ', levels: ['Accorde l’adjectif', 'Le groupe en arabe', 'Construis le groupe'],
    screens: [
      { t: 'Après le nom', p: 'L’adjectif se place toujours après le nom, même quand le français le met avant.',
        rows: [['كِتَابٌ كَبِيرٌ', 'un grand livre'], ['بَيْتٌ جَمِيلٌ', 'une belle maison']] },
      { t: 'Même genre', p: 'Si le nom est féminin, l’adjectif prend lui aussi ة.',
        rows: [['سَيَّارَةٌ جَدِيدَةٌ', 'une nouvelle voiture'], ['غُرْفَةٌ صَغِيرَةٌ', 'une petite chambre']] },
      { t: 'Même article', p: 'Si le nom a الْ, l’adjectif le prend aussi. Sinon, les deux ont le tanwin.',
        rows: [['الْكِتَابُ الْكَبِيرُ', 'le grand livre'], ['السَّيَّارَةُ الْجَدِيدَةُ', 'la nouvelle voiture']] },
      { t: 'Groupe ou phrase ?', p: 'الْ des deux côtés : c’est un groupe de mots. الْ seulement sur le nom : c’est une phrase.',
        pairs: [[['الْبَيْتُ الْكَبِيرُ', 'la grande maison'], ['الْبَيْتُ كَبِيرٌ', 'la maison est grande']]],
        tip: 'Le nom et son adjectif vont toujours ensemble : même genre, même article, même fin.' },
    ] },
  { n: 8, title: 'Les prépositions', ar: 'حُرُوفُ الْجَرِّ', levels: ['Le sens des petits mots', 'La bonne fin du nom', 'Traduis le groupe'],
    screens: [
      { t: 'Cinq petits mots', p: 'Ils disent où est quelque chose, d’où il vient, où il va, ou avec qui.',
        tiles: [['فِي', 'dans'], ['عَلَى', 'sur'], ['مِنْ', 'de, depuis'], ['إِلَى', 'vers, à'], ['مَعَ', 'avec']] },
      { t: 'La kasra après', p: 'Le nom qui suit prend une kasra à la fin, ou deux kasras s’il n’a pas الْ.',
        pairs: [[['الْبَيْتُ', 'la maison'], ['فِي الْبَيْتِ', 'dans la maison']], [['الطَّاوِلَةُ', 'la table'], ['عَلَى الطَّاوِلَةِ', 'sur la table']], [['بَيْتٌ', 'une maison'], ['فِي بَيْتٍ', 'dans une maison']]] },
      { t: 'Des exemples', p: 'Écoute bien la fin de chaque nom.',
        rows: [['الْقَلَمُ فِي الْحَقِيبَةِ', 'Le stylo est dans le sac.'], ['ذَهَبَ إِلَى الْمَسْجِدِ', 'Il est allé à la mosquée.'], ['خَرَجَ مِنَ الْبَيْتِ', 'Il est sorti de la maison.']],
        tip: 'مِنْ devient مِنَ devant الْ, pour enchaîner en douceur.' },
    ] },
  { n: 9, title: 'عِنْدَ : avoir', ar: 'عِنْدَ', levels: ['Qui a quoi ?', 'Du français à l’arabe', 'Construis la phrase'],
    screens: [
      { t: 'Avoir, sans verbe', p: 'L’arabe n’a pas de verbe « avoir » au présent. Il dit « chez moi, un livre » avec عِنْدَ.',
        rows: [['عِنْدِي كِتَابٌ', 'J’ai un livre.']] },
      { t: 'Pour chaque personne', p: 'On colle une petite terminaison à عِنْدَ.',
        tiles: [['عِنْدِي', 'j’ai'], ['عِنْدَكَ', 'tu as (garçon)'], ['عِنْدَكِ', 'tu as (fille)'], ['عِنْدَهُ', 'il a'], ['عِنْدَهَا', 'elle a'], ['عِنْدَنَا', 'nous avons']] },
      { t: 'Des phrases', p: 'La chose possédée garde son tanwin : c’est « un » livre, « une » voiture.',
        rows: [['عِنْدَهُ سَيَّارَةٌ', 'Il a une voiture.'], ['عِنْدَهَا حَقِيبَةٌ', 'Elle a un sac.'], ['عِنْدَنَا بَيْتٌ كَبِيرٌ', 'Nous avons une grande maison.']] },
      { t: 'Ne pas avoir', p: 'Pour dire « je n’ai pas », on met لَيْسَ devant.',
        rows: [['لَيْسَ عِنْدِي قَلَمٌ', 'Je n’ai pas de stylo.']] },
    ] },
  { n: 10, title: 'Les questions', ar: 'أَدَوَاتُ الِاسْتِفْهَامِ', levels: ['Le sens des mots', 'Complète la question', 'La bonne réponse'],
    screens: [
      { t: 'Oui ou non', p: 'هَلْ en début de phrase en fait une question. On répond نَعَمْ (oui) ou لَا (non).',
        rows: [['هَلْ أَنْتَ طَالِبٌ؟', 'Es-tu étudiant ?'], ['نَعَمْ، أَنَا طَالِبٌ', 'Oui, je suis étudiant.']] },
      { t: 'Quoi et qui', p: 'مَا demande une chose devant un nom, مَاذَا devant un verbe, et مَنْ demande une personne.',
        tiles: [['مَا', 'quoi ?'], ['مَاذَا', 'quoi ? (+ verbe)'], ['مَنْ', 'qui ?']],
        rows: [['مَا هَذَا؟', 'Qu’est-ce que c’est ?'], ['مَنْ هَذَا؟', 'Qui est-ce ?']] },
      { t: 'Où, comment, quand…', p: 'Les autres mots de question.',
        tiles: [['أَيْنَ', 'où ?'], ['كَيْفَ', 'comment ?'], ['مَتَى', 'quand ?'], ['كَمْ', 'combien ?'], ['لِمَاذَا', 'pourquoi ?']],
        rows: [['أَيْنَ الْكِتَابُ؟', 'Où est le livre ?'], ['كَيْفَ حَالُكَ؟', 'Comment vas-tu ?']],
        tip: 'Le mot de question se place toujours au début. Et le point d’interrogation arabe est à l’envers : ؟' },
    ] },
  { n: 11, title: 'Les pronoms attachés', ar: 'الضَّمِيرُ الْمُتَّصِلُ', levels: ['Mon, ton, son', 'De l’arabe au français', 'Avec un ة'],
    screens: [
      { t: 'Mon, ton, son', p: 'Pour dire « mon », « ton » ou « son », on colle une terminaison à la fin du nom.',
        tiles: [['كِتَابِي', 'mon livre'], ['كِتَابُكَ', 'ton livre (garçon)'], ['كِتَابُكِ', 'ton livre (fille)'], ['كِتَابُهُ', 'son livre (à lui)'], ['كِتَابُهَا', 'son livre (à elle)'], ['كِتَابُنَا', 'notre livre']] },
      { t: 'Ni الْ, ni tanwin', p: 'Avec une terminaison, le nom est déjà précis : il perd الْ et le tanwin.',
        pairs: [[['كِتَابٌ', 'un livre'], ['كِتَابِي', 'mon livre']], [['قَلَمٌ', 'un stylo'], ['قَلَمُهُ', 'son stylo']]] },
      { t: 'Avec un ة', p: 'Le ة n’est plus à la fin du mot : il redevient un ت ouvert.',
        pairs: [[['سَيَّارَةٌ', 'une voiture'], ['سَيَّارَتِي', 'ma voiture']], [['مَدْرَسَةٌ', 'une école'], ['مَدْرَسَتُهُ', 'son école']]] },
      { t: 'Tu les connais déjà', p: 'Ce sont les mêmes terminaisons qu’avec عِنْدَ : عِنْدِي, عِنْدَكَ, عِنْدَهُ… Au pluriel : كُمْ (votre) et هُمْ (leur).',
        tiles: [['بَيْتُكُمْ', 'votre maison'], ['بَيْتُهُمْ', 'leur maison']] },
    ] },
  { n: 12, title: 'L’idafa', ar: 'الْإِضَافَةُ', levels: ['Trouve le bon groupe', 'De l’arabe au français', 'Construis le groupe'],
    screens: [
      { t: 'Le livre du garçon', p: 'Pour dire « le X de Y », on met les deux noms côte à côte : d’abord la chose, puis à qui ou à quoi elle appartient.',
        rows: [['كِتَابُ الْوَلَدِ', 'le livre du garçon'], ['بَابُ الْبَيْتِ', 'la porte de la maison']] },
      { t: 'Le premier nom', p: 'Il ne prend ni الْ ni tanwin : c’est le second nom qui le rend précis.',
        pairs: [[['الْكِتَابُ', 'le livre'], ['كِتَابُ الْوَلَدِ', 'le livre du garçon']]] },
      { t: 'Le second nom', p: 'Il prend une kasra à la fin.',
        rows: [['سَيَّارَةُ الْمُعَلِّمِ', 'la voiture de l’enseignant'], ['حَقِيبَةُ الْبِنْتِ', 'le sac de la fille'], ['بَابُ الْمَسْجِدِ', 'la porte de la mosquée']] },
      { t: 'Tu en connais une', p: 'La formule que tu dis avant de commencer est une idafa : « au nom de Dieu ».',
        rows: [['بِسْمِ اللَّهِ', 'Au nom de Dieu.']] },
    ] },
  { n: 13, title: 'Le passé : il et elle', ar: 'الْفِعْلُ الْمَاضِي', conj: 1, levels: ['Il ou elle ?', 'Trouve le verbe', 'Écoute et choisis'],
    screens: [
      { t: 'La forme de base', p: 'Les verbes se donnent au passé avec « il ». C’est la forme la plus simple : les 3 lettres de la racine avec des fathas.',
        tiles: [['كَتَبَ', 'il a écrit'], ['ذَهَبَ', 'il est allé'], ['دَخَلَ', 'il est entré']] },
      { t: 'La racine', p: 'Chaque verbe repose sur 3 lettres. Elles ne bougent pas : seuls les ajouts autour changent.', root: 'كتب' },
      { t: 'Pour « elle »', p: 'On ajoute تْ à la fin.',
        pairs: [[['كَتَبَ', 'il a écrit'], ['كَتَبَتْ', 'elle a écrit']], [['ذَهَبَ', 'il est allé'], ['ذَهَبَتْ', 'elle est allée']], [['شَرِبَ', 'il a bu'], ['شَرِبَتْ', 'elle a bu']]] },
      { t: 'Pour tous les verbes', p: 'C’est pareil pour tous les verbes réguliers. Dans le tableau, la racine est en vert et l’ajout en orange.',
        conj: { v: 'خرج', t: 'past', ps: ['huwa', 'hiya'] }, tip: 'Tu peux conjuguer tous les verbes dans l’atelier de conjugaison.' },
    ] },
  { n: 14, title: 'Le passé : je et tu', ar: 'كَتَبْتُ · كَتَبْتَ', conj: 1, levels: ['Qui parle ?', 'Trouve le verbe', 'Écoute et choisis'],
    screens: [
      { t: 'Pour « je »', p: 'On met un soukoun sur la 3e lettre de la racine et on ajoute تُ.',
        pairs: [[['كَتَبَ', 'il a écrit'], ['كَتَبْتُ', 'j’ai écrit']], [['ذَهَبَ', 'il est allé'], ['ذَهَبْتُ', 'je suis allé']]] },
      { t: 'Pour « tu »', p: 'Même chose, avec تَ pour un garçon et تِ pour une fille.',
        pairs: [[['كَتَبَ', 'il a écrit'], ['كَتَبْتَ', 'tu as écrit (garçon)']], [['كَتَبَ', 'il a écrit'], ['كَتَبْتِ', 'tu as écrit (fille)']]] },
      { t: 'Toute la famille', p: 'Voici les cinq personnes vues jusqu’ici.',
        conj: { v: 'ذهب', t: 'past', ps: ['huwa', 'hiya', 'ana', 'anta', 'anti'] } },
      { t: 'Écoute bien', p: 'كَتَبْتُ (j’ai écrit) et كَتَبْتَ (tu as écrit) ne diffèrent que par la toute dernière voyelle.',
        tiles: [['كَتَبْتُ', 'j’ai écrit'], ['كَتَبْتَ', 'tu as écrit'], ['كَتَبْتِ', 'tu as écrit (fille)']] },
    ] },
  { n: 15, title: 'La phrase verbale', ar: 'الْجُمْلَةُ الْفِعْلِيَّةُ', levels: ['Trouve le verbe', 'Accorde le verbe', 'Construis la phrase'],
    screens: [
      { t: 'Le verbe d’abord', p: 'En arabe, la phrase commence souvent par le verbe. Puis viennent le sujet et le reste.',
        rows: [['ذَهَبَ الْوَلَدُ', 'Le garçon est allé.'], ['كَتَبَ الْمُعَلِّمُ الدَّرْسَ', 'L’enseignant a écrit la leçon.']] },
      { t: 'L’accord', p: 'Si le sujet est féminin, le verbe prend la marque du féminin.',
        rows: [['دَخَلَتِ الْبِنْتُ', 'La fille est entrée.']],
        tip: 'Devant الْ, le تْ prend une kasra pour enchaîner : دَخَلَتِ الْبِنْتُ.' },
      { t: 'Le complément', p: 'Le complément direct finit par une fatha : الْبَابَ.',
        rows: [['فَتَحَ الْوَلَدُ الْبَابَ', 'Le garçon a ouvert la porte.'], ['شَرِبَتِ الْبِنْتُ الْمَاءَ', 'La fille a bu l’eau.'], ['رَجَعَ الْمُعَلِّمُ إِلَى الْبَيْتِ', 'L’enseignant est revenu à la maison.']] },
    ] },
  { n: 16, title: 'مَا de négation', ar: 'مَا النَّافِيَةُ', conj: 1, levels: ['Oui ou non ?', 'Mets à la forme négative', 'Traduis'],
    screens: [
      { t: 'Ne… pas, au passé', p: 'Pour nier un verbe au passé, on met simplement مَا devant.',
        pairs: [[['ذَهَبْتُ', 'je suis allé'], ['مَا ذَهَبْتُ', 'je ne suis pas allé']], [['فَهِمَ', 'il a compris'], ['مَا فَهِمَ', 'il n’a pas compris']]] },
      { t: 'Avec toutes les personnes', p: 'Le verbe ne change pas : seul مَا s’ajoute.',
        rows: [['مَا كَتَبَ الدَّرْسَ', 'Il n’a pas écrit la leçon.'], ['مَا فَهِمْتُ', 'Je n’ai pas compris.'], ['مَا خَرَجَتْ', 'Elle n’est pas sortie.']] },
      { t: 'Deux مَا différents', p: 'Devant un nom, مَا veut dire « quoi ? ». Devant un verbe au passé, c’est la négation.',
        rows: [['مَا هَذَا؟', 'Qu’est-ce que c’est ?'], ['مَا شَرِبْتُ', 'Je n’ai pas bu.']] },
    ] },
  { n: 17, title: 'Nous, vous, ils, elles', ar: 'نَحْنُ · أَنْتُمْ · هُمْ', conj: 1, levels: ['Le bon pronom', 'Trouve le verbe', 'Qui a fait l’action ?'],
    screens: [
      { t: 'Les pronoms pluriels', p: 'Au pluriel aussi, l’arabe distingue souvent le masculin et le féminin.',
        tiles: [['نَحْنُ', 'nous'], ['أَنْتُمْ', 'vous (hommes)'], ['أَنْتُنَّ', 'vous (femmes)'], ['هُمْ', 'ils'], ['هُنَّ', 'elles']] },
      { t: 'Au passé', p: 'Chaque pronom a sa terminaison.',
        conj: { v: 'ذهب', t: 'past', ps: ['nahnu', 'antum', 'antunna', 'hum', 'hunna'] } },
      { t: 'À retenir', p: 'Le ا de ذَهَبُوا s’écrit mais ne se prononce pas.',
        pairs: [[['ذَهَبَ', 'il est allé'], ['ذَهَبُوا', 'ils sont allés']], [['ذَهَبَتْ', 'elle est allée'], ['ذَهَبْنَ', 'elles sont allées']], [['ذَهَبْتُ', 'je suis allé'], ['ذَهَبْنَا', 'nous sommes allés']]] },
    ] },
  { n: 18, title: 'Le duel', ar: 'الْمُثَنَّى', conj: 1, levels: ['Un ou deux ?', 'Mets au duel', 'Le verbe à deux'],
    screens: [
      { t: 'Deux', p: 'L’arabe a une forme spéciale pour parler de deux : on ajoute ـَانِ au nom.',
        pairs: [[['كِتَابٌ', 'un livre'], ['كِتَابَانِ', 'deux livres']], [['وَلَدٌ', 'un garçon'], ['وَلَدَانِ', 'deux garçons']]] },
      { t: 'Avec un ة', p: 'Le ة redevient ت avant la terminaison.',
        pairs: [[['سَيَّارَةٌ', 'une voiture'], ['سَيَّارَتَانِ', 'deux voitures']], [['مَدْرَسَةٌ', 'une école'], ['مَدْرَسَتَانِ', 'deux écoles']]] },
      { t: 'Les pronoms à deux', p: 'هُمَا sert pour deux hommes comme pour deux femmes.',
        tiles: [['أَنْتُمَا', 'vous deux'], ['هُمَا', 'eux deux / elles deux']] },
      { t: 'Le verbe à deux', p: 'Au passé, on ajoute ا : ذَهَبَا pour deux hommes, ذَهَبَتَا pour deux femmes.',
        conj: { v: 'ذهب', t: 'past', ps: ['huma', 'humaF', 'antuma'] } },
    ] },
  { n: 19, title: 'Le pluriel régulier', ar: 'الْجَمْعُ السَّالِمُ', levels: ['Singulier, duel ou pluriel ?', 'Mets au pluriel', 'Écoute et trouve'],
    screens: [
      { t: 'Le pluriel masculin', p: 'Pour un groupe d’hommes, on ajoute ـُونَ.',
        pairs: [[['مُعَلِّمٌ', 'un enseignant'], ['مُعَلِّمُونَ', 'des enseignants']], [['مُسْلِمٌ', 'un musulman'], ['مُسْلِمُونَ', 'des musulmans']]] },
      { t: 'Le pluriel féminin', p: 'On enlève le ة et on ajoute ـَاتٌ.',
        pairs: [[['مُعَلِّمَةٌ', 'une enseignante'], ['مُعَلِّمَاتٌ', 'des enseignantes']], [['سَيَّارَةٌ', 'une voiture'], ['سَيَّارَاتٌ', 'des voitures']]] },
      { t: 'Et les autres ?', p: 'Beaucoup de noms ont un pluriel « brisé » qui change l’intérieur du mot. Tu les apprendras avec le vocabulaire.',
        pairs: G_BROKEN.slice(0, 3).map(([s, p, fr]) => [[s, 'un ' + fr], [p, 'des ' + fr + 's']]) },
      { t: 'Dans le Coran', p: 'Tu croiseras souvent ces deux pluriels.',
        rows: [['الْمُؤْمِنُونَ', 'les croyants'], ['الْمُسْلِمَاتُ', 'les musulmanes']] },
    ] },
  { n: 20, title: 'Le bilan', ar: 'مُرَاجَعَةٌ', levels: ['Les leçons 1 à 7', 'Les leçons 8 à 14', 'Les leçons 15 à 19'],
    screens: [
      { t: 'Les noms', p: 'الْ ou tanwin, masculin ou ة, singulier, duel ou pluriel : un nom te dit déjà beaucoup.',
        tiles: [['كِتَابٌ', 'un livre'], ['الْكِتَابُ', 'le livre'], ['كِتَابَانِ', 'deux livres'], ['كِتَابِي', 'mon livre']] },
      { t: 'Les phrases sans verbe', p: 'Sujet défini + information indéfinie, sans « être ».',
        rows: [['هَذَا بَيْتٌ جَمِيلٌ', 'C’est une belle maison.'], ['عِنْدِي سَيَّارَةٌ جَدِيدَةٌ', 'J’ai une nouvelle voiture.'], ['أَيْنَ كِتَابُ الْوَلَدِ؟', 'Où est le livre du garçon ?']] },
      { t: 'Les phrases avec verbe', p: 'Le verbe d’abord, accordé avec son sujet.',
        rows: [['ذَهَبَتِ الْبِنْتُ إِلَى الْمَدْرَسَةِ', 'La fille est allée à l’école.'], ['مَا فَهِمْنَا الدَّرْسَ', 'Nous n’avons pas compris la leçon.']] },
      { t: 'À toi de jouer', p: 'Trois niveaux d’exercices reprennent toutes les leçons. Ensuite, continue avec l’atelier de conjugaison : passé, présent et impératif.', tip: 'Bravo pour tout ce chemin !' },
    ] },
];
