/* Iqra · La méthode : le contenu du parcours guidé (6 niveaux). La logique est dans methode.js.

   Tout est original : ordre des leçons, explications, dialogues et histoires écrits pour l'app.
   Règle d'or : dans une leçon « lire », chaque mot n'utilise que des lettres et des signes déjà appris.
   Chaque texte arabe a son enregistrement. Après une modification, lancer :
     node outils/verifier_methode.js      (son, lettres connues, traductions, réponses des exercices)

   PHRASES : id | arabe voyellé | phonétique | traduction | illustration
   Leçon « lire »   : lettres, signes (clés de MET_SIGNES), contrastes [[a, b]], mots
   Leçon « parler » : mots, phrases (id), regle { titre, texte, ex, exos }, dialogue ou histoire (id de MET_TEXTES)
   Leçon « coran »  : versets [[sourate, verset]] de MET_VERSETS
   exos : [phrase à trou, traduction, réponses possibles (la bonne en premier), explication] */
'use strict';

const MET_PHRASES = `
salam | السَّلَامُ عَلَيْكُمْ | as-salâmou ‘alaykoum | que la paix soit sur vous (bonjour) | 👋
salam2 | وَعَلَيْكُمُ السَّلَامُ | wa ‘alaykoumou s-salâm | et sur vous la paix (la réponse) | 🤝
sabah | صَبَاحُ الْخَيْرِ | ṣabâḥou l-khayr | bonjour (le matin) | 🌅
sabah2 | صَبَاحُ النُّورِ | ṣabâḥou n-noûr | bonjour (la réponse du matin) | ☀️
haluka | كَيْفَ حَالُكَ؟ | kayfa ḥâlouk(a) | comment vas-tu ? (à un homme) | 🙂
bikhayr | بِخَيْرٍ، الْحَمْدُ لِلَّهِ | bi-khayr, al-ḥamdou li-llâh | bien, louange à Allah | 😊
aslama | مَعَ السَّلَامَةِ | ma‘a s-salâma | au revoir | 🚶
ahlan | أَهْلًا وَسَهْلًا | ahlan wa sahlan | bienvenue | 🏠
fadlik | مِنْ فَضْلِكَ | min faḍlik(a) | s’il te plaît (à un homme) | 🙏
ana-talib | أَنَا طَالِبٌ | anâ ṭâlib(oun) | je suis étudiant | 🧑‍🎓
ana-taliba | أَنَا طَالِبَةٌ | anâ ṭâliba(toun) | je suis étudiante | 👩‍🎓
man-anti | مَنْ أَنْتِ؟ | man anti | qui es-tu ? (à une femme) | ❓
hal-talib | هَلْ أَنْتَ طَالِبٌ؟ | hal anta ṭâlib(oun) | es-tu étudiant ? | ❓
oui-talib | نَعَمْ، أَنَا طَالِبٌ | na‘am, anâ ṭâlib(oun) | oui, je suis étudiant | ✅
frere-soeur | عِنْدِي أَخٌ وَأُخْتٌ | ‘indî akhoun wa oukht(oun) | j’ai un frère et une sœur | 👦👧
abi-tabib | أَبِي طَبِيبٌ | abî ṭabîb(oun) | mon père est médecin | 👨‍⚕️
combien-freres | كَمْ أَخًا عِنْدَكَ؟ | kam akhan ‘indak(a) | combien de frères as-tu ? | 🔢
hadha-kitab | هَذَا كِتَابٌ | hâdhâ kitâb(oun) | c’est un livre | 📕
hadha-walad | هَذَا وَلَدٌ | hâdhâ walad(oun) | c’est un garçon | 👦
hadha-prof | هَذَا مُعَلِّمٌ | hâdhâ mou‘allim(oun) | c’est un enseignant | 🧑‍🏫
hadhihi-voiture | هَذِهِ سَيَّارَةٌ | hâdhihi sayyâra(toun) | c’est une voiture | 🚗
hadhihi-bint | هَذِهِ بِنْتٌ | hâdhihi bint(oun) | c’est une fille | 👧
ma-hadha | مَا هَذَا؟ | mâ hâdhâ | qu’est-ce que c’est ? (masculin) | ❓
ma-hadhihi | مَا هَذِهِ؟ | mâ hâdhihi | qu’est-ce que c’est ? (féminin) | ❓
man-hadha | مَنْ هَذَا؟ | man hâdhâ | qui est-ce ? | ❓
bayt-kabir | الْبَيْتُ كَبِيرٌ | al-baytou kabîr(oun) | la maison est grande | 🏠
bab-ouvert | الْبَابُ مَفْتُوحٌ | al-bâbou maftoûḥ(oun) | la porte est ouverte | 🚪
kitab-jadid | الْكِتَابُ جَدِيدٌ | al-kitâbou djadîd(oun) | le livre est neuf | 📕
eau-froide | الْمَاءُ بَارِدٌ | al-mâ’ou bârid(oun) | l’eau est froide | 💧
walad-saghir | الْوَلَدُ صَغِيرٌ | al-waladou ṣaghîr(oun) | le garçon est petit | 👦
bint-saghira | الْبِنْتُ صَغِيرَةٌ | al-bintou ṣaghîra(toun) | la fille est petite | 👧
soleil-grand | الشَّمْسُ كَبِيرَةٌ | ach-chamsou kabîra(toun) | le soleil est grand | ☀️
ciel-bleu | السَّمَاءُ زَرْقَاءُ | as-samâ’ou zarqâ’(ou) | le ciel est bleu | 🌤️
voiture-neuve | السَّيَّارَةُ جَدِيدَةٌ | as-sayyâratou djadîda(toun) | la voiture est neuve | 🚗
houwa-ami | هُوَ صَدِيقٌ | houwa ṣadîq(oun) | c’est un ami, il est un ami | 🤝
hiya-taliba | هِيَ طَالِبَةٌ | hiya ṭâliba(toun) | elle est étudiante | 👩‍🎓
anti-prof | أَنْتِ مُعَلِّمَةٌ | anti mou‘allima(toun) | tu es enseignante | 👩‍🏫
hiya-prof | هِيَ مُعَلِّمَةٌ | hiya mou‘allima(toun) | elle est enseignante | 👩‍🏫
ayna-kitab | أَيْنَ الْكِتَابُ؟ | ayna l-kitâb(ou) | où est le livre ? | ❓
kitab-table | الْكِتَابُ عَلَى الطَّاوِلَةِ | al-kitâbou ‘alâ ṭ-ṭâwila(ti) | le livre est sur la table | 📕
qalam-sac | الْقَلَمُ فِي الْحَقِيبَةِ | al-qalamou fî l-ḥaqîba(ti) | le stylo est dans le sac | 🖊️
chat-table | الْقِطُّ تَحْتَ الطَّاوِلَةِ | al-qiṭṭou taḥta ṭ-ṭâwila(ti) | le chat est sous la table | 🐱
walad-maison | الْوَلَدُ فِي الْبَيْتِ | al-waladou fî l-bayt(i) | le garçon est dans la maison | 👦🏠
ayna-prof | أَيْنَ الْمُعَلِّمُ؟ | ayna l-mou‘allim(ou) | où est l’enseignant ? | ❓
prof-ecole | الْمُعَلِّمُ فِي الْمَدْرَسَةِ | al-mou‘allimou fî l-madrasa(ti) | l’enseignant est à l’école | 🏫
indi-kitab | عِنْدِي كِتَابٌ | ‘indî kitâb(oun) | j’ai un livre | 📕
indahu-voiture | عِنْدَهُ سَيَّارَةٌ | ‘indahou sayyâra(toun) | il a une voiture | 🚗
indaha-sac | عِنْدَهَا حَقِيبَةٌ | ‘indahâ ḥaqîba(toun) | elle a un sac | 🎒
indana-maison | عِنْدَنَا بَيْتٌ كَبِيرٌ | ‘indanâ baytoun kabîr(oun) | nous avons une grande maison | 🏠
laysa-qalam | لَيْسَ عِنْدِي قَلَمٌ | laysa ‘indî qalam(oun) | je n’ai pas de stylo | 🚫🖊️
as-chat | هَلْ عِنْدَكَ قِطٌّ؟ | hal ‘indaka qiṭṭ(oun) | as-tu un chat ? | 🐱
oui-chatte | نَعَمْ، عِنْدِي قِطَّةٌ صَغِيرَةٌ | na‘am, ‘indî qiṭṭatoun ṣaghîra(toun) | oui, j’ai une petite chatte | 🐈
mon-stylo | هٰذَا قَلَمِي | hâdhâ qalamî | c’est mon stylo | 🖊️
ma-maison | بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ | baytî qarîboun mina l-masdjid(i) | ma maison est près de la mosquée | 🕌
livre-garcon | كِتَابُ الْوَلَدِ | kitâbou l-walad(i) | le livre du garçon | 📕👦
porte-grande | بَابُ الْبَيْتِ كَبِيرٌ | bâbou l-bayti kabîr(oun) | la porte de la maison est grande | 🚪
voiture-pere | سَيَّارَةُ أَبِي جَدِيدَةٌ | sayyâratou abî djadîda(toun) | la voiture de mon père est neuve | 🚗
sac-fille | حَقِيبَةُ الْبِنْتِ | ḥaqîbatou l-bint(i) | le sac de la fille | 🎒
belle-maison | هَذَا بَيْتٌ جَمِيلٌ | hâdhâ baytoun djamîl(oun) | c’est une belle maison | 🏡
voiture-neuve2 | عِنْدِي سَيَّارَةٌ جَدِيدَةٌ | ‘indî sayyâratoun djadîda(toun) | j’ai une voiture neuve | 🚗
grande-ecole | تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ | tilka madrasatoun kabîra(toun) | celle-là, c’est une grande école | 🏫
homme-grand | ذٰلِكَ رَجُلٌ طَوِيلٌ | dhâlika radjouloun ṭawîl(oun) | celui-là, c’est un homme grand | 👨
rose-belle | الْوَرْدَةُ جَمِيلَةٌ | al-wardatou djamîla(toun) | la rose est belle | 🌹
deux-chambres | فِي الْبَيْتِ غُرْفَتَانِ | fî l-bayti ghourfatân(i) | dans la maison, il y a deux chambres | 🛏️🛏️
hal-maison | هَلِ الْبَيْتُ كَبِيرٌ؟ | hali l-baytou kabîr(oun) | la maison est-elle grande ? | ❓
non-petite | لَا، الْبَيْتُ صَغِيرٌ | lâ, al-baytou ṣaghîr(oun) | non, la maison est petite | 🏠
habites-ville | هَلْ تَسْكُنُ فِي مَدِينَةٍ كَبِيرَةٍ؟ | hal taskounou fî madînatin kabîra(tin) | habites-tu dans une grande ville ? | 🏙️
garcon-mosquee | ذَهَبَ الْوَلَدُ إِلَى الْمَسْجِدِ | dhahaba l-waladou ilâ l-masdjid(i) | le garçon est allé à la mosquée | 🕌
fille-ecole | ذَهَبَتِ الْبِنْتُ إِلَى الْمَدْرَسَةِ | dhahabati l-bintou ilâ l-madrasa(ti) | la fille est allée à l’école | 👧🏫
prof-porte | فَتَحَ الْمُعَلِّمُ الْبَابَ | fataḥa l-mou‘allimou l-bâb(a) | l’enseignant a ouvert la porte | 🧑‍🏫🚪
prof-ecrit | كَتَبَ الْمُعَلِّمُ الدَّرْسَ | kataba l-mou‘allimou d-dars(a) | l’enseignant a écrit la leçon | 🧑‍🏫✍️
eleve-ecrit | كَتَبَ الطَّالِبُ الدَّرْسَ | kataba ṭ-ṭâlibou d-dars(a) | l’élève a écrit la leçon | 🎒✍️
fille-eau | شَرِبَتِ الْبِنْتُ الْمَاءَ | charibati l-bintou l-mâ’(a) | la fille a bu l’eau | 👧💧
fatima-jus | شَرِبَتْ فَاطِمَةُ الْعَصِيرَ | charibat fâṭimatou l-‘aṣîr(a) | Fatima a bu le jus | 🧃
enfants-sortis | خَرَجَ الْأَوْلَادُ مِنَ الْمَدْرَسَةِ | kharadja l-awlâdou mina l-madrasa(ti) | les enfants sont sortis de l’école | 🏫🏃
prof-rentre | رَجَعَ الْمُعَلِّمُ إِلَى الْبَيْتِ | radja‘a l-mou‘allimou ilâ l-bayt(i) | l’enseignant est rentré à la maison | 🧑‍🏫🏠
entre-maison | دَخَلْتُ الْبَيْتَ | dakhaltou l-bayt(a) | je suis entré dans la maison | 🚶🏠
quoi-ecrit | مَاذَا كَتَبْتَ؟ | mâdhâ katabt(a) | qu’as-tu écrit ? | ❓✍️
jai-ecrit | كَتَبْتُ الدَّرْسَ | katabtou d-dars(a) | j’ai écrit la leçon | ✍️
pourquoi-mosquee | لِمَاذَا ذَهَبْتَ إِلَى الْمَسْجِدِ؟ | limâdhâ dhahabta ilâ l-masdjid(i) | pourquoi es-tu allé à la mosquée ? | ❓🕌
pour-priere | ذَهَبْتُ لِلصَّلَاةِ | dhahabtou li-ṣ-ṣalâ(ti) | je suis allé pour la prière | 🤲
quand-revenu | مَتَى رَجَعْتَ؟ | matâ radja‘t(a) | quand es-tu revenu ? | ❓🕰️
hier | رَجَعْتُ أَمْسِ | radja‘tou ams(i) | je suis revenu hier | 👈
pas-cafe | مَا شَرِبْتُ الْقَهْوَةَ | mâ charibtou l-qahwa(ta) | je n’ai pas bu le café | 🚫☕
frere-marche | مَا ذَهَبَ أَخِي إِلَى السُّوقِ | mâ dhahaba akhî ilâ s-soûq(i) | mon frère n’est pas allé au marché | 🚫🛒
pas-compris | مَا فَهِمْتُ | mâ fahimt(ou) | je n’ai pas compris | 🤷
enfant-lait | يَشْرَبُ الطِّفْلُ الْحَلِيبَ | yachrabou ṭ-ṭiflou l-ḥalîb(a) | l’enfant boit le lait | 👶🥛
enfants-jouent | يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ | yal‘abou l-aṭfâlou fî l-ḥadîqa(ti) | les enfants jouent dans le jardin | 🧒🌳
mere-lave | تَغْسِلُ أُمِّي الصُّحُونَ | taghsilou oummî ṣ-ṣouḥoûn(a) | ma mère lave les assiettes | 👩🍽️
lettre-mere | أَكْتُبُ رِسَالَةً إِلَى أُمِّي | aktoubou risâlatan ilâ oummî | j’écris une lettre à ma mère | ✉️
nous-jouons | نَحْنُ نَلْعَبُ فِي الْحَدِيقَةِ | naḥnou nal‘abou fî l-ḥadîqa(ti) | nous jouons dans le jardin | ⚽🌳
entendu-adhan | سَمِعْنَا الْأَذَانَ | sami‘nâ l-adhân(a) | nous avons entendu l’appel à la prière | 👂🕌
musulmans-prient | الْمُسْلِمُونَ يُصَلُّونَ فِي الْمَسْجِدِ | al-mouslimoûna youṣalloûna fî l-masdjid(i) | les musulmans prient à la mosquée | 🤲
quand-vas | مَتَى تَذْهَبُ إِلَى الْمَسْجِدِ؟ | matâ tadhhabou ilâ l-masdjid(i) | quand vas-tu à la mosquée ? | 🕰️
bois-eau | اِشْرَبِ الْمَاءَ يَا أَحْمَدُ | ichrabi l-mâ’a yâ aḥmad(ou) | bois l’eau, Ahmed ! | 💧
joue-pas | لَا تَلْعَبْ فِي الشَّارِعِ | lâ tal‘ab fi ch-châri‘(i) | ne joue pas dans la rue ! | 🚫⚽
insha | إِنْ شَاءَ اللَّهُ | in châ’a llâh | si Allah le veut | 🤲
jazak | جَزَاكَ اللَّهُ خَيْرًا | djazâka llâhou khayran | qu’Allah te récompense par un bien (merci) | 🎁
`;

