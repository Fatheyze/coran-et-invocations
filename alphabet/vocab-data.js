/* Harfi · Vocabulaire : les mots, rangés par grandes parties et par thèmes.

   Pour ajouter un mot : ajoute une ligne dans le thème voulu, au format
     emoji | mot arabe voyellé | phonétique | traduction
   Pour ajouter un thème : copie un bloc { id, titre, ar, emoji, mots } et
   donne-lui un id unique (il sert à garder les étoiles et la progression).

   Phonétique : â î oû = voyelles longues, ou = son « ou », ch = ش, dj = ج,
   kh = خ, gh = غ, th = ث, dh = ذ, ḥ = ح, ‘ = ع, ’ = coup de glotte (ء),
   ṣ ḍ ṭ ẓ = lettres épaisses, q = ق. */

const VOCAB_GROUPS = [
  {
    id: 'bases', titre: 'Les bases', emoji: '🧩', color: '#4A6CFF',
    themes: [
      { id: 'couleurs', titre: 'Les couleurs', ar: 'الْأَلْوَان', emoji: '🎨', mots: `
🎨 | لَوْن | lawn | une couleur
🔴 | أَحْمَر | aḥmar | rouge
🔵 | أَزْرَق | azraq | bleu
🟢 | أَخْضَر | akhḍar | vert
🟡 | أَصْفَر | aṣfar | jaune
⚪ | أَبْيَض | abyaḍ | blanc
⚫ | أَسْوَد | aswad | noir
🟠 | بُرْتُقَالِيّ | bourtouqâlî | orange
🟣 | بَنَفْسَجِيّ | banafsadjî | violet
🟤 | بُنِّيّ | bounnî | marron
🌸 | وَرْدِيّ | wardî | rose
🐘 | رَمَادِيّ | ramâdî | gris
🏆 | ذَهَبِيّ | dhahabî | doré
🥈 | فِضِّيّ | fiḍḍî | argenté
🌊 | سَمَاوِيّ | samâwî | bleu ciel
🌿 | زَيْتِيّ | zaytî | vert olive
` },
      { id: 'nombres', titre: 'Les nombres', ar: 'الْأَعْدَاد', emoji: '🔢', mots: `
0 | صِفْر | ṣifr | zéro
1 | وَاحِد | wâḥid | un
2 | اِثْنَان | ithnân | deux
3 | ثَلَاثَة | thalâtha | trois
4 | أَرْبَعَة | arba‘a | quatre
5 | خَمْسَة | khamsa | cinq
6 | سِتَّة | sitta | six
7 | سَبْعَة | sab‘a | sept
8 | ثَمَانِيَة | thamâniya | huit
9 | تِسْعَة | tis‘a | neuf
10 | عَشَرَة | ‘achara | dix
11 | أَحَدَ عَشَرَ | aḥada ‘achar | onze
12 | اِثْنَا عَشَرَ | ithnâ ‘achar | douze
20 | عِشْرُون | ‘ichroûn | vingt
30 | ثَلَاثُون | thalâthoûn | trente
40 | أَرْبَعُون | arba‘oûn | quarante
50 | خَمْسُون | khamsoûn | cinquante
60 | سِتُّون | sittoûn | soixante
70 | سَبْعُون | sab‘oûn | soixante-dix
80 | ثَمَانُون | thamânoûn | quatre-vingts
90 | تِسْعُون | tis‘oûn | quatre-vingt-dix
100 | مِائَة | mi’a | cent
1000 | أَلْف | alf | mille
½ | نِصْف | niṣf | la moitié
🔢 | رَقْم | raqm | un chiffre, un numéro
🥇 | أَوَّل | awwal | premier
` },
      { id: 'jours', titre: 'Les jours et le temps', ar: 'الْأَيَّام وَالْوَقْت', emoji: '📅', mots: `
📅 | يَوْم | yawm | un jour
☀️ | الْأَحَد | al-aḥad | dimanche
🌙 | الْإِثْنَيْن | al-ithnayn | lundi
🔥 | الثُّلَاثَاء | ath-thoulâthâ’ | mardi
💧 | الْأَرْبِعَاء | al-arbi‘â’ | mercredi
🌳 | الْخَمِيس | al-khamîs | jeudi
🕌 | الْجُمُعَة | al-djoumou‘a | vendredi
🌍 | السَّبْت | as-sabt | samedi
🗓️ | أُسْبُوع | ousboû‘ | une semaine
📆 | شَهْر | chahr | un mois
🎆 | سَنَة | sana | une année
👇 | الْيَوْم | al-yawm | aujourd'hui
👉 | غَدًا | ghadan | demain
👈 | أَمْس | ams | hier
🕐 | سَاعَة | sâ‘a | une heure, une montre
⏱️ | دَقِيقَة | daqîqa | une minute
🌅 | صَبَاح | ṣabâḥ | le matin
🕛 | ظُهْر | ẓouhr | midi
🌇 | مَسَاء | masâ’ | le soir
🌃 | لَيْل | layl | la nuit
⏰ | وَقْت | waqt | le temps, le moment
🔜 | الْآن | al-âna | maintenant
` },
      { id: 'saisons', titre: 'Les saisons et la météo', ar: 'الْفُصُول وَالطَّقْس', emoji: '🌦️', mots: `
🍃 | فَصْل | faṣl | une saison
🌸 | الرَّبِيع | ar-rabî‘ | le printemps
🏖️ | الصَّيْف | aṣ-ṣayf | l'été
🍂 | الْخَرِيف | al-kharîf | l'automne
⛄ | الشِّتَاء | ach-chitâ’ | l'hiver
🌤️ | طَقْس | ṭaqs | la météo
☀️ | شَمْس | chams | le soleil
🌧️ | مَطَر | maṭar | la pluie
❄️ | ثَلْج | thaldj | la neige
💨 | رِيح | rîḥ | le vent
☁️ | سَحَاب | saḥâb | les nuages
⚡ | بَرْق | barq | l'éclair
🌩️ | رَعْد | ra‘d | le tonnerre
🌫️ | ضَبَاب | ḍabâb | le brouillard
🌈 | قَوْس قُزَح | qaws qouzaḥ | l'arc-en-ciel
🌪️ | عَاصِفَة | ‘âṣifa | une tempête
🥵 | حَارّ | ḥârr | chaud
🥶 | بَارِد | bârid | froid
🌡️ | حَرَارَة | ḥarâra | la température
🌞 | مُشْمِس | mouchmis | ensoleillé
☔ | مُمْطِر | moumṭir | pluvieux
` },
    ],
  },
  {
    id: 'gens', titre: 'La famille et les gens', emoji: '👨‍👩‍👧', color: '#FF4F8B',
    themes: [
      { id: 'famille', titre: 'La famille', ar: 'الْعَائِلَة', emoji: '👨‍👩‍👧', mots: `
👨‍👩‍👧 | عَائِلَة | ‘â’ila | une famille
👨 | أَب | ab | un père
👩 | أُمّ | oumm | une mère
👦 | اِبْن | ibn | un fils
👧 | بِنْت | bint | une fille
🧑 | أَخ | akh | un frère
👩‍🦱 | أُخْت | oukht | une sœur
👴 | جَدّ | djadd | un grand-père
👵 | جَدَّة | djadda | une grand-mère
🤵 | زَوْج | zawdj | un mari
👰 | زَوْجَة | zawdja | une épouse
🧒 | طِفْل | ṭifl | un enfant
👶 | رَضِيع | raḍî‘ | un bébé
👦🏽 | وَلَد | walad | un garçon
🧔 | رَجُل | radjoul | un homme
👱‍♀️ | اِمْرَأَة | imra’a | une femme
👨‍🦳 | عَمّ | ‘amm | un oncle (paternel)
👩‍🦳 | عَمَّة | ‘amma | une tante (paternelle)
🧔‍♂️ | خَال | khâl | un oncle (maternel)
👩‍🦰 | خَالَة | khâla | une tante (maternelle)
🤝 | صَدِيق | ṣadîq | un ami
🏘️ | جَار | djâr | un voisin
👥 | نَاس | nâs | les gens
👴🏽 | شَيْخ | chaykh | un vieil homme
🧑‍🦱 | شَابّ | châbb | un jeune homme
` },
      { id: 'corps', titre: 'Le corps', ar: 'الْجِسْم', emoji: '🧍', mots: `
🧍 | جِسْم | djism | le corps
🙆 | رَأْس | ra’s | la tête
🙂 | وَجْه | wadjh | le visage
👁️ | عَيْن | ‘ayn | un œil
👂 | أُذُن | oudhoun | une oreille
👃 | أَنْف | anf | le nez
👄 | فَم | fam | la bouche
🦷 | سِنّ | sinn | une dent
👅 | لِسَان | lisân | la langue
💇 | شَعْر | cha‘r | les cheveux
🧔 | لِحْيَة | liḥya | la barbe
🤨 | حَاجِب | ḥâdjib | un sourcil
🦒 | رَقَبَة | raqaba | le cou
🤷 | كَتِف | katif | une épaule
💪 | ذِرَاع | dhirâ‘ | un bras
✋ | يَد | yad | une main
☝️ | إِصْبَع | iṣba‘ | un doigt
💅 | ظُفْر | ẓoufr | un ongle
🫁 | صَدْر | ṣadr | la poitrine
🔙 | ظَهْر | ẓahr | le dos
🤰 | بَطْن | baṭn | le ventre
🦵 | رِجْل | ridjl | une jambe
🦿 | رُكْبَة | roukba | un genou
🦶 | قَدَم | qadam | un pied
❤️ | قَلْب | qalb | le cœur
🧠 | دِمَاغ | dimâgh | le cerveau
🦴 | عَظْم | ‘aẓm | un os
🩸 | دَم | dam | le sang
` },
      { id: 'sante', titre: 'La santé', ar: 'الصِّحَّة', emoji: '🩺', mots: `
🩺 | صِحَّة | ṣiḥḥa | la santé
🤒 | مَرِيض | marîḍ | malade
💪 | سَلِيم | salîm | en bonne santé
🤕 | أَلَم | alam | une douleur
🏥 | مُسْتَشْفَى | moustachfâ | un hôpital
👨‍⚕️ | طَبِيب | ṭabîb | un médecin
👩‍⚕️ | مُمَرِّضَة | moumarriḍa | une infirmière
💊 | دَوَاء | dawâ’ | un médicament
🏪 | صَيْدَلِيَّة | ṣaydaliyya | une pharmacie
🤧 | زُكَام | zoukâm | un rhume
🌡️ | حُمَّى | ḥoummâ | la fièvre
🤯 | صُدَاع | ṣoudâ‘ | un mal de tête
😷 | سُعَال | sou‘âl | la toux
🩹 | جُرْح | djourḥ | une blessure
💉 | إِبْرَة | ibra | une piqûre
🚑 | إِسْعَاف | is‘âf | une ambulance
🛌 | رَاحَة | râḥa | le repos
😴 | نَوْم | nawm | le sommeil
🏃 | رِيَاضَة | riyâḍa | le sport
🫃 | مَعِدَة | ma‘ida | l'estomac
` },
      { id: 'emotions', titre: 'Les émotions', ar: 'الْمَشَاعِر', emoji: '😊', mots: `
😊 | سَعِيد | sa‘îd | heureux
😢 | حَزِين | ḥazîn | triste
😠 | غَاضِب | ghâḍib | en colère
😨 | خَائِف | khâ’if | qui a peur
🥱 | تَعْبَان | ta‘bân | fatigué
😌 | هَادِئ | hâdi’ | calme
😟 | قَلِق | qaliq | inquiet
😲 | مُنْدَهِش | moundahich | étonné
😳 | خَجُول | khadjoûl | timide
😋 | جَائِع | djâ’i‘ | qui a faim
🥤 | عَطْشَان | ‘aṭchân | qui a soif
😎 | فَخُور | fakhoûr | fier
😑 | مَلَل | malal | l'ennui
🥳 | فَرَح | faraḥ | la joie
❤️ | حُبّ | ḥoubb | l'amour
😰 | خَوْف | khawf | la peur
😂 | ضَحِك | ḍaḥik | le rire
😭 | بُكَاء | boukâ’ | les pleurs
🙏 | شُكْر | choukr | la reconnaissance
🤗 | رَاضٍ | râḍin | satisfait
😇 | صَبْر | ṣabr | la patience
` },
      { id: 'metiers', titre: 'Les métiers', ar: 'الْمِهَن', emoji: '👷', mots: `
💼 | عَمَل | ‘amal | le travail
🧑‍🏫 | مُعَلِّم | mou‘allim | un enseignant
👮 | شُرْطِيّ | chourṭî | un policier
👨‍🍳 | طَبَّاخ | ṭabbâkh | un cuisinier
👨‍🌾 | فَلَّاح | fallâḥ | un paysan
👷 | مُهَنْدِس | mouhandis | un ingénieur
🧑‍🔧 | مِيكَانِيكِيّ | mîkânîkî | un mécanicien
🧑‍✈️ | طَيَّار | ṭayyâr | un pilote
🚕 | سَائِق | sâ’iq | un chauffeur
🧑‍💼 | مُوَظَّف | mouwaẓẓaf | un employé
🧑‍🏭 | عَامِل | ‘âmil | un ouvrier
🛍️ | تَاجِر | tâdjir | un commerçant
🥖 | خَبَّاز | khabbâz | un boulanger
💈 | حَلَّاق | ḥallâq | un coiffeur
🪚 | نَجَّار | nadjdjâr | un menuisier
🎨 | رَسَّام | rassâm | un peintre
✍️ | كَاتِب | kâtib | un écrivain
📰 | صَحَفِيّ | ṣaḥafî | un journaliste
🧑‍🚒 | إِطْفَائِيّ | iṭfâ’î | un pompier
🎣 | صَيَّاد | ṣayyâd | un pêcheur
🪖 | جُنْدِيّ | djoundî | un soldat
🧵 | خَيَّاط | khayyâṭ | un tailleur
🕌 | إِمَام | imâm | un imam
🛒 | بَائِع | bâ’i‘ | un vendeur
🧑‍⚕️ | طَبِيبُ أَسْنَان | ṭabîbou asnân | un dentiste
` },
    ],
  },
  {
    id: 'maison', titre: 'À la maison', emoji: '🏠', color: '#12B39A',
    themes: [
      { id: 'pieces', titre: 'Les pièces', ar: 'غُرَف الْبَيْت', emoji: '🏠', mots: `
🏠 | بَيْت | bayt | une maison
🏢 | شَقَّة | chaqqa | un appartement
🚪 | بَاب | bâb | une porte
🪟 | نَافِذَة | nâfidha | une fenêtre
🛏️ | غُرْفَة | ghourfa | une chambre, une pièce
🛋️ | صَالَة | ṣâla | le salon
🍳 | مَطْبَخ | maṭbakh | la cuisine
🛁 | حَمَّام | ḥammâm | la salle de bain
🪜 | دَرَج | daradj | l'escalier
🧱 | جِدَار | djidâr | un mur
🏚️ | سَقْف | saqf | le toit, le plafond
🟫 | أَرْضِيَّة | arḍiyya | le sol
🌳 | حَدِيقَة | ḥadîqa | un jardin
🚗 | مِرْآب | mir’âb | un garage
🛗 | مِصْعَد | miṣ‘ad | un ascenseur
🏙️ | سَطْح | saṭḥ | la terrasse (sur le toit)
🔑 | مِفْتَاح | miftâḥ | une clé
🔔 | جَرَس | djaras | une sonnette
` },
      { id: 'cuisine', titre: 'La cuisine', ar: 'الْمَطْبَخ', emoji: '🍳', mots: `
🍽️ | صَحْن | ṣaḥn | une assiette
🥄 | مِلْعَقَة | mil‘aqa | une cuillère
🍴 | شَوْكَة | chawka | une fourchette
🔪 | سِكِّين | sikkîn | un couteau
🥛 | كُوب | koûb | un verre
☕ | فِنْجَان | findjân | une tasse
🫖 | إِبْرِيق | ibrîq | une théière
🍳 | مِقْلَاة | miqlât | une poêle
🍲 | قِدْر | qidr | une marmite
🧊 | ثَلَّاجَة | thallâdja | un réfrigérateur
🔥 | فُرْن | fourn | un four
🍾 | زُجَاجَة | zoudjâdja | une bouteille
🪑 | مَائِدَة | mâ’ida | une table (de repas)
🧽 | إِسْفَنْجَة | isfandja | une éponge
🚰 | حَنَفِيَّة | ḥanafiyya | un robinet
🫙 | عُلْبَة | ‘oulba | une boîte
🥣 | وِعَاء | wi‘â’ | un bol
` },
      { id: 'objets', titre: 'Les objets', ar: 'الْأَشْيَاء', emoji: '🛋️', mots: `
🪑 | كُرْسِيّ | koursî | une chaise
🛏️ | سَرِير | sarîr | un lit
🛋️ | أَرِيكَة | arîka | un canapé
🗄️ | خِزَانَة | khizâna | une armoire
🪞 | مِرْآة | mir’ât | un miroir
💡 | مِصْبَاح | miṣbâḥ | une lampe
📺 | تِلْفَاز | tilfâz | une télévision
📱 | هَاتِف | hâtif | un téléphone
💻 | حَاسُوب | ḥâsoûb | un ordinateur
⏰ | مُنَبِّه | mounabbih | un réveil
🧸 | لُعْبَة | lou‘ba | un jouet
🧺 | سَلَّة | salla | un panier
🧼 | صَابُون | ṣâboûn | du savon
🪥 | فُرْشَاة | fourchât | une brosse
🧻 | مِنْشَفَة | minchafa | une serviette
🕯️ | شَمْعَة | cham‘a | une bougie
🖼️ | صُورَة | ṣoûra | une image, une photo
🧹 | مِكْنَسَة | miknasa | un balai
💤 | وِسَادَة | wisâda | un oreiller
🧶 | بِسَاط | bisâṭ | un tapis
🕰️ | سَاعَةُ حَائِط | sâ‘atou ḥâ’iṭ | une horloge
` },
      { id: 'vetements', titre: 'Les vêtements', ar: 'الْمَلَابِس', emoji: '👕', mots: `
👚 | مَلَابِس | malâbis | les vêtements
👕 | قَمِيص | qamîṣ | une chemise
👖 | سِرْوَال | sirwâl | un pantalon
👗 | فُسْتَان | foustân | une robe
🧥 | مِعْطَف | mi‘ṭaf | un manteau
👟 | حِذَاء | ḥidhâ’ | une chaussure
🧦 | جَوْرَب | djawrab | une chaussette
🧢 | قُبَّعَة | qoubba‘a | un chapeau
🧣 | وِشَاح | wichâḥ | une écharpe
🧤 | قُفَّاز | qouffâz | un gant
👓 | نَظَّارَة | naẓẓâra | des lunettes
💍 | خَاتَم | khâtam | une bague
🥻 | ثَوْب | thawb | une tunique
🧕 | حِجَاب | ḥidjâb | un voile
👔 | رَبْطَةُ عُنُق | rabṭatou ‘ounouq | une cravate
🩴 | نَعْل | na‘l | une sandale
🩳 | تَنُّورَة | tannoûra | une jupe
🔘 | زِرّ | zirr | un bouton
⌚ | سَاعَةُ يَد | sâ‘atou yad | une montre
👜 | جَيْب | djayb | une poche
🐑 | صُوف | ṣoûf | la laine
` },
    ],
  },
  {
    id: 'manger', titre: 'Manger et boire', emoji: '🍽️', color: '#F5A300',
    themes: [
      { id: 'fruits', titre: 'Les fruits', ar: 'الْفَوَاكِه', emoji: '🍎', mots: `
🧺 | فَاكِهَة | fâkiha | un fruit
🍎 | تُفَّاحَة | touffâḥa | une pomme
🍌 | مَوْزَة | mawza | une banane
🍊 | بُرْتُقَالَة | bourtouqâla | une orange
🍇 | عِنَب | ‘inab | du raisin
🍉 | بِطِّيخ | biṭṭîkh | une pastèque
🍓 | فَرَاوِلَة | farâwila | une fraise
🍋 | لَيْمُون | laymoûn | un citron
🍐 | إِجَّاص | idjdjâṣ | une poire
🍑 | خَوْخ | khawkh | une pêche
🍒 | كَرَز | karaz | des cerises
🥭 | مَانْجُو | mândjoû | une mangue
🍍 | أَنَانَاس | anânâs | un ananas
🌴 | تَمْر | tamr | des dattes
🍈 | شَمَّام | chammâm | un melon
🟣 | تِين | tîn | des figues
🔴 | رُمَّان | roummân | une grenade
🫒 | زَيْتُون | zaytoûn | des olives
🥥 | جَوْزُ الْهِنْد | djawzou l-hind | une noix de coco
🟠 | مِشْمِش | michmich | un abricot
` },
      { id: 'legumes', titre: 'Les légumes', ar: 'الْخُضَار', emoji: '🥕', mots: `
🥗 | خُضَار | khouḍâr | les légumes
🥕 | جَزَر | djazar | des carottes
🍅 | طَمَاطِم | ṭamâṭim | des tomates
🥔 | بَطَاطِس | baṭâṭis | des pommes de terre
🧅 | بَصَل | baṣal | un oignon
🧄 | ثُوم | thoûm | de l'ail
🥒 | خِيَار | khiyâr | un concombre
🫑 | فُلْفُل | foulfoul | un poivron
🥬 | خَسّ | khass | de la laitue
🍆 | بَاذِنْجَان | bâdhindjân | une aubergine
🌽 | ذُرَة | dhoura | du maïs
🫛 | بَازِلَّاء | bâzillâ’ | des petits pois
🫘 | فُول | foûl | des fèves
🧆 | حِمَّص | ḥimmiṣ | des pois chiches
🎃 | قَرْع | qar‘ | une courge
🥦 | مَلْفُوف | malfoûf | un chou
🌿 | نَعْنَاع | na‘nâ‘ | de la menthe
🍄 | فُطْر | fouṭr | un champignon
🥙 | سَلَطَة | salaṭa | une salade
` },
      { id: 'plats', titre: 'Les repas', ar: 'الطَّعَام', emoji: '🍲', mots: `
🍽️ | طَعَام | ṭa‘âm | la nourriture
🥐 | فَطُور | faṭoûr | le petit-déjeuner
🍛 | غَدَاء | ghadâ’ | le déjeuner
🌙 | عَشَاء | ‘achâ’ | le dîner
🍞 | خُبْز | khoubz | du pain
🍚 | أَرُزّ | arouzz | du riz
🥩 | لَحْم | laḥm | de la viande
🍗 | دَجَاج | dadjâdj | du poulet
🐟 | سَمَك | samak | du poisson
🥚 | بَيْض | bayḍ | des œufs
🧀 | جُبْن | djoubn | du fromage
🧈 | زُبْدَة | zoubda | du beurre
🍯 | عَسَل | ‘asal | du miel
🧂 | مِلْح | milḥ | du sel
🍬 | سُكَّر | soukkar | du sucre
🫒 | زَيْت | zayt | de l'huile
🍲 | حَسَاء | ḥasâ’ | une soupe
🍝 | مَعْكَرُونَة | ma‘karoûna | des pâtes
🥘 | كُسْكُس | kouskous | du couscous
🍰 | كَعْكَة | ka‘ka | un gâteau
🍫 | شُوكُولَاتَة | choûkoûlâta | du chocolat
🍨 | بُوظَة | boûẓa | une glace
🍪 | بَسْكَوِيت | baskawît | un biscuit
😋 | جُوع | djoû‘ | la faim
` },
      { id: 'boissons', titre: 'Les boissons', ar: 'الْمَشْرُوبَات', emoji: '🥤', mots: `
🥤 | مَشْرُوب | machroûb | une boisson
💧 | مَاء | mâ’ | de l'eau
🥛 | حَلِيب | ḥalîb | du lait
🍵 | شَاي | chây | du thé
☕ | قَهْوَة | qahwa | du café
🧃 | عَصِير | ‘aṣîr | du jus
🥣 | لَبَن | laban | du lait fermenté
🍷 | كَأْس | ka’s | une coupe
🧊 | مُكَعَّبُ ثَلْج | mouka‘‘abou thaldj | un glaçon
🫗 | عَطَش | ‘aṭach | la soif
🍋 | عَصِيرُ لَيْمُون | ‘aṣîrou laymoûn | une citronnade
🍊 | عَصِيرُ بُرْتُقَال | ‘aṣîrou bourtouqâl | un jus d'orange
` },
    ],
  },
  {
    id: 'nature', titre: 'La nature et les animaux', emoji: '🌿', color: '#7CC23D',
    themes: [
      { id: 'animaux-maison', titre: 'Les animaux de la ferme', ar: 'حَيَوَانَات الْمَزْرَعَة', emoji: '🐄', mots: `
🐾 | حَيَوَان | ḥayawân | un animal
🐱 | قِطّ | qiṭṭ | un chat
🐶 | كَلْب | kalb | un chien
🐴 | حِصَان | ḥiṣân | un cheval
🐄 | بَقَرَة | baqara | une vache
🐑 | خَرُوف | kharoûf | un mouton
🐐 | مَاعِز | mâ‘iz | une chèvre
🐔 | دَجَاجَة | dadjâdja | une poule
🐓 | دِيك | dîk | un coq
🦆 | بَطَّة | baṭṭa | un canard
🐇 | أَرْنَب | arnab | un lapin
🐫 | جَمَل | djamal | un chameau
🫏 | حِمَار | ḥimâr | un âne
🐭 | فَأْر | fa’r | une souris
🐟 | سَمَكَة | samaka | un poisson
🕊️ | حَمَامَة | ḥamâma | une colombe
🐦 | عُصْفُور | ‘ouṣfoûr | un petit oiseau
🕊️ | طَائِر | ṭâ’ir | un oiseau
🚜 | مَزْرَعَة | mazra‘a | une ferme
` },
      { id: 'animaux-sauvages', titre: 'Les animaux sauvages', ar: 'الْحَيَوَانَات الْبَرِّيَّة', emoji: '🦁', mots: `
🦁 | أَسَد | asad | un lion
🐯 | نَمِر | namir | un tigre
🐘 | فِيل | fîl | un éléphant
🐻 | دُبّ | doubb | un ours
🐺 | ذِئْب | dhi’b | un loup
🦊 | ثَعْلَب | tha‘lab | un renard
🐒 | قِرْد | qird | un singe
🦒 | زَرَافَة | zarâfa | une girafe
🦓 | حِمَارٌ وَحْشِيّ | ḥimâroun waḥchî | un zèbre
🐍 | ثُعْبَان | thou‘bân | un serpent
🐢 | سُلَحْفَاة | soulaḥfât | une tortue
🐊 | تِمْسَاح | timsâḥ | un crocodile
🦅 | نَسْر | nasr | un aigle
🦉 | بُومَة | boûma | un hibou
🐬 | دُلْفِين | doulfîn | un dauphin
🐋 | حُوت | ḥoût | une baleine
🦈 | قِرْش | qirch | un requin
🦌 | غَزَال | ghazâl | une gazelle
🐸 | ضِفْدَع | ḍifda‘ | une grenouille
🦜 | بَبَّغَاء | babbaghâ’ | un perroquet
🐦‍⬛ | غُرَاب | ghourâb | un corbeau
🦚 | طَاوُوس | ṭâwoûs | un paon
🦂 | عَقْرَب | ‘aqrab | un scorpion
` },
      { id: 'petites-betes', titre: 'Les petites bêtes', ar: 'الْحَشَرَات', emoji: '🐝', mots: `
🐞 | حَشَرَة | ḥachara | un insecte
🐝 | نَحْلَة | naḥla | une abeille
🐜 | نَمْلَة | namla | une fourmi
🦋 | فَرَاشَة | farâcha | un papillon
🕷️ | عَنْكَبُوت | ‘ankaboût | une araignée
🐛 | دُودَة | doûda | un ver
🦟 | بَعُوضَة | ba‘oûḍa | un moustique
🪰 | ذُبَابَة | dhoubâba | une mouche
🐌 | حَلَزُون | ḥalazoûn | un escargot
🦗 | جَرَادَة | djarâda | une sauterelle
🪲 | خُنْفُسَاء | khounfousâ’ | un scarabée
` },
      { id: 'paysages', titre: 'La nature', ar: 'الطَّبِيعَة', emoji: '🌳', mots: `
🌳 | شَجَرَة | chadjara | un arbre
🌸 | زَهْرَة | zahra | une fleur
🌹 | وَرْدَة | warda | une rose
🌿 | عُشْب | ‘ouchb | l'herbe
🍃 | وَرَقَة | waraqa | une feuille
🌱 | نَبَات | nabât | une plante
🌾 | قَمْح | qamḥ | le blé
⛰️ | جَبَل | djabal | une montagne
🌄 | تَلّ | tall | une colline
🌊 | بَحْر | baḥr | la mer
🏞️ | نَهْر | nahr | un fleuve
💧 | بُحَيْرَة | bouḥayra | un lac
🏝️ | جَزِيرَة | djazîra | une île
🏜️ | صَحْرَاء | ṣaḥrâ’ | le désert
🌲 | غَابَة | ghâba | une forêt
🏖️ | شَاطِئ | châṭi’ | une plage
⏳ | رَمْل | raml | le sable
🪨 | حَجَر | ḥadjar | une pierre
🌍 | أَرْض | arḍ | la Terre
🌌 | سَمَاء | samâ’ | le ciel
🌙 | قَمَر | qamar | la lune
⭐ | نَجْمَة | nadjma | une étoile
🔥 | نَار | nâr | le feu
🍃 | هَوَاء | hawâ’ | l'air
🌋 | بُرْكَان | bourkân | un volcan
` },
    ],
  },
  {
    id: 'ville', titre: 'La ville, l\'école, les voyages', emoji: '🏙️', color: '#1FA9E0',
    themes: [
      { id: 'ville', titre: 'La ville', ar: 'الْمَدِينَة', emoji: '🏙️', mots: `
🏙️ | مَدِينَة | madîna | une ville
🏘️ | قَرْيَة | qarya | un village
🛣️ | شَارِع | châri‘ | une rue
🛤️ | طَرِيق | ṭarîq | un chemin, une route
🕌 | مَسْجِد | masdjid | une mosquée
🏪 | دُكَّان | doukkân | une boutique
🧺 | سُوق | soûq | un marché
🏬 | مَتْجَر | matdjar | un magasin
🏦 | بَنْك | bank | une banque
📮 | بَرِيد | barîd | la poste
🏨 | فُنْدُق | foundouq | un hôtel
🍽️ | مَطْعَم | maṭ‘am | un restaurant
☕ | مَقْهَى | maqhâ | un café (lieu)
🌳 | مُنْتَزَه | mountazah | un parc
🏛️ | مَتْحَف | matḥaf | un musée
📚 | مَكْتَبَة | maktaba | une bibliothèque
🚦 | إِشَارَة | ichâra | un feu, un signal
🌉 | جِسْر | djisr | un pont
🏢 | بِنَايَة | binâya | un immeuble
🏟️ | مَلْعَب | mal‘ab | un stade
🅿️ | مَوْقِف | mawqif | un parking, un arrêt
💶 | نُقُود | nouqoûd | l'argent (monnaie)
🏷️ | ثَمَن | thaman | le prix
` },
      { id: 'ecole', titre: 'L\'école', ar: 'الْمَدْرَسَة', emoji: '🏫', mots: `
🏫 | مَدْرَسَة | madrasa | une école
🎓 | جَامِعَة | djâmi‘a | une université
🧑‍🎓 | طَالِب | ṭâlib | un étudiant
🧒 | تِلْمِيذ | tilmîdh | un écolier
🧑‍🏫 | أُسْتَاذ | oustâdh | un professeur
🚪 | صَفّ | ṣaff | une classe
📖 | كِتَاب | kitâb | un livre
📓 | دَفْتَر | daftar | un cahier
✏️ | قَلَم | qalam | un stylo
🩹 | مِمْحَاة | mimḥât | une gomme
📏 | مِسْطَرَة | misṭara | une règle
✂️ | مِقَصّ | miqaṣṣ | des ciseaux
🎒 | مِحْفَظَة | miḥfaẓa | un cartable
🪑 | مَقْعَد | maq‘ad | un banc, un siège
⬛ | سَبُّورَة | sabboûra | un tableau
📝 | دَرْس | dars | une leçon
❓ | سُؤَال | sou’âl | une question
💬 | جَوَاب | djawâb | une réponse
🧪 | اِمْتِحَان | imtiḥân | un examen
🔤 | حَرْف | ḥarf | une lettre
🗨️ | كَلِمَة | kalima | un mot
📄 | صَفْحَة | ṣafḥa | une page
🗣️ | لُغَة | lougha | une langue
🧮 | حِسَاب | ḥisâb | le calcul
📖 | قِرَاءَة | qirâ’a | la lecture
✍️ | كِتَابَة | kitâba | l'écriture
` },
      { id: 'voyages', titre: 'Les voyages', ar: 'السَّفَر', emoji: '✈️', mots: `
🌍 | سَفَر | safar | le voyage
✈️ | طَائِرَة | ṭâ’ira | un avion
🚗 | سَيَّارَة | sayyâra | une voiture
🚌 | حَافِلَة | ḥâfila | un bus
🚆 | قِطَار | qiṭâr | un train
🚢 | سَفِينَة | safîna | un bateau
🚲 | دَرَّاجَة | darrâdja | un vélo
🏍️ | دَرَّاجَةٌ نَارِيَّة | darrâdjatoun nâriyya | une moto
🚕 | سَيَّارَةُ أُجْرَة | sayyâratou oudjra | un taxi
🛫 | مَطَار | maṭâr | un aéroport
🚉 | مَحَطَّة | maḥaṭṭa | une gare
⚓ | مِينَاء | mînâ’ | un port
🧳 | حَقِيبَة | ḥaqîba | une valise, un sac
🎫 | تَذْكِرَة | tadhkira | un billet
🛂 | جَوَازُ سَفَر | djawâzou safar | un passeport
🗺️ | خَرِيطَة | kharîṭa | une carte
🧭 | بَلَد | balad | un pays
🚶 | مُسَافِر | mousâfir | un voyageur
🥾 | مَشْي | machy | la marche
🛫 | رِحْلَة | riḥla | un trajet, un vol
⬅️ | يَسَار | yasâr | à gauche
➡️ | يَمِين | yamîn | à droite
⬆️ | أَمَام | amâm | devant
⬇️ | خَلْف | khalf | derrière
📍 | قَرِيب | qarîb | proche
🔭 | بَعِيد | ba‘îd | loin
` },
      { id: 'mosquee', titre: 'La mosquée', ar: 'الْمَسْجِد', emoji: '🕌', mots: `
🕌 | مَسْجِد | masdjid | une mosquée
📖 | مُصْحَف | mouṣḥaf | un Coran (le livre)
🧎 | صَلَاة | ṣalât | la prière
🚿 | وُضُوء | wouḍoû’ | les ablutions
📢 | أَذَان | adhân | l'appel à la prière
🕌 | مِئْذَنَة | mi’dhana | un minaret
🟫 | سَجَّادَة | sadjdjâda | un tapis de prière
📿 | سُبْحَة | soubḥa | un chapelet
🧭 | قِبْلَة | qibla | la direction de la prière
🪜 | مِنْبَر | minbar | la chaire (minbar)
🚪 | مِحْرَاب | miḥrâb | la niche (miḥrâb)
🌙 | هِلَال | hilâl | un croissant de lune
🕋 | الْكَعْبَة | al-ka‘ba | la Kaaba
🤲 | دُعَاء | dou‘â’ | une invocation
🍽️ | صِيَام | ṣiyâm | le jeûne
🪙 | زَكَاة | zakât | l'aumône (zakât)
🕋 | حَجّ | ḥadjdj | le pèlerinage
` },
    ],
  },
  {
    id: 'verbes', titre: 'Les verbes et les expressions', emoji: '💬', color: '#B657F2',
    themes: [
      { id: 'verbes', titre: 'Les verbes', ar: 'الْأَفْعَال', emoji: '🏃', mots: `
🍽️ | أَكَلَ | akala | manger
🥤 | شَرِبَ | chariba | boire
😴 | نَامَ | nâma | dormir
🚶 | ذَهَبَ | dhahaba | aller
🏃 | جَاءَ | djâ’a | venir
📖 | قَرَأَ | qara’a | lire
✍️ | كَتَبَ | kataba | écrire
👀 | رَأَى | ra’â | voir
👂 | سَمِعَ | sami‘a | entendre
🗣️ | قَالَ | qâla | dire
🎤 | تَكَلَّمَ | takallama | parler
🧑‍🎓 | دَرَسَ | darasa | étudier
🧑‍🏫 | عَلَّمَ | ‘allama | enseigner
💼 | عَمِلَ | ‘amila | travailler
🪑 | جَلَسَ | djalasa | s'asseoir
🧍 | قَامَ | qâma | se lever
🚪 | فَتَحَ | fataḥa | ouvrir
🔒 | أَغْلَقَ | aghlaqa | fermer
🏃‍♂️ | رَكَضَ | rakaḍa | courir
⚽ | لَعِبَ | la‘iba | jouer
💡 | فَهِمَ | fahima | comprendre
🙋 | سَأَلَ | sa’ala | demander
🧼 | غَسَلَ | ghasala | laver
🛒 | اِشْتَرَى | ichtarâ | acheter
💰 | بَاعَ | bâ‘a | vendre
🎁 | أَعْطَى | a‘ṭâ | donner
✋ | أَخَذَ | akhadha | prendre
⬅️ | دَخَلَ | dakhala | entrer
➡️ | خَرَجَ | kharadja | sortir
🍳 | طَبَخَ | ṭabakha | cuisiner
🤔 | عَرَفَ | ‘arafa | savoir, connaître
❤️ | أَحَبَّ | aḥabba | aimer
😂 | ضَحِكَ | ḍaḥika | rire
😭 | بَكَى | bakâ | pleurer
🤲 | صَلَّى | ṣallâ | prier
🧳 | سَافَرَ | sâfara | voyager
🔎 | وَجَدَ | wadjada | trouver
🔁 | رَجَعَ | radja‘a | revenir
⏳ | اِنْتَظَرَ | intaẓara | attendre
🤝 | سَاعَدَ | sâ‘ada | aider
` },
      { id: 'expressions', titre: 'Les expressions', ar: 'الْعِبَارَات', emoji: '👋', mots: `
👋 | السَّلَامُ عَلَيْكُمْ | as-salâmou ‘alaykoum | la paix sur vous (bonjour)
🤝 | وَعَلَيْكُمُ السَّلَامُ | wa ‘alaykoumou s-salâm | et sur vous la paix
🙏 | شُكْرًا | choukran | merci
😊 | عَفْوًا | ‘afwan | de rien, pardon
🌞 | صَبَاحُ الْخَيْرِ | ṣabâḥou l-khayr | bonjour (le matin)
🌅 | صَبَاحُ النُّورِ | ṣabâḥou n-noûr | bonjour (réponse)
🌙 | مَسَاءُ الْخَيْرِ | masâ’ou l-khayr | bonsoir
🙌 | مَرْحَبًا | marḥaban | salut, bienvenue
🏡 | أَهْلًا وَسَهْلًا | ahlan wa sahlan | sois le bienvenu
✅ | نَعَمْ | na‘am | oui
❌ | لَا | lâ | non
🙏 | مِنْ فَضْلِكَ | min faḍlika | s'il te plaît
😔 | آسِف | âsif | désolé
👋 | مَعَ السَّلَامَةِ | ma‘a s-salâma | au revoir
❓ | كَيْفَ حَالُكَ؟ | kayfa ḥâlouka ? | comment vas-tu ?
👍 | بِخَيْرٍ | bikhayr | bien
🤲 | الْحَمْدُ لِلَّهِ | al-ḥamdou lillâh | louange à Dieu
🤞 | إِنْ شَاءَ اللَّهُ | in châ’a llâh | si Dieu le veut
✨ | مَا شَاءَ اللَّهُ | mâ châ’a llâh | c'est ce que Dieu a voulu
📿 | بِسْمِ اللَّهِ | bismi llâh | au nom de Dieu
🎁 | جَزَاكَ اللَّهُ خَيْرًا | djazâka llâhou khayran | que Dieu te récompense
🏷️ | مَا اسْمُكَ؟ | ma smouka ? | comment t'appelles-tu ?
🙋 | اِسْمِي | ismî | je m'appelle
🤷 | لَا أَعْرِفُ | lâ a‘rifou | je ne sais pas
📍 | أَيْنَ؟ | ayna ? | où ?
🕐 | مَتَى؟ | matâ ? | quand ?
🤔 | لِمَاذَا؟ | limâdhâ ? | pourquoi ?
❔ | مَاذَا؟ | mâdhâ ? | quoi ?
🧑 | مَنْ؟ | man ? | qui ?
🔢 | كَمْ؟ | kam ? | combien ?
` },
      { id: 'contraires', titre: 'Les contraires', ar: 'الْأَضْدَاد', emoji: '↔️', mots: `
🐘 | كَبِير | kabîr | grand
🐭 | صَغِير | ṣaghîr | petit
🦒 | طَوِيل | ṭawîl | long, grand de taille
🐿️ | قَصِير | qaṣîr | court, petit de taille
🆕 | جَدِيد | djadîd | nouveau
🏚️ | قَدِيم | qadîm | ancien
👍 | جَيِّد | djayyid | bon
👎 | سَيِّئ | sayyi’ | mauvais
😍 | جَمِيل | djamîl | beau
⚡ | سَرِيع | sarî‘ | rapide
🐢 | بَطِيء | baṭî’ | lent
🪶 | خَفِيف | khafîf | léger
🏋️ | ثَقِيل | thaqîl | lourd
🍯 | حُلْو | ḥoulw | sucré
🍋 | حَامِض | ḥâmiḍ | acide
💪 | قَوِيّ | qawî | fort
🥀 | ضَعِيف | ḍa‘îf | faible
✨ | نَظِيف | naẓîf | propre
🦠 | وَسِخ | wasikh | sale
🧩 | سَهْل | sahl | facile
🧗 | صَعْب | ṣa‘b | difficile
🔓 | مَفْتُوح | maftoûḥ | ouvert
🔒 | مُغْلَق | moughlaq | fermé
➕ | كَثِير | kathîr | beaucoup
➖ | قَلِيل | qalîl | peu
🤑 | غَنِيّ | ghanî | riche
🪙 | فَقِير | faqîr | pauvre
🌞 | نَهَار | nahâr | le jour (la journée)
🌚 | ظَلَام | ẓalâm | l'obscurité
` },
    ],
  },
];

/* Lecture des lignes ci-dessus : ne pas modifier. */
VOCAB_GROUPS.forEach(g => g.themes.forEach(t => {
  t.group = g;
  t.words = t.mots.trim().split('\n').map(l => l.split('|').map(s => s.trim())).filter(p => p.length >= 4 && p[1])
    .map(([img, ar, tr, fr]) => ({ img, ar, tr, fr }));
}));
const VOCAB_THEMES = VOCAB_GROUPS.flatMap(g => g.themes);
