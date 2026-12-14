/* Iqra · Vocabulaire : les mots, rangés par grandes parties et par thèmes.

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
      { id: 'formes', titre: 'Les formes et les tailles', ar: 'الْأَشْكَال وَالْأَحْجَام', emoji: '🔺', mots: `
🔷 | شَكْل | chakl | une forme
⚪ | دَائِرَة | dâ’ira | un cercle
🟥 | مُرَبَّع | mourabba‘ | un carré
🔺 | مُثَلَّث | mouthallath | un triangle
▬ | مُسْتَطِيل | moustaṭîl | un rectangle
🔶 | مُعَيَّن | mou‘ayyan | un losange
🥚 | بَيْضَوِيّ | bayḍawî | ovale
🧊 | مُكَعَّب | mouka‘‘ab | un cube
🍦 | مَخْرُوط | makhroûṭ | un cône
🥫 | أُسْطُوَانَة | ousṭouwâna | un cylindre
✏️ | خَطّ | khaṭṭ | une ligne, un trait
➖ | مُسْتَقِيم | moustaqîm | droit (en ligne droite)
🟢 | مُسْتَدِير | moustadîr | rond
📦 | حَجْم | ḥadjm | la taille, le volume
↕️ | طُول | ṭoûl | la longueur
↔️ | عَرْض | ‘arḍ | la largeur
🏔️ | اِرْتِفَاع | irtifâ‘ | la hauteur
🛣️ | عَرِيض | ‘arîḍ | large
🚪 | ضَيِّق | ḍayyiq | étroit
📚 | سَمِيك | samîk | épais
📄 | رَقِيق | raqîq | fin, mince
🌊 | عَمِيق | ‘amîq | profond
🏞️ | وَاسِع | wâsi‘ | vaste, spacieux
🐳 | ضَخْم | ḍakhm | énorme
🍔 | سَمِين | samîn | gros (corpulent)
🧍 | نَحِيف | naḥîf | maigre
📏 | مِتْر | mitr | un mètre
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
      { id: 'routine', titre: 'L\'heure et la routine', ar: 'السَّاعَة وَالْيَوْمِيَّات', emoji: '⏰', mots: `
❓ | كَمِ السَّاعَةُ؟ | kami s-sâ‘a ? | quelle heure est-il ?
🕧 | وَالنِّصْف | wa n-niṣf | et demie
🕒 | وَالرُّبْع | wa r-roub‘ | et quart
🕤 | إِلَّا رُبْعًا | illâ roub‘an | moins le quart
⏲️ | ثَانِيَة | thâniya | une seconde
🌤️ | بَعْدَ الظُّهْر | ba‘da ẓ-ẓouhr | l'après-midi
🌑 | مُنْتَصَفُ اللَّيْل | mountaṣafou l-layl | minuit
⏰ | اِسْتَيْقَظَ | istayqaẓa | se réveiller
🚿 | اِسْتَحَمَّ | istaḥamma | se doucher
🪥 | نَظَّفَ أَسْنَانَهُ | naẓẓafa asnânahou | se brosser les dents
💇 | مَشَّطَ شَعْرَهُ | machchaṭa cha‘rahou | se coiffer
👕 | لَبِسَ | labisa | s'habiller, mettre (un vêtement)
🥐 | تَنَاوَلَ الْفَطُور | tanâwala l-faṭoûr | prendre le petit-déjeuner
🧹 | رَتَّبَ | rattaba | ranger
🛋️ | اِسْتَرَاحَ | istarâḥa | se reposer
🐓 | مُبَكِّرًا | moubakkiran | tôt
🦉 | مُتَأَخِّرًا | mouta’akhkhiran | tard
📌 | مَوْعِد | maw‘id | un rendez-vous
🔁 | كُلَّ يَوْمٍ | koulla yawm | chaque jour
♾️ | دَائِمًا | dâ’iman | toujours
🎲 | أَحْيَانًا | aḥyânan | parfois
🚫 | أَبَدًا | abadan | jamais
⏪ | قَبْلَ | qabla | avant
⏩ | بَعْدَ | ba‘da | après
🗓️ | عَادَة | ‘âda | une habitude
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
      { id: 'courses', titre: 'Les courses et l\'argent', ar: 'التَّسَوُّق وَالْمَال', emoji: '🛒', mots: `
🛍️ | تَسَوُّق | tasawwouq | les courses, le shopping
💰 | مَال | mâl | l'argent, la richesse
🪙 | عُمْلَة | ‘oumla | une monnaie (devise)
💵 | وَرَقَةٌ نَقْدِيَّة | waraqatoun naqdiyya | un billet de banque
💳 | بِطَاقَةٌ بَنْكِيَّة | biṭâqatoun bankiyya | une carte bancaire
🏧 | صَرَّافٌ آلِيّ | ṣarrâfoun âlî | un distributeur de billets
❓ | بِكَمْ هَذَا؟ | bikam hâdhâ ? | combien ça coûte ?
💎 | غَالٍ | ghâlin | cher
👌 | رَخِيص | rakhîṣ | bon marché, pas cher
🔖 | تَخْفِيض | takhfîḍ | une réduction, des soldes
🧑 | زَبُون | zaboûn | un client
🛒 | عَرَبَةُ التَّسَوُّق | ‘arabatou t-tasawwouq | un chariot de courses
👜 | كِيس | kîs | un sac (de courses)
📝 | قَائِمَةُ الْمُشْتَرَيَات | qâ’imatou l-mouchtarayât | la liste de courses
⚖️ | مِيزَان | mîzân | une balance
🥖 | كِيلُو | kîloû | un kilo
🗃️ | صُنْدُوق | ṣoundoûq | la caisse
🧾 | فَاتُورَة | fâtoûra | une facture
🔁 | الْبَاقِي | al-bâqî | la monnaie rendue
💶 | دَفَعَ | dafa‘a | payer
💸 | صَرَفَ | ṣarafa | dépenser
🐷 | اِدَّخَرَ | iddakhara | économiser
📉 | دَيْن | dayn | une dette
🤝 | قَرْض | qarḍ | un prêt
📈 | رِبْح | ribḥ | un bénéfice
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
      { id: 'sports', titre: 'Les sports et les jeux', ar: 'الرِّيَاضَة وَالْأَلْعَاب', emoji: '⚽', mots: `
⚽ | كُرَةُ الْقَدَم | kouratou l-qadam | le football
🏀 | كُرَةُ السَّلَّة | kouratou s-salla | le basket
🏐 | كُرَةُ الطَّائِرَة | kouratou ṭ-ṭâ’ira | le volley
🎾 | كُرَةُ الْمِضْرَب | kouratou l-miḍrab | le tennis
🤾 | كُرَةُ الْيَد | kouratou l-yad | le handball
🏊 | سِبَاحَة | sibâḥa | la natation
🏃 | جَرْي | djary | la course à pied
🚴 | رُكُوبُ الدَّرَّاجَات | roukoûbou d-darrâdjât | le cyclisme
🏇 | فُرُوسِيَّة | fouroûsiyya | l'équitation
🏹 | رِمَايَة | rimâya | le tir (à l'arc)
🤼 | مُصَارَعَة | mouṣâra‘a | la lutte
🏋️ | تَمْرِين | tamrîn | un entraînement, un exercice
⚾ | كُرَة | koura | une balle, un ballon
🥅 | هَدَف | hadaf | un but
👥 | فَرِيق | farîq | une équipe
🏃‍♂️ | لَاعِب | lâ‘ib | un joueur
🧑‍⚖️ | حَكَم | ḥakam | un arbitre
🆚 | مُبَارَاة | moubârât | un match
🏆 | بُطُولَة | bouṭoûla | un championnat
🥇 | مِيدَالِيَّة | mîdâliyya | une médaille
🎉 | فَوْز | fawz | la victoire
😞 | خَسَارَة | khasâra | la défaite
🤝 | تَعَادُل | ta‘âdoul | un match nul
♟️ | شِطْرَنْج | chiṭrandj | les échecs
🎲 | نَرْد | nard | un dé
🪁 | طَائِرَةٌ وَرَقِيَّة | ṭâ’iratoun waraqiyya | un cerf-volant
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
` },
      { id: 'transports', titre: 'Les transports', ar: 'الْمُوَاصَلَات', emoji: '🚗', mots: `
🚚 | شَاحِنَة | châḥina | un camion
🚇 | مِتْرُو | mitroû | le métro
🚊 | تِرَام | tirâm | un tramway
🚁 | مِرْوَحِيَّة | mirwaḥiyya | un hélicoptère
🚀 | صَارُوخ | ṣâroûkh | une fusée
🛶 | قَارِب | qârib | une barque
🚜 | جَرَّار | djarrâr | un tracteur
🚒 | سَيَّارَةُ إِطْفَاء | sayyâratou iṭfâ’ | un camion de pompiers
🚓 | سَيَّارَةُ شُرْطَة | sayyâratou chourṭa | une voiture de police
🧑 | رَاكِب | râkib | un passager
🚘 | قَادَ | qâda | conduire
🧍 | رَكِبَ | rakiba | monter (dans un véhicule)
⤵️ | نَزَلَ | nazala | descendre
🅿️ | رَكَنَ | rakana | se garer
🛫 | أَقْلَعَ | aqla‘a | décoller
🛬 | هَبَطَ | habaṭa | atterrir
⭕ | عَجَلَة | ‘adjala | une roue
🕹️ | مِقْوَد | miqwad | un volant
🔒 | حِزَامُ الْأَمَان | ḥizâmou l-amân | la ceinture de sécurité
⛽ | وَقُود | waqoûd | le carburant
📇 | رُخْصَةُ قِيَادَة | roukhṣatou qiyâda | le permis de conduire
🛣️ | طَرِيقٌ سَرِيع | ṭarîqoun sarî‘ | une autoroute
🚸 | مَمَرُّ الْمُشَاة | mamarrou l-mouchât | un passage piéton
🚧 | زَحْمَة | zaḥma | un embouteillage
💥 | حَادِث | ḥâdith | un accident
🏎️ | سُرْعَة | sour‘a | la vitesse
` },
      { id: 'directions', titre: 'Les directions et les lieux', ar: 'الِاتِّجَاهَات وَالْأَمَاكِن', emoji: '🧭', mots: `
➡️ | يَمِين | yamîn | à droite
⬅️ | يَسَار | yasâr | à gauche
🚶 | أَمَام | amâm | devant
🔙 | خَلْف | khalf | derrière
🔼 | فَوْق | fawq | au-dessus, sur
🔽 | تَحْت | taḥt | en dessous, sous
↔️ | بَيْنَ | bayna | entre
🏠 | دَاخِل | dâkhil | dedans, à l'intérieur
🌳 | خَارِج | khâridj | dehors, à l'extérieur
🎯 | وَسَط | wasaṭ | le milieu
👫 | جَانِب | djânib | à côté, un côté
🪞 | مُقَابِل | mouqâbil | en face de
📍 | قَرِيب | qarîb | proche
🔭 | بَعِيد | ba‘îd | loin
👇 | هُنَا | hounâ | ici
👉 | هُنَاكَ | hounâka | là-bas
⬆️ | شَمَال | chamâl | le nord
⬇️ | جَنُوب | djanoûb | le sud
🌅 | شَرْق | charq | l'est
🌇 | غَرْب | gharb | l'ouest
🧭 | بُوصْلَة | boûṣla | une boussole
🏞️ | مَكَان | makân | un lieu, un endroit
🪧 | اِتِّجَاه | ittidjâh | une direction
📐 | زَاوِيَة | zâwiya | un coin, un angle
` },
    ],
  },
  {
    id: 'islam', titre: 'La foi et l\'islam', emoji: '🕋', color: '#C9971C',
    themes: [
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
      { id: 'priere', titre: 'La prière et les ablutions', ar: 'الصَّلَاة وَالطَّهَارَة', emoji: '🤲', mots: `
🧼 | طَهَارَة | ṭahâra | la pureté rituelle
✨ | طَاهِر | ṭâhir | pur
🛁 | غُسْل | ghousl | le grand lavage (ghousl)
🪨 | تَيَمُّم | tayammoum | les ablutions sèches
👄 | مَضْمَضَة | maḍmaḍa | se rincer la bouche
👃 | اِسْتِنْشَاق | istinchâq | aspirer l'eau par le nez
💦 | مَسْح | masḥ | le passage des mains mouillées
💭 | نِيَّة | niyya | l'intention
🔔 | إِقَامَة | iqâma | le second appel (iqâma)
🗣️ | تَكْبِير | takbîr | dire « Allâhou akbar »
🧍 | قِيَام | qiyâm | la station debout
🙇 | رُكُوع | roukoû‘ | l'inclinaison
🧎 | سُجُود | soudjoûd | la prosternation
🪑 | جُلُوس | djouloûs | la position assise
☝️ | تَشَهُّد | tachahhoud | l'attestation (tachahhoud)
👋 | تَسْلِيم | taslîm | la salutation finale
🔢 | رَكْعَة | rak‘a | une unité de prière (rak‘a)
👥 | جَمَاعَة | djamâ‘a | la prière en groupe
📌 | فَرْض | farḍ | une obligation
🌟 | سُنَّة | sounna | la sounna (acte recommandé)
🌄 | الْفَجْر | al-fadjr | la prière de l'aube
☀️ | الظُّهْر | aẓ-ẓouhr | la prière de midi
🌤️ | الْعَصْر | al-‘aṣr | la prière de l'après-midi
🌇 | الْمَغْرِب | al-maghrib | la prière du coucher du soleil
🌃 | الْعِشَاء | al-‘ichâ’ | la prière de la nuit
🎙️ | خُطْبَة | khouṭba | le sermon (khoutba)
📿 | ذِكْر | dhikr | le rappel de Dieu (dhikr)
` },
      { id: 'ramadan', titre: 'Ramadan et les fêtes', ar: 'رَمَضَان وَالْأَعْيَاد', emoji: '🌙', mots: `
🌙 | رَمَضَان | ramaḍân | le mois de Ramadan
🤐 | صَائِم | ṣâ’im | qui jeûne
🌅 | إِفْطَار | ifṭâr | la rupture du jeûne
🌌 | سَحُور | saḥoûr | le repas avant l'aube (souhoûr)
🕌 | تَرَاوِيح | tarâwîḥ | les prières de nuit du Ramadan
✨ | لَيْلَةُ الْقَدْر | laylatou l-qadr | la Nuit du destin
📖 | خَتْمَة | khatma | la lecture complète du Coran
🛖 | اِعْتِكَاف | i‘tikâf | la retraite à la mosquée
🎉 | عِيد | ‘îd | une fête, l'Aïd
🍬 | عِيدُ الْفِطْر | ‘îdou l-fiṭr | la fête de la rupture du jeûne
🐑 | عِيدُ الْأَضْحَى | ‘îdou l-aḍḥâ | la fête du sacrifice
🐏 | أُضْحِيَة | ouḍḥiya | la bête du sacrifice
🍚 | زَكَاةُ الْفِطْر | zakâtou l-fiṭr | l'aumône de la fin du Ramadan
🥳 | عِيدٌ مُبَارَك | ‘îdoun moubârak | bonne fête ! (Aïd moubârak)
🏮 | رَمَضَانُ كَرِيم | ramaḍânou karîm | Ramadan généreux (vœux)
🤲 | تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ | taqabbala llâhou minnâ wa minkoum | que Dieu accepte de nous et de vous
🎁 | هَدِيَّة | hadiyya | un cadeau
🍮 | حَلْوَى | ḥalwâ | des douceurs, des pâtisseries
🗓️ | شَعْبَان | cha‘bân | le mois de Cha‘bân
📅 | شَوَّال | chawwâl | le mois de Chawwâl
🕋 | ذُو الْحِجَّة | dhoû l-ḥidjdja | le mois du pèlerinage
🧳 | عُمْرَة | ‘oumra | le petit pèlerinage (‘oumra)
` },
      { id: 'prophetes', titre: 'Les prophètes et l\'histoire', ar: 'الْأَنْبِيَاء وَالْقَصَص', emoji: '📜', mots: `
🌟 | نَبِيّ | nabî | un prophète
📨 | رَسُول | rasoûl | un messager
😇 | مَلَك | malak | un ange
🌱 | آدَم | âdam | Adam
🚢 | نُوح | noûḥ | Noé
🛶 | الْفُلْك | al-foulk | l'arche
🌪️ | هُود | hoûd | Houd
🐪 | صَالِح | ṣâliḥ | Ṣâliḥ
🔥 | إِبْرَاهِيم | ibrâhîm | Abraham
🕋 | إِسْمَاعِيل | ismâ‘îl | Ismaël
⭐ | إِسْحَاق | isḥâq | Isaac
👁️ | يَعْقُوب | ya‘qoûb | Jacob
🪣 | يُوسُف | yoûsouf | Joseph
⏳ | أَيُّوب | ayyoûb | Job
🐋 | يُونُس | yoûnous | Jonas
🌊 | مُوسَى | moûsâ | Moïse
👑 | فِرْعَوْن | fir‘awn | Pharaon
🛡️ | دَاوُد | dâwoûd | David
🐜 | سُلَيْمَان | soulaymân | Salomon
🌴 | مَرْيَم | maryam | Marie
🕊️ | عِيسَى | ‘îsâ | Jésus
🌙 | مُحَمَّد | mouḥammad | Mohammed ﷺ
📜 | قِصَّة | qiṣṣa | une histoire, un récit
👥 | قَوْم | qawm | un peuple
🗿 | صَنَم | ṣanam | une idole
💫 | مُعْجِزَة | mou‘djiza | un miracle
` },
      { id: 'coran', titre: 'Les mots du Coran', ar: 'كَلِمَاتُ الْقُرْآن', emoji: '📖', mots: `
☝️ | اللَّه | allâh | Allah, Dieu
👑 | رَبّ | rabb | le Seigneur
📖 | الْقُرْآن | al-qour’ân | le Coran
🪧 | آيَة | âya | un signe, un verset
🧑 | إِنْسَان | insân | l'être humain
🙇 | عَبْد | ‘abd | un serviteur, un adorateur
💡 | هُدًى | houdâ | la guidance
🛤️ | سَبِيل | sabîl | une voie, un chemin
✅ | حَقّ | ḥaqq | la vérité, le droit
💗 | نَفْس | nafs | l'âme, soi-même
🔹 | شَيْء | chay’ | une chose
📜 | أَمْر | amr | un ordre, une affaire
🧠 | عِلْم | ‘ilm | le savoir, la science
🤍 | إِيمَان | îmân | la foi
🙏 | مُؤْمِن | mou’min | un croyant
🌿 | جَنَّة | djanna | le Paradis, un jardin
🔥 | جَهَنَّم | djahannam | l'Enfer
⚖️ | عَذَاب | ‘adhâb | le châtiment
💞 | رَحْمَة | raḥma | la miséricorde
🤗 | رَحِيم | raḥîm | très miséricordieux
🕊️ | غَفُور | ghafoûr | qui pardonne beaucoup
🌎 | الدُّنْيَا | ad-dounyâ | la vie d'ici-bas
🌅 | الْآخِرَة | al-âkhira | l'au-delà
🛐 | دِين | dîn | la religion
🕯️ | نُور | noûr | la lumière
😈 | شَيْطَان | chayṭân | un diable, Satan
🎨 | خَلَقَ | khalaqa | créer
🗣️ | قُلْ | qoul | dis !
🎁 | أَجْر | adjr | une récompense
` },
      { id: 'coran-noms', titre: 'Les noms de Dieu', ar: 'أَسْمَاء اللَّه', emoji: '✨', mots: `
☮️ | السَّلَام | as-salâm | le Pacifique, la Paix
👂 | السَّمِيع | as-samî‘ | Celui qui entend tout
🌟 | الْحَمِيد | al-ḥamîd | digne de toutes les louanges
🙏 | الشَّكُور | ash-shakûr | Celui qui est reconnaissant
💪 | الْعَزِيز | al-‘azîz | le Tout-Puissant
🦉 | الْحَكِيم | al-ḥakîm | le Sage
🌸 | الْحَلِيم | al-ḥalîm | le Longanime, le Doux
🔍 | الْخَبِير | al-khabîr | le Parfaitement Informé
🎓 | الْعَلِيم | al-‘alîm | le Très-Savant
⛰️ | الْعَلِيّ | al-‘alî | le Très-Haut, l'Exalté
🏔️ | الْعَظِيم | al-‘aẓîm | le Suprême, le Majestueux
🌺 | الْكَرِيم | al-karîm | le Généreux, le Très-Noble
⚡ | الْقَدِير | al-qadîr | celui qui est capable de toutes choses
🤝 | الْوَكِيل | al-wakîl | le Garant, celui qui a la charge de tout
👁️ | الْبَصِير | al-baṣîr | le Voyant, le Clairvoyant
🛡️ | الْحَفِيظ | al-ḥafîẓ | le Gardien, le Protecteur
🔄 | التَّوَّاب | at-tawwâb | celui qui accepte le repentir
🫶 | الرَّحْمَٰن | ar-raḥmân | le Miséricordieux, le Compatissant
` },
      { id: 'coran-qualites', titre: 'Qualités et comparaisons', ar: 'الصِّفَات وَالْمُقَارَنَات', emoji: '📐', mots: `
💥 | أَشَدّ | ashadd | plus sévère, plus dur, plus intense
🧑‍🏫 | أَعْلَم | a‘lam | plus savant, plus informé
🔝 | أَكْبَر | akbar | plus grand
➕ | أَكْثَر | aktharu | plus, le plus
🎯 | أَقْرَب | aqrab | plus proche
🏅 | أَحْسَن | aḥsan | meilleur
🏛️ | أَحَقّ | aḥaqq | plus digne, plus en droit
🙅 | أَظْلَم | aẓlam | plus injuste
📉 | أَدْنَى | adnâ | plus près, inférieur
🥇 | أَوْلَى | awlâ | plus digne, plus proche
👍 | خَيْر | khayr | bien, meilleur
👎 | شَرّ | sharr | mauvais, pire
🚫 | حَرَام | ḥarâm | interdit, illégal
🪨 | شَدِيد | shadîd | sévère, dur, fort
😣 | أَلِيم | alîm | douloureux
🔆 | مُبِين | mubîn | clair, explicite
🥵 | حَمِيم | ḥamîm | bouillant, brûlant
🧩 | جَمِيع | jamî‘ | tout, tous, entier
⚖️ | سَوَاء | sawâ’ | même, pareil, égal
` },
      { id: 'coran-creation', titre: 'La création et les signes', ar: 'الْخَلْق وَالْآيَات', emoji: '🌌', mots: `
🌍 | الْأَرْض | al-arḍ | la Terre
🌤️ | السَّمَاء | as-samâ’ | le ciel (pl. les cieux)
☀️ | الشَّمْس | ash-shams | le Soleil
🌙 | الْقَمَر | al-qamar | la Lune
🌃 | اللَّيْل | al-layl | la nuit
🌞 | النَّهَار | an-nahâr | le jour, la lumière du jour
🌊 | الْبَحْر | al-baḥr | la mer, l'étendue d'eau
⛰️ | الْجَبَل | al-jabal | la montagne
🌫️ | الْغَيْب | al-ghayb | l'invisible, le monde inconnu
🏯 | الْمُلْك | al-mulk | la royauté, la souveraineté
🏛️ | سُلْطَان | sulṭân | l'autorité, le pouvoir
🌷 | الْفَضْل | al-faḍl | la grâce, le bienfait
🌺 | نِعْمَة | ni‘ma | un bienfait, une faveur
🚪 | إِذْن | idhn | la permission, l'autorisation
🏋️ | قُوَّة | qouwwa | la force
🌪️ | فِتْنَة | fitna | une épreuve, une tentation
🧺 | مَتَاع | matâ‘ | un plaisir, une provision
🔚 | عَاقِبَة | ‘âqiba | la fin, l'issue
⏳ | أَجَل | ajal | un terme, un délai
` },
      { id: 'coran-foi', titre: 'Religion, foi et actes', ar: 'الدِّين وَالْأَعْمَال', emoji: '🕋', mots: `
☪️ | إِسْلَام | islâm | la soumission à Dieu, l'islam
📝 | شَهَادَة | shahâda | le témoignage
🧾 | شَهِيد | shahîd | un témoin
🤝 | عَهْد | ‘ahd | un engagement, un pacte
📜 | حِكْمَة | ḥikma | la sagesse
🎶 | حَمْد | ḥamd | la louange
🎭 | بَاطِل | bâṭil | faux, vain, caduc
🫡 | تَقْوَى | taqwâ | la piété, la crainte de Dieu
🙇 | تَوْبَة | tawba | le repentir
🚷 | ذَنْب | dhanb | un péché, une faute
❌ | إِثْم | ithm | le péché, la transgression
🚧 | جُنَاح | junâḥ | une faute, un péché
🎖️ | ثَوَاب | thawâb | la récompense
🏅 | جَزَاء | jazâ’ | la rétribution, la récompense
⛓️ | عِقَاب | ‘iqâb | le châtiment, la punition
📯 | قِيَامَة | qiyâma | la résurrection
🫱 | لِقَاء | liqâ’ | la rencontre
📎 | بَيِّنَة | bayyina | la preuve, l'évidence
🏗️ | خَلْق | khalq | la création
🛠️ | أَعْمَال | a‘mâl | les actes, les œuvres
✅ | طَيِّبَة | ṭayyiba | une bonne chose
⚠️ | سَيِّئَة | sayyi’a | une mauvaise action
` },
      { id: 'coran-personnes', titre: 'Personnes et prophètes', ar: 'الْأَشْخَاص وَالْأَنْبِيَاء', emoji: '👥', mots: `
🌋 | لُوط | Lût | Lot
🐑 | شُعَيْب | Shu‘ayb | Chou‘ayb
👩 | وَالِدَة | wâlida | une mère
🦶 | رِجْل | rijl | le pied
♀️ | أُنْثَى | unthâ | une femelle
⚔️ | عَدُوّ | ‘aduww | un ennemi
⛔ | كَافِر | kâfir | un mécréant, un infidèle
🚨 | مُجْرِم | mujrim | un criminel
🧑‍⚖️ | وَلِيّ | waliyy | un allié, un protecteur
🫱 | شَرِيك | sharîk | un associé
🧑‍🤝‍🧑 | أُمَّة | umma | une communauté, une nation
` },
      { id: 'coran-verbes', titre: 'Les verbes du Coran', ar: 'الْأَفْعَال فِي الْقُرْآن', emoji: '📜', mots: `
🛠️ | فَعَلَ | fa‘ala | faire
🧱 | جَعَلَ | ja‘ala | faire, mettre, rendre
🥊 | ضَرَبَ | ḍaraba | frapper, donner (un exemple)
👀 | نَظَرَ | naẓara | regarder, attendre
💭 | عَقَلَ | ‘aqala | comprendre, raisonner
✒️ | غَفَرَ | ghafara | pardonner, effacer
🎯 | قَدَرَ | qadara | décréter, avoir le pouvoir
🤥 | كَذَبَ | kadhaba | mentir
🪙 | كَسَبَ | kasaba | acquérir, gagner
💭 | ظَنَّ | ẓanna | penser, supposer
🧮 | حَسِبَ | ḥasiba | penser, compter
😢 | حَزِنَ | ḥazina | être triste, affligé
🎙️ | شَهِدَ | shahida | être présent, témoigner
😠 | كَرِهَ | kariha | détester
🌱 | حَيِيَ | ḥayiya | vivre
⚰️ | مَاتَ | mâta | mourir
🪑 | قَعَدَ | qa‘ada | s'asseoir
📜 | نَزَّلَ | nazzala | faire descendre, révéler
📮 | أَرْسَلَ | arsala | envoyer, mandater
📤 | بَعَثَ | ba‘atha | envoyer, faire ressusciter
🕊️ | رَفَعَ | rafa‘a | élever, hisser
🎒 | حَمَلَ | ḥamala | porter, supporter
🙅 | ظَلَمَ | ẓalama | être injuste, nuire
🎯 | بَلَغَ | balagha | atteindre, parvenir
🍃 | تَرَكَ | taraka | laisser, abandonner
📢 | أَمَرَ | amara | ordonner, commander
🔐 | أَمِنَ | amina | être en sécurité
⚔️ | قَتَلَ | qatala | tuer, combattre
🫡 | أَطَاعَ | aṭâ‘a | obéir
🧎 | سَجَدَ | sajada | se prosterner
🙏 | شَكَرَ | shakara | être reconnaissant, remercier
✔️ | صَدَقَ | ṣadaqa | dire la vérité, être vrai
🖋️ | وَصَفَ | waṣafa | décrire
👩‍🏫 | عَلَّمَ | ‘allama | enseigner
💡 | بَيَّنَ | bayyana | expliquer, rendre clair
✨ | زَيَّنَ | zayyana | embellir, orner
🌌 | سَبَّحَ | sabbaha | glorifier
⚠️ | أَنْذَرَ | andhara | avertir, alerter
🎉 | بَشَّرَ | bashshara | annoncer une bonne nouvelle
🔧 | أَصْلَحَ | aṣlaḥa | réformer, réparer
🌪️ | أَفْسَدَ | afsada | corrompre, semer le désordre
` },
      { id: 'coran-petits-mots', titre: 'Les petits mots du Coran', ar: 'الْحُرُوف وَالْأَدَوَات', emoji: '🔗', mots: `
⏪ | لَمْ | lam | ne... pas (passé)
⏩ | لَنْ | lan | ne... pas (futur)
🤷 | مَا | mâ | ne... pas, ce qui, ce que
✅ | بَلَى | balâ | si, bien sûr (réponse positive)
✂️ | إِلَّا | illâ | sauf, excepté
🔀 | غَيْر | ghayr | autre, sans, hormis
⬇️ | دُون | dûna | au-dessous de, sans
📦 | وَرَاء | warâ’ | derrière, après
⭕ | حَوْل | ḥawl | autour
🗺️ | حَيْثُ | ḥaythu | là où, à l'endroit où
📆 | يَوْمَئِذٍ | yawma’idhin | ce jour-là
➡️ | أَيْمَن | aymân | droite
⬅️ | شِمَال | shimâl | gauche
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