/* Signes : titre, explication courte, exemples [arabe, phonétique, remarque] */
const MET_SIGNES = {
  a: { titre: 'La fatha', signe: 'َ', texte: 'Un petit trait au-dessus de la lettre. Elle se lit avec un « a » bref.', ex: [['بَ', 'ba', 'un temps']] },
  aa: { titre: 'Le « â » long', signe: 'َا', texte: 'Fatha suivie d’un alif : on tient le « a » deux temps.', ex: [['بَ', 'ba', 'un temps'], ['بَا', 'bâ', 'deux temps']] },
  i: { titre: 'La kasra', signe: 'ِ', texte: 'Un petit trait sous la lettre. Elle se lit avec un « i » bref.', ex: [['تِ', 'ti', 'un temps'], ['بِ', 'bi', 'un temps']] },
  ii: { titre: 'Le « î » long', signe: 'ِي', texte: 'Kasra suivie d’un ي : on tient le « i » deux temps.', ex: [['تِ', 'ti', 'un temps'], ['تِي', 'tî', 'deux temps']] },
  u: { titre: 'La damma', signe: 'ُ', texte: 'Une petite boucle au-dessus de la lettre. Elle se lit avec un « ou » bref.', ex: [['مُ', 'mou', 'un temps'], ['لُ', 'lou', 'un temps']] },
  uu: { titre: 'Le « oû » long', signe: 'ُو', texte: 'Damma suivie d’un و : on tient le « ou » deux temps.', ex: [['مُ', 'mou', 'un temps'], ['مُو', 'moû', 'deux temps']] },
  o: { titre: 'Le soukoun', signe: 'ْ', texte: 'Un petit rond : la lettre n’a pas de voyelle. Elle s’accroche à la syllabe d’avant.', ex: [['مِنْ', 'min', 'mi + n'], ['قُلْ', 'qoul', 'qou + l']] },
  shadda: { titre: 'La chadda', signe: 'ّ', texte: 'Un petit « w » au-dessus : la lettre compte double. On appuie dessus avant de continuer.', ex: [['بَّ', 'bba', 'b + ba'], ['أُمّ', 'oumm', 'on appuie sur le m']] },
  tanwin: { titre: 'Le tanwin', signe: 'ٌ', texte: 'La voyelle finale est doublée : on ajoute un « n ». C’est souvent notre « un, une ».', ex: [['بٌ', 'boun', 'double damma'], ['بًا', 'ban', 'double fatha'], ['بٍ', 'bin', 'double kasra']] },
  hamza: { titre: 'La hamza', signe: 'ء', texte: 'Un petit arrêt dans la gorge. Elle se pose sur un alif (أ), sous un alif (إ) ou toute seule (ء).', ex: [['أَ', 'a', 'sur l’alif'], ['إِ', 'i', 'sous l’alif'], ['مَاء', 'mâ’', 'seule, à la fin']] },
  ta: { titre: 'Le ta rond', signe: 'ة', texte: 'Il finit beaucoup de mots féminins. Si on s’arrête sur le mot, on entend juste « a ».', ex: [['سَاعَة', 'sâ‘a', 'une heure'], ['مَدْرَسَة', 'madrasa', 'une école']] },
  lune: { titre: 'الْ : le, la', signe: 'الْ', texte: 'On colle الْ devant le mot. Devant ces lettres dites lunaires, le ل s’entend : « al- ».', ex: [['الْبَيْت', 'al-bayt', 'la maison'], ['الْقَمَر', 'al-qamar', 'la lune']] },
  soleil: { titre: 'Les lettres solaires', signe: 'الشّ', texte: 'Devant ت ث د ذ ر ز س ش ص ض ط ظ ل ن, le ل de الـ s’écrit mais se tait. La lettre suivante est doublée.', ex: [['الشَّمْس', 'ach-chams', 'et pas « al-chams »'], ['النُّور', 'an-noûr', 'et pas « al-noûr »']] },
};

/* Dialogues (A = voix d'homme, B = voix de femme) et histoires (N = narrateur).
   qcm : [question, bonne réponse, autres réponses…] */
const MET_TEXTES = {
  rencontre: { titre: 'La rencontre', emoji: '🤝', scene: 'Deux étudiants se croisent devant l’école.',
    lignes: [['A', 'salam'], ['B', 'salam2'], ['B', 'haluka'], ['A', 'bikhayr'], ['A', 'man-anti'], ['B', 'ana-taliba'], ['B', 'hal-talib'], ['A', 'oui-talib'], ['B', 'aslama']],
    qcm: [['Comment va l’homme ?', 'Il va bien', 'Il est malade', 'Il ne le dit pas'], ['Que fait la femme ?', 'Elle est étudiante', 'Elle est enseignante', 'Elle est médecin'], ['Et l’homme ?', 'Il est étudiant aussi', 'Il est enseignant', 'Il est médecin']] },
  quoi: { titre: 'Qu’est-ce que c’est ?', emoji: '🔎', scene: 'Un homme montre des images à une amie.',
    lignes: [['A', 'ma-hadha'], ['B', 'hadha-kitab'], ['A', 'ma-hadhihi'], ['B', 'hadhihi-voiture'], ['A', 'man-hadha'], ['B', 'hadha-prof']],
    qcm: [['Quelle est la première image ?', 'Un livre', 'Une voiture', 'Une porte'], ['Qui est sur la dernière image ?', 'Un enseignant', 'Un garçon', 'Un médecin']] },
  ou: { titre: 'Où est… ?', emoji: '📍', scene: 'On cherche un livre, puis quelqu’un.',
    lignes: [['A', 'ayna-kitab'], ['B', 'kitab-table'], ['A', 'ayna-prof'], ['B', 'prof-ecole']],
    qcm: [['Où est le livre ?', 'Sur la table', 'Dans le sac', 'Sous la table'], ['Où est l’enseignant ?', 'À l’école', 'À la maison', 'À la mosquée']] },
  famille: { titre: 'Ta famille, ta maison', emoji: '🏠', scene: 'Une amie pose des questions.',
    lignes: [['B', 'combien-freres'], ['A', 'frere-soeur'], ['B', 'hal-maison'], ['A', 'non-petite'], ['A', 'ma-maison'], ['B', 'as-chat'], ['A', 'oui-chatte']],
    qcm: [['Combien a-t-il de frères et sœurs ?', 'Un frère et une sœur', 'Deux frères', 'Deux sœurs'], ['Comment est sa maison ?', 'Petite', 'Grande', 'Neuve'], ['Sa maison est près de quoi ?', 'De la mosquée', 'De l’école', 'Du marché'], ['Quel animal a-t-il ?', 'Une petite chatte', 'Un grand chien', 'Un oiseau']] },
  maison: { titre: 'Une belle maison', emoji: '🏡', scene: 'Première histoire : on entre dans une maison.', histoire: true,
    lignes: [['N', 'belle-maison'], ['N', 'porte-grande'], ['N', 'bab-ouvert'], ['N', 'deux-chambres'], ['N', 'walad-maison'], ['N', 'kitab-table'], ['N', 'chat-table']],
    qcm: [['Comment est la porte ?', 'Grande et ouverte', 'Petite et fermée', 'Neuve'], ['Combien y a-t-il de chambres ?', 'Deux', 'Une', 'Trois'], ['Où est le chat ?', 'Sous la table', 'Sur la table', 'Dans le sac']] },
  ecole: { titre: 'Une journée d’école', emoji: '🏫', scene: 'L’histoire se passe hier, du matin au soir.', histoire: true,
    lignes: [['N', 'fille-ecole'], ['N', 'prof-porte'], ['N', 'prof-ecrit'], ['N', 'eleve-ecrit'], ['N', 'fille-eau'], ['N', 'enfants-sortis'], ['N', 'prof-rentre']],
    qcm: [['Qui a ouvert la porte ?', 'L’enseignant', 'La fille', 'L’élève'], ['Qu’a bu la fille ?', 'De l’eau', 'Du jus', 'Du lait'], ['Que fait l’enseignant à la fin ?', 'Il rentre à la maison', 'Il va à la mosquée', 'Il va au marché']] },
  hier: { titre: 'Qu’as-tu fait ?', emoji: '💬', scene: 'Deux amis parlent d’hier.',
    lignes: [['B', 'quoi-ecrit'], ['A', 'jai-ecrit'], ['B', 'pourquoi-mosquee'], ['A', 'pour-priere'], ['B', 'quand-revenu'], ['A', 'hier']],
    qcm: [['Qu’a-t-il écrit ?', 'La leçon', 'Une lettre', 'Un livre'], ['Pourquoi est-il allé à la mosquée ?', 'Pour la prière', 'Pour la leçon', 'Pour voir un ami'], ['Quand est-il revenu ?', 'Hier', 'Aujourd’hui', 'Demain']] },
  soir: { titre: 'La fin de la journée', emoji: '🌇', scene: 'Tout le monde est occupé, puis l’appel retentit.', histoire: true,
    lignes: [['N', 'enfants-jouent'], ['N', 'enfant-lait'], ['N', 'mere-lave'], ['N', 'lettre-mere'], ['N', 'entendu-adhan'], ['N', 'musulmans-prient']],
    qcm: [['Où jouent les enfants ?', 'Dans le jardin', 'Dans la rue', 'À l’école'], ['Que boit l’enfant ?', 'Du lait', 'De l’eau', 'Du café'], ['Qu’a-t-on entendu ?', 'L’appel à la prière', 'La sonnette', 'La pluie']] },
};

/* Versets : le texte arabe vient de coran/NNN.json (outils/verifier_methode.js le contrôle).
   v : traduction du sens (Muhammad Hamidullah) ; m : [mot arabe, sens dans le verset] */
const MET_VERSETS = {
  '1:1': { v: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux", m: [["بِسْمِ","au nom de"],["ٱللَّهِ","Allah"],["ٱلرَّحْمَٰنِ","le Tout Miséricordieux"],["ٱلرَّحِيمِ","le Très Miséricordieux"]] },
  '1:2': { v: "Louange à Allah, Seigneur de l'univers", m: [["ٱلْحَمْدُ","la louange"],["لِلَّهِ","à Allah"],["رَبِّ","Seigneur de"],["ٱلْعَٰلَمِينَ","l’univers"]] },
  '1:3': { v: "Le Tout Miséricordieux, le Très Miséricordieux", m: [["ٱلرَّحْمَٰنِ","le Tout Miséricordieux"],["ٱلرَّحِيمِ","le Très Miséricordieux"]] },
  '1:4': { v: "Maître du Jour de la rétribution", m: [["مَٰلِكِ","Maître de"],["يَوْمِ","jour de"],["ٱلدِّينِ","la rétribution"]] },
  '1:5': { v: "C'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons secours", m: [["إِيَّاكَ","Toi seul"],["نَعْبُدُ","nous adorons"],["وَإِيَّاكَ","et Toi seul"],["نَسْتَعِينُ","nous implorons l’aide"]] },
  '1:6': { v: "Guide-nous dans le droit chemin", m: [["ٱهْدِنَا","guide-nous"],["ٱلصِّرَٰطَ","le chemin"],["ٱلْمُسْتَقِيمَ","droit"]] },
  '1:7': { v: "le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés", m: [["صِرَٰطَ","le chemin de"],["ٱلَّذِينَ","ceux que"],["أَنْعَمْتَ","Tu as comblés"],["عَلَيْهِمْ","sur eux"],["غَيْرِ","non pas"],["ٱلْمَغْضُوبِ","ceux qui ont encouru la colère"],["عَلَيْهِمْ","sur eux"],["وَلَا","ni"],["ٱلضَّآلِّينَ","les égarés"]] },
  '112:1': { v: "Dis: Il est Allah, Unique", m: [["قُلْ","dis"],["هُوَ","Il"],["ٱللَّهُ","Allah"],["أَحَدٌ","Unique"]] },
  '112:2': { v: "Allah, Le Seul à être imploré pour ce que nous désirons", m: [["ٱللَّهُ","Allah"],["ٱلصَّمَدُ","le Seul imploré"]] },
  '112:3': { v: "Il n'a jamais engendré, n'a pas été engendré non plus", m: [["لَمْ","ne… pas"],["يَلِدْ","Il engendre"],["وَلَمْ","et ne… pas"],["يُولَدْ","Il est engendré"]] },
  '112:4': { v: "Et nul n'est égal à Lui", m: [["وَلَمْ","et ne… pas"],["يَكُن","est"],["لَّهُۥ","pour Lui"],["كُفُوًا","égal"],["أَحَدٌۢ","personne"]] },
  '103:1': { v: "Par le Temps", m: [["وَٱلْعَصْرِ","par le Temps"]] },
  '103:2': { v: "L'homme est certes, en perdition", m: [["إِنَّ","certes"],["ٱلْإِنسَٰنَ","l’être humain"],["لَفِى","est bien dans"],["خُسْرٍ","une perte"]] },
  '103:3': { v: "sauf ceux qui croient et accomplissent les bonnes œuvres, s'enjoignent mutuellement la vérité et s'enjoignent mutuellement l'endurance", m: [["إِلَّا","sauf"],["ٱلَّذِينَ","ceux qui"],["ءَامَنُوا۟","ont cru"],["وَعَمِلُوا۟","et ont accompli"],["ٱلصَّٰلِحَٰتِ","les bonnes œuvres"],["وَتَوَاصَوْا۟","et se sont recommandé"],["بِٱلْحَقِّ","la vérité"],["وَتَوَاصَوْا۟","et se sont recommandé"],["بِٱلصَّبْرِ","la patience"]] },
  '108:1': { v: "Nous t'avons certes, accordé l'Abondance", m: [["إِنَّآ","certes, Nous"],["أَعْطَيْنَٰكَ","t’avons accordé"],["ٱلْكَوْثَرَ","l’Abondance"]] },
  '108:2': { v: "Accomplis la Salât pour ton Seigneur et sacrifie", m: [["فَصَلِّ","prie donc"],["لِرَبِّكَ","pour ton Seigneur"],["وَٱنْحَرْ","et sacrifie"]] },
  '108:3': { v: "Celui qui te hait sera certes, sans postérité", m: [["إِنَّ","certes"],["شَانِئَكَ","celui qui te hait"],["هُوَ","c’est lui"],["ٱلْأَبْتَرُ","le sans postérité"]] },
  '114:1': { v: "Dis: Je cherche protection auprès du Seigneur des hommes", m: [["قُلْ","dis"],["أَعُوذُ","je cherche protection"],["بِرَبِّ","auprès du Seigneur de"],["ٱلنَّاسِ","les gens"]] },
  '114:2': { v: "Le Souverain des hommes", m: [["مَلِكِ","Souverain de"],["ٱلنَّاسِ","les gens"]] },
  '114:3': { v: "Dieu des hommes", m: [["إِلَٰهِ","Dieu de"],["ٱلنَّاسِ","les gens"]] },
  '114:4': { v: "contre le mal du mauvais conseiller, furtif", m: [["مِن","contre"],["شَرِّ","le mal de"],["ٱلْوَسْوَاسِ","le mauvais conseiller"],["ٱلْخَنَّاسِ","celui qui se dérobe"]] },
  '114:5': { v: "qui souffle le mal dans les poitrines des hommes", m: [["ٱلَّذِى","celui qui"],["يُوَسْوِسُ","souffle le mal"],["فِى","dans"],["صُدُورِ","les poitrines de"],["ٱلنَّاسِ","les gens"]] },
  '114:6': { v: "qu'il (le conseiller) soit un djinn, ou un être humain", m: [["مِنَ","parmi"],["ٱلْجِنَّةِ","les djinns"],["وَٱلنَّاسِ","et les gens"]] },
};

const MET_NIVEAUX = [
  { n: 1, titre: 'Mes premiers mots', ar: 'كَلِمَاتِي', but: 'Lire tes premiers mots et saluer en arabe.', color: '#6C4CF5', lecons: [
    { id: '1-1', type: 'lire', titre: 'Ton premier mot', but: 'Lire et écrire ton premier mot : porte.', lettres: ['ب', 'ا'], signes: ['a', 'aa'], contrastes: [['بَ', 'بَا']], mots: ['بَاب', 'أَب'],
      ess: ['On lit de droite à gauche.', 'بَ est bref, بَا est long.', 'Le petit signe sur l’alif (أ) est la hamza : on lit juste sa voyelle.', 'À la fin d’un mot seul, la dernière lettre se lit sans voyelle : bâb.'] },
    { id: '1-2', type: 'parler', titre: 'Se saluer', but: 'Dire bonjour, répondre et demander comment ça va.', phrases: ['salam', 'salam2', 'haluka', 'bikhayr', 'aslama'],
      ess: ['On répond à السَّلَامُ عَلَيْكُمْ en inversant : وَعَلَيْكُمُ السَّلَامُ.', 'À une femme, on dit كَيْفَ حَالُكِ (ḥâlouki).', 'Ici, tu apprends à l’oreille. Lire viendra tout seul.'] },
    { id: '1-3', type: 'lire', titre: 'Les points changent tout', but: 'Distinguer ب, ت et ن.', lettres: ['ت', 'ن'], signes: ['i', 'ii'], contrastes: [['بَ', 'تَ'], ['تِ', 'تِي'], ['نَ', 'تَ']], mots: ['تِين', 'نَبَات'],
      ess: ['Un point dessous : ب. Deux points dessus : ت. Un point dessus : ن.', 'Kasra = « i », toujours sous la lettre.', 'ي sert ici à allonger : تِي se lit tî.'] },
    { id: '1-4', type: 'lire', titre: 'Le son « ou »', but: 'Lire les trois voyelles sans hésiter.', lettres: ['ل', 'م'], signes: ['u', 'uu'], contrastes: [['مُ', 'مَ'], ['لُ', 'لِ'], ['مُ', 'مُو']], mots: ['مَال', 'أَلَم', 'لَبَن', 'إِمَام'],
      ess: ['Trois voyelles brèves : a, i, ou.', 'Trois longues : â (ا), î (ي), oû (و).', 'La hamza passe sous l’alif quand on lit « i » : إِمَام.'] },
    { id: '1-5', type: 'lire', titre: 'Les lettres qui ne s’attachent pas', but: 'Lire des mots avec une lettre sans voyelle.', lettres: ['د', 'ر'], signes: ['o'], contrastes: [['دَ', 'رَ'], ['رُ', 'دُ']], mots: ['نَار', 'نَمِر', 'بَارِد', 'بِنْت', 'تَمْر'],
      ess: ['د et ر ne se relient jamais à la lettre suivante.', 'Le soukoun coupe la voyelle : بِنْ se lit bin.', 'Le ر est roulé, comme en espagnol.'] },
    { id: '1-6', type: 'parler', titre: 'Qui es-tu ?', but: 'Te présenter en deux phrases.', mots: ['أَنَا', 'أَنْتَ', 'أَنْتِ', 'نَعَمْ', 'لَا'], phrases: ['ana-talib', 'ana-taliba', 'man-anti', 'hal-talib', 'oui-talib'],
      regle: { titre: 'Pas de verbe « être »', texte: 'Au présent, on pose les deux mots côte à côte : « moi étudiant » suffit pour dire « je suis étudiant ».', ex: ['ana-talib', 'ana-taliba'],
        exos: [['أَنَا ___', 'Je suis étudiante.', ['طَالِبَةٌ', 'طَالِبٌ'], 'Une femme parle : on ajoute ة.'], ['___ أَنْتَ طَالِبٌ؟', 'Es-tu étudiant ?', ['هَلْ', 'نَعَمْ', 'أَنَا'], 'هَلْ ouvre une question à laquelle on répond oui ou non.']] },
      texte: 'rencontre',
      ess: ['أَنَا = je. أَنْتَ = tu (homme). أَنْتِ = tu (femme).', 'Pas de verbe « être » au présent.', 'هَلْ au début transforme la phrase en question.'] },
    { id: '1-7', type: 'lire', titre: 'Livre, verre, garçon', but: 'Lire cinq mots de tous les jours.', lettres: ['ك', 'و'], contrastes: [['كَ', 'كُ'], ['وَ', 'رَ'], ['كُ', 'كُو']], mots: ['وَلَد', 'كِتَاب', 'كُوب', 'نُور', 'كَلْب'],
      ess: ['و se lit « w » avec une voyelle, et allonge le « ou » sans voyelle.', 'و ne s’attache pas à la lettre suivante.', 'Le و a une petite boucle en tête, le ر n’en a pas.'] },
    { id: '1-8', type: 'lire', titre: 'La maison et le jour', but: 'Lire les sons « ay » et « aw ».', lettres: ['س', 'ي'], contrastes: [['سَ', 'سِ'], ['يَ', 'يُ'], ['سِ', 'سِي']], mots: ['بَيْت', 'يَد', 'يَوْم', 'سَمَك', 'دَرْس', 'كَبِير'],
      ess: ['َ + يْ se lit « ay » : بَيْت, bayt.', 'َ + وْ se lit « aw » : يَوْم, yawm.', 'س a trois petites dents, sans point.'] },
    { id: '1-9', type: 'lire', titre: 'La lettre qui compte double', but: 'Entendre et lire la chadda.', lettres: [], signes: ['shadda'], contrastes: [['بَ', 'بَّ'], ['نَ', 'نَّ'], ['سُ', 'سُّ']], mots: ['أُمّ', 'رَبّ', 'دُبّ', 'سُكَّر', 'رُمَّان'],
      ess: ['La chadda double la lettre.', 'On appuie, puis on continue : souk-kar.', 'Oublier la chadda peut changer le sens du mot.'] },
  ] },
  { n: 2, titre: 'Les 28 lettres', ar: 'الْحُرُوف', but: 'Reconnaître, écrire et prononcer tout l’alphabet.', color: '#0B7A69', lecons: [
    { id: '2-1', type: 'lire', titre: 'Du fond de la gorge', but: 'Lire ح et ج.', lettres: ['ح', 'ج'], contrastes: [['حَ', 'جَ'], ['حُ', 'جُ']], mots: ['جَمَل', 'حَلِيب', 'بَحْر', 'رَجُل', 'مَسْجِد', 'جَدِيد'],
      ess: ['Même forme : sans point ح, avec un point ج.', 'ح : souffle chaud, comme pour embuer une vitre.', 'ج se lit « dj ».'] },
    { id: '2-2', type: 'lire', titre: 'Deux « k » différents', but: 'Distinguer ق et ك.', lettres: ['ق', 'ف'], contrastes: [['قَ', 'كَ'], ['قُ', 'كُ'], ['قِ', 'فِ']], mots: ['قَلَم', 'قَمَر', 'فِيل', 'قَلْب', 'سُوق', 'فَم'],
      ess: ['ق se fait tout au fond, ك plus en avant.', 'Un point : ف. Deux points : ق.', 'قَلْب = cœur, كَلْب = chien : la différence compte !'] },
    { id: '2-3', type: 'parler', titre: 'Ma famille', but: 'Parler de ta famille.', mots: ['أَب', 'أُمّ', 'أَخ', 'أُخْت', 'طَبِيب'], phrases: ['frere-soeur', 'abi-tabib', 'combien-freres', 'sabah', 'sabah2'],
      regle: { titre: 'J’ai : عِنْدِي', texte: 'L’arabe n’a pas de verbe « avoir » courant. On dit « chez moi » : عِنْدِي. Pour « tu as », la fin change : عِنْدَكَ.', ex: ['frere-soeur', 'combien-freres'],
        exos: [['___ أَخٌ وَأُخْتٌ', 'J’ai un frère et une sœur.', ['عِنْدِي', 'عِنْدَكَ'], '« Chez moi » finit par ـِي.'], ['كَمْ أَخًا ___؟', 'Combien de frères as-tu ?', ['عِنْدَكَ', 'عِنْدِي'], '« Chez toi » finit par ـكَ.']] },
      ess: ['عِنْدِي = j’ai. عِنْدَكَ = tu as (homme).', 'ـِي à la fin d’un nom = mon, ma : أَبِي, mon père.', 'كَمْ = combien.'] },
    { id: '2-4', type: 'lire', titre: 'Soleil et thé', but: 'Lire ش et خ.', lettres: ['ش', 'خ'], contrastes: [['شَ', 'سَ'], ['خَ', 'حَ'], ['خُ', 'جُ']], mots: ['شَمْس', 'شَاي', 'أَخ', 'أُخْت', 'خَرُوف', 'مِشْمِش'],
      ess: ['س sans point = « s ». ش avec trois points = « ch ».', 'ح ج خ : seul le point change.', 'خ racle, ح souffle.'] },
    { id: '2-5', type: 'lire', titre: 'Le ‘ayn et le h', but: 'Entendre ع et ه.', lettres: ['ع', 'ه'], contrastes: [['عَ', 'أَ'], ['هَ', 'حَ'], ['عُ', 'هُ']], mots: ['عَيْن', 'عَسَل', 'نَهْر', 'شَارِع', 'وَجْه', 'سَرِيع'],
      ess: ['ع : la gorge se serre au milieu. Écoute, imite, recommence.', 'ه : un souffle léger, comme « hello ».', 'ع et ه changent beaucoup de forme dans le mot.'] },
    { id: '2-6', type: 'lire', titre: 'Les sons épais', but: 'Distinguer ص de س et ط de ت.', lettres: ['ص', 'ط'], contrastes: [['صَ', 'سَ'], ['طَ', 'تَ'], ['صُ', 'سُ']], mots: ['طِفْل', 'قَمِيص', 'طَبِيب', 'صَبَاح', 'مَطَر', 'قِطّ'],
      ess: ['ص et ط sont graves : la langue se creuse.', 'Après une lettre épaisse, le « a » devient presque « o ».', 'صَ est à سَ ce que طَ est à تَ.'] },
    { id: '2-7', type: 'parler', titre: 'Où est… ?', but: 'Demander où se trouve quelque chose.', mots: ['أَيْنَ', 'فِي', 'عَلَى', 'تَحْتَ', 'طَاوِلَة'], phrases: ['ayna-kitab', 'kitab-table', 'qalam-sac', 'chat-table', 'ayna-prof', 'prof-ecole'],
      regle: { titre: 'Dans, sur, sous', texte: 'Après فِي (dans), عَلَى (sur) et تَحْتَ (sous), le nom prend le son « i » à la fin.', ex: ['walad-maison', 'kitab-table'],
        exos: [['الْقِطُّ ___ الطَّاوِلَةِ', 'Le chat est sous la table.', ['تَحْتَ', 'عَلَى', 'فِي'], 'تَحْتَ = sous.'], ['الْكِتَابُ عَلَى ___', 'Le livre est sur la table.', ['الطَّاوِلَةِ', 'الطَّاوِلَةُ'], 'Après عَلَى, la fin du mot se lit « i ».'], ['___ الْمُعَلِّمُ؟', 'Où est l’enseignant ?', ['أَيْنَ', 'مَنْ', 'هَلْ'], 'أَيْنَ = où.']] },
      texte: 'ou',
      ess: ['أَيْنَ = où. فِي = dans. عَلَى = sur. تَحْتَ = sous.', 'Le nom qui suit finit en « i » : الْبَيْتِ.', 'Si on s’arrête sur le mot, cette voyelle ne s’entend pas.'] },
    { id: '2-8', type: 'lire', titre: 'Du pain et de la neige', but: 'Lire ز et ث.', lettres: ['ز', 'ث'], contrastes: [['زَ', 'رَ'], ['ثَ', 'سَ'], ['ثَ', 'تَ']], mots: ['خُبْز', 'زَيْت', 'ثَلْج', 'حَزِين', 'ثَعْلَب', 'كَرَز'],
      ess: ['ر sans point, ز avec un point.', 'ث : la langue sort un peu, comme « think ».', 'ب ت ث ن : compte les points et regarde où ils sont.'] },
    { id: '2-9', type: 'lire', titre: 'La langue entre les dents', but: 'Distinguer ذ, ز et د, ض.', lettres: ['ذ', 'ض'], contrastes: [['ذَ', 'زَ'], ['ضَ', 'دَ'], ['ذَ', 'دَ']], mots: ['أُذُن', 'أَرْض', 'بَيْض', 'مَرِيض', 'أَخْضَر', 'أُسْتَاذ'],
      ess: ['ذ : comme le « th » de « this ».', 'ض est le « d » épais, célèbre en arabe.', 'د ذ ر ز و ا ne s’attachent jamais à la suite.'] },
    { id: '2-10', type: 'lire', titre: 'Les deux dernières', but: 'Terminer l’alphabet !', lettres: ['ظ', 'غ'], contrastes: [['ظَ', 'ذَ'], ['غَ', 'خَ'], ['غَ', 'عَ']], mots: ['صَغِير', 'غُرَاب', 'ظَهْر', 'نَظِيف', 'غَزَال', 'ظُهْر'],
      ess: ['غ ressemble au « r » français.', 'ظ est un ذ épais.', 'Tu connais les 28 lettres !'] },
  ] },
  { n: 3, titre: 'Je lis des phrases', ar: 'الْجُمْلَة', but: 'Lire et comprendre des phrases entières.', color: '#C2410C', lecons: [
    { id: '3-1', type: 'lire', titre: 'La fin des mots', but: 'Lire ة et ء.', lettres: [], signes: ['ta', 'hamza'], contrastes: [], mots: ['سَاعَة', 'مَدْرَسَة', 'مَاء', 'سَمَاء', 'شَجَرَة', 'قَهْوَة', 'سَيَّارَة'],
      ess: ['ة finit souvent un mot féminin.', 'ء est un petit arrêt de la gorge.', 'مَاء (eau) finit par cet arrêt : mâ’.'] },
    { id: '3-2', type: 'parler', titre: 'C’est un livre', but: 'Montrer et nommer les choses.', signes: ['tanwin'], mots: ['هَذَا', 'هَذِهِ', 'مَا', 'مَنْ'], phrases: ['hadha-kitab', 'hadha-walad', 'hadha-prof', 'hadhihi-voiture', 'hadhihi-bint', 'ma-hadha', 'ma-hadhihi', 'man-hadha'],
      regle: { titre: 'هَذَا ou هَذِهِ ?', texte: 'هَذَا devant un mot masculin, هَذِهِ devant un mot féminin. Presque tous les mots en ة sont féminins.', ex: ['hadha-kitab', 'hadhihi-voiture'],
        exos: [['___ سَيَّارَةٌ', 'C’est une voiture.', ['هَذِهِ', 'هَذَا'], 'سَيَّارَة finit par ة : féminin.'], ['___ وَلَدٌ', 'C’est un garçon.', ['هَذَا', 'هَذِهِ'], 'Un garçon : masculin.'], ['___ بِنْتٌ', 'C’est une fille.', ['هَذِهِ', 'هَذَا'], 'بِنْت est féminin, même sans ة.'], ['___ هَذَا؟', 'Qui est-ce ?', ['مَنْ', 'مَا'], 'مَنْ pour une personne, مَا pour une chose.']] },
      texte: 'quoi',
      ess: ['هَذَا : masculin. هَذِهِ : féminin.', 'مَا = quoi. مَنْ = qui.', 'Le premier « â » de هَذَا s’entend mais ne s’écrit pas.'] },
    { id: '3-3', type: 'parler', titre: 'Le, la : الْ', but: 'Dire « la maison est grande ».', signes: ['lune'], mots: ['الْبَيْت', 'الْكِتَاب', 'مَفْتُوح', 'صَغِير', 'جَدِيد'], phrases: ['bayt-kabir', 'bab-ouvert', 'kitab-jadid', 'eau-froide', 'walad-saghir', 'bint-saghira'],
      regle: { titre: 'Avec الْ, plus de « oun »', texte: 'كِتَابٌ = un livre. الْكِتَابُ = le livre. L’article et le tanwin ne vont jamais ensemble.', ex: ['hadha-kitab', 'kitab-jadid'],
        exos: [['___ كَبِيرٌ', 'La maison est grande.', ['الْبَيْتُ', 'بَيْتٌ', 'الْبَيْتٌ'], '« La » : الْ devant, et une seule damma à la fin.'], ['الْبِنْتُ ___', 'La fille est petite.', ['صَغِيرَةٌ', 'صَغِيرٌ'], 'La fille est féminine : l’adjectif prend ة.'], ['الْوَلَدُ ___', 'Le garçon est petit.', ['صَغِيرٌ', 'صَغِيرَةٌ'], 'Le garçon est masculin : pas de ة.']] },
      ess: ['الْ = le, la, les. Il se colle au mot.', 'الْ et tanwin : jamais ensemble.', 'Nom avec الْ + adjectif sans الْ = une phrase complète.'] },
    { id: '3-4', type: 'parler', titre: 'Le soleil mange le ل', but: 'Lire ach-chams sans te tromper.', signes: ['soleil'], mots: ['الشَّمْس', 'النُّور', 'السَّمَاء', 'الصَّلَاة'], phrases: ['soleil-grand', 'ciel-bleu', 'voiture-neuve'],
      regle: { titre: 'al- ou pas ?', texte: 'Regarde la lettre après الـ. Si elle porte une chadda, le ل ne se prononce pas.', ex: ['soleil-grand', 'bayt-kabir'],
        exos: [['___ كَبِيرَةٌ', 'Le soleil est grand.', ['الشَّمْسُ', 'الْقَمَرُ', 'الْبَيْتُ'], 'En arabe, le soleil est féminin : كَبِيرَةٌ.'], ['السَّيَّارَةُ ___', 'La voiture est neuve.', ['جَدِيدَةٌ', 'جَدِيدٌ'], 'سَيَّارَة est féminin.']] },
      ess: ['Lettre avec chadda après الـ : on saute le ل.', 'الشَّمْس = ach-chams. الْقَمَر = al-qamar.', 'La moitié des lettres sont solaires : 14 sur 28.'] },
    { id: '3-5', type: 'parler', titre: 'Je, tu, il, elle', but: 'Dire qui est qui.', mots: ['هُوَ', 'هِيَ', 'نَحْنُ', 'صَدِيق', 'مُعَلِّم'], phrases: ['houwa-ami', 'hiya-taliba', 'anti-prof', 'hiya-prof', 'abi-tabib'],
      regle: { titre: 'Du masculin au féminin', texte: 'Pour un métier ou un adjectif, ajoute ة : مُعَلِّمٌ devient مُعَلِّمَةٌ.', ex: ['hadha-prof', 'hiya-prof'],
        exos: [['هِيَ ___', 'Elle est étudiante.', ['طَالِبَةٌ', 'طَالِبٌ'], 'هِيَ = elle : on ajoute ة.'], ['___ صَدِيقٌ', 'Il est un ami.', ['هُوَ', 'هِيَ'], 'صَدِيقٌ est masculin : هُوَ.'], ['___ مُعَلِّمَةٌ', 'Tu es enseignante.', ['أَنْتِ', 'أَنْتَ', 'هُوَ'], 'À une femme : أَنْتِ, avec « i ».']] },
      ess: ['هُوَ = il. هِيَ = elle. نَحْنُ = nous.', '+ ة = le féminin.', 'أَنْتَ à un homme, أَنْتِ à une femme.'] },
  ] },
  { n: 4, titre: 'Je décris mon monde', ar: 'عَالَمِي', but: 'Parler de ce que tu as et de ce qui t’entoure.', color: '#BE185D', lecons: [
    { id: '4-1', type: 'parler', titre: 'J’ai, tu as, il a', but: 'Dire ce que chacun possède.', mots: ['عِنْدِي', 'عِنْدَكَ', 'عِنْدَهُ', 'عِنْدَهَا', 'حَقِيبَة'], phrases: ['indi-kitab', 'indahu-voiture', 'indaha-sac', 'indana-maison', 'laysa-qalam'],
      regle: { titre: 'La fin dit à qui', texte: 'ـِي moi, ـكَ toi, ـهُ lui, ـهَا elle, ـنَا nous. Pour dire « ne… pas avoir », mets لَيْسَ devant.', ex: ['indahu-voiture', 'indaha-sac'],
        exos: [['___ حَقِيبَةٌ', 'Elle a un sac.', ['عِنْدَهَا', 'عِنْدَهُ', 'عِنْدِي'], 'ـهَا = elle.'], ['___ بَيْتٌ كَبِيرٌ', 'Nous avons une grande maison.', ['عِنْدَنَا', 'عِنْدَهُ', 'عِنْدَكَ'], 'ـنَا = nous.'], ['___ عِنْدِي قَلَمٌ', 'Je n’ai pas de stylo.', ['لَيْسَ', 'هَلْ', 'مَنْ'], 'لَيْسَ dit que ce n’est pas le cas.']] },
      ess: ['ـِي = moi, ـكَ = toi, ـهُ = lui, ـهَا = elle, ـنَا = nous.', 'لَيْسَ عِنْدِي = je n’ai pas.', 'Ces mêmes fins servent pour « mon, ton, son ».'] },
    { id: '4-2', type: 'parler', titre: 'Mon stylo, le livre du garçon', but: 'Dire à qui sont les choses.', mots: ['قَلَمِي', 'بَيْتِي', 'كِتَابِي', 'قَرِيب'], phrases: ['mon-stylo', 'ma-maison', 'livre-garcon', 'sac-fille', 'porte-grande', 'voiture-pere'],
      regle: { titre: 'Le livre du garçon', texte: 'On colle deux noms : « livre + le garçon ». Le premier n’a ni الْ ni tanwin, le second finit en « i ».', ex: ['livre-garcon', 'sac-fille'],
        exos: [['___ الْوَلَدِ', 'Le livre du garçon.', ['كِتَابُ', 'الْكِتَابُ', 'كِتَابٌ'], 'Le premier nom reste nu : ni الْ, ni tanwin.'], ['بَابُ ___ كَبِيرٌ', 'La porte de la maison est grande.', ['الْبَيْتِ', 'الْبَيْتُ'], 'Le second nom finit en « i ».'], ['هٰذَا ___', 'C’est mon stylo.', ['قَلَمِي', 'قَلَمٌ', 'الْقَلَمُ'], 'ـِي = mon, ma.']] },
      ess: ['ـِي à la fin = mon, ma.', 'Livre + le garçon = le livre du garçon.', 'Le premier nom ne prend jamais الْ.'] },
    { id: '4-3', type: 'parler', titre: 'Questions entre amis', but: 'Tenir une vraie petite conversation.', mots: ['كَمْ', 'كَيْفَ', 'هَلْ', 'قِطّ', 'مَدِينَة'], phrases: ['hal-maison', 'non-petite', 'as-chat', 'oui-chatte', 'habites-ville'], texte: 'famille',
      ess: ['هَلْ + phrase = question oui ou non.', 'كَمْ + un nom au singulier = combien de…', 'Réponds d’abord نَعَمْ ou لَا, puis ta phrase.'] },
    { id: '4-4', type: 'parler', titre: 'Une belle maison', but: 'Lire et comprendre ta première histoire.', mots: ['جَمِيل', 'طَوِيل', 'غُرْفَة', 'وَرْدَة'], phrases: ['belle-maison', 'voiture-neuve2', 'grande-ecole', 'homme-grand', 'rose-belle', 'deux-chambres'],
      regle: { titre: 'L’adjectif copie le nom', texte: 'Il vient après et l’imite en tout : masculin ou féminin, avec ou sans الْ, même voyelle finale.', ex: ['homme-grand', 'grande-ecole'],
        exos: [['عِنْدِي سَيَّارَةٌ ___', 'J’ai une voiture neuve.', ['جَدِيدَةٌ', 'جَدِيدٌ', 'الْجَدِيدَةُ'], 'Féminin et sans الْ, comme سَيَّارَةٌ.'], ['هَذَا بَيْتٌ ___', 'C’est une belle maison.', ['جَمِيلٌ', 'جَمِيلَةٌ'], 'بَيْت est masculin en arabe.']] },
      texte: 'maison',
      ess: ['Nom d’abord, adjectif ensuite.', 'L’adjectif imite le nom en tout.', 'ـَانِ à la fin = deux : غُرْفَتَانِ, deux chambres.'] },
  ] },
  { n: 5, titre: 'Je raconte', ar: 'أَحْكِي', but: 'Raconter hier, décrire maintenant.', color: '#1D4ED8', lecons: [
    { id: '5-1', type: 'parler', titre: 'Il est allé, elle est allée', but: 'Reconnaître un verbe au passé.', mots: ['ذَهَبَ', 'كَتَبَ', 'فَتَحَ', 'شَرِبَ', 'خَرَجَ', 'رَجَعَ'], phrases: ['garcon-mosquee', 'fille-ecole', 'prof-porte', 'eleve-ecrit', 'fille-eau', 'fatima-jus'],
      regle: { titre: 'Le passé : il et elle', texte: 'La forme la plus simple veut dire « il a… » : كَتَبَ. Ajoute ـَتْ pour « elle ». Le verbe se place souvent en premier.', ex: ['garcon-mosquee', 'fille-ecole'],
        exos: [['___ فَاطِمَةُ الْعَصِيرَ', 'Fatima a bu le jus.', ['شَرِبَتْ', 'شَرِبَ', 'شَرِبْتُ'], 'Elle : on ajoute ـَتْ.'], ['___ الْوَلَدُ إِلَى الْمَسْجِدِ', 'Le garçon est allé à la mosquée.', ['ذَهَبَ', 'ذَهَبَتْ'], 'Il : la forme simple.'], ['ذَهَبَتِ الْبِنْتُ ___ الْمَدْرَسَةِ', 'La fille est allée à l’école.', ['إِلَى', 'فِي', 'مِنَ'], 'إِلَى = vers, à.']] },
      ess: ['كَتَبَ = il a écrit. كَتَبَتْ = elle a écrit.', 'Verbe, puis celui qui agit, puis le reste.', 'Devant الْ, ـَتْ devient ـَتِ pour relier : ذَهَبَتِ الْبِنْتُ.'] },
    { id: '5-2', type: 'parler', titre: 'Une journée d’école', but: 'Suivre une histoire au passé.', mots: ['دَرْس', 'طَالِب', 'مِنْ', 'إِلَى'], phrases: ['prof-ecrit', 'enfants-sortis', 'prof-rentre', 'entre-maison'], texte: 'ecole',
      ess: ['مِنْ = de (on en vient). إِلَى = vers (on y va).', 'Repère d’abord le verbe : il ouvre la phrase.', 'Tu viens de suivre une histoire entière en arabe.'] },
    { id: '5-3', type: 'parler', titre: 'Qu’as-tu fait ?', but: 'Poser des questions sur hier et répondre.', mots: ['مَاذَا', 'لِمَاذَا', 'مَتَى', 'أَمْس'], phrases: ['quoi-ecrit', 'jai-ecrit', 'pourquoi-mosquee', 'pour-priere', 'quand-revenu', 'hier', 'pas-cafe', 'frere-marche', 'pas-compris'],
      regle: { titre: 'Je, tu, et « ne… pas »', texte: 'Je : ـْتُ. Tu (homme) : ـْتَ. Pour nier le passé, mets مَا devant le verbe.', ex: ['jai-ecrit', 'quoi-ecrit', 'pas-compris'],
        exos: [['___ الدَّرْسَ', 'J’ai écrit la leçon.', ['كَتَبْتُ', 'كَتَبْتَ', 'كَتَبَتْ'], 'Je = ـْتُ, avec le son « ou ».'], ['مَتَى ___؟', 'Quand es-tu revenu ?', ['رَجَعْتَ', 'رَجَعْتُ', 'رَجَعَ'], 'Tu (homme) = ـْتَ.'], ['___ شَرِبْتُ الْقَهْوَةَ', 'Je n’ai pas bu le café.', ['مَا', 'هَلْ', 'مَنْ'], 'مَا devant un verbe au passé = ne… pas.']] },
      texte: 'hier',
      ess: ['كَتَبْتُ = j’ai écrit. كَتَبْتَ = tu as écrit.', 'مَا + passé = ne… pas.', 'مَاذَا quoi, لِمَاذَا pourquoi, مَتَى quand.'] },
    { id: '5-4', type: 'parler', titre: 'En ce moment', but: 'Parler au présent.', mots: ['يَكْتُبُ', 'تَكْتُبُ', 'أَكْتُبُ', 'نَلْعَبُ', 'حَدِيقَة'], phrases: ['enfant-lait', 'enfants-jouent', 'mere-lave', 'lettre-mere', 'nous-jouons', 'quand-vas'],
      regle: { titre: 'Le présent se lit au début', texte: 'La première lettre dit qui agit : أَ je, تَ tu ou elle, يَ il, نَ nous.', ex: ['lettre-mere', 'enfant-lait', 'nous-jouons'],
        exos: [['___ الطِّفْلُ الْحَلِيبَ', 'L’enfant boit le lait.', ['يَشْرَبُ', 'أَشْرَبُ', 'نَشْرَبُ'], 'Il = يَ.'], ['نَحْنُ ___ فِي الْحَدِيقَةِ', 'Nous jouons dans le jardin.', ['نَلْعَبُ', 'يَلْعَبُ', 'أَلْعَبُ'], 'Nous = نَ.'], ['___ أُمِّي الصُّحُونَ', 'Ma mère lave les assiettes.', ['تَغْسِلُ', 'يَغْسِلُ', 'أَغْسِلُ'], 'Elle = تَ.']] },
      texte: 'soir',
      ess: ['أَ je, تَ tu ou elle, يَ il, نَ nous.', 'Passé : on regarde la fin. Présent : on regarde le début.', 'Le même verbe : كَتَبَ, يَكْتُبُ.'] },
    { id: '5-5', type: 'parler', titre: 'Bois ! Ne joue pas !', but: 'Demander, interdire, remercier.', mots: ['شُكْرًا', 'عَفْوًا', 'شَارِع'], phrases: ['bois-eau', 'joue-pas', 'fadlik', 'jazak', 'insha', 'ahlan'],
      regle: { titre: 'Interdire avec لَا', texte: 'لَا + verbe au présent « tu », avec un soukoun à la fin : لَا تَلْعَبْ, ne joue pas. Et يَا sert à appeler quelqu’un.', ex: ['joue-pas', 'bois-eau'],
        exos: [['لَا ___ فِي الشَّارِعِ', 'Ne joue pas dans la rue !', ['تَلْعَبْ', 'تَلْعَبُ', 'يَلْعَبُ'], 'Interdiction : la fin prend un soukoun.'], ['اِشْرَبِ الْمَاءَ ___ أَحْمَدُ', 'Bois l’eau, Ahmed !', ['يَا', 'لَا', 'هَلْ'], 'يَا sert à appeler.']] },
      ess: ['لَا تَلْعَبْ = ne joue pas.', 'يَا + prénom pour appeler.', 'شُكْرًا, merci. عَفْوًا, de rien.'] },
  ] },
  { n: 6, titre: 'Je comprends ce que je récite', ar: 'الْقُرْآن', but: 'Comprendre mot à mot la Fâtiha et quatre courtes sourates.', color: '#8A5A00', lecons: [
    { id: '6-1', type: 'coran', titre: 'Al-Fâtiha, versets 1 à 4', but: 'Comprendre la louange qui ouvre la prière.', versets: ['1:1', '1:2', '1:3', '1:4'],
      ess: ['ٱلرَّحْمَٰن et ٱلرَّحِيم partagent la racine ر ح م, la miséricorde.', 'لِـ collé devant un mot = à, pour.', 'رَبِّ ٱلْعَٰلَمِينَ : deux noms collés, comme « le livre du garçon ».'] },
    { id: '6-2', type: 'coran', titre: 'Al-Fâtiha, versets 5 à 7', but: 'Comprendre la demande au cœur de la prière.', versets: ['1:5', '1:6', '1:7'],
      ess: ['نَـ au début du verbe = nous : نَعْبُدُ, comme نَلْعَبُ.', 'إِيَّاكَ placé en premier : « Toi seul ».', 'ـهِمْ à la fin = eux.'] },
    { id: '6-3', type: 'coran', titre: 'Al-Ikhlâs', but: 'Comprendre la sourate 112 en entier.', versets: ['112:1', '112:2', '112:3', '112:4'],
      ess: ['قُلْ = dis ! Un ordre, comme اِشْرَبْ.', 'لَمْ + verbe = ne… pas, dans le passé.', 'هُوَ : tu le connais déjà, « il ».'] },
    { id: '6-4', type: 'coran', titre: 'Al-‘Asr et Al-Kawthar', but: 'Comprendre les sourates 103 et 108.', versets: ['103:1', '103:2', '103:3', '108:1', '108:2', '108:3'],
      ess: ['إِنَّ ouvre une affirmation forte : certes.', 'وَ = et, mais aussi « par… » dans un serment : وَٱلْعَصْرِ.', 'ـُوا۟ à la fin d’un verbe au passé = ils.'] },
    { id: '6-5', type: 'coran', titre: 'An-Nâs', but: 'Comprendre la dernière sourate.', versets: ['114:1', '114:2', '114:3', '114:4', '114:5', '114:6'],
      ess: ['ٱلنَّاسِ (les gens) revient cinq fois.', 'رَبِّ, مَلِكِ, إِلَٰهِ : Seigneur, Souverain, Dieu.', 'فِى et مِن : dans, de. Tu les connais déjà.'] },
  ] },
];
