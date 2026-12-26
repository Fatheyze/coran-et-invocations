# Iqra · Apprends à lire l'arabe

App web (PWA) distincte de l'app Coran : alphabet, prononciation et lecture en 16 étapes.

- `index.html` : page de l'app. Ouvre `alphabet/` sur le site pour l'utiliser.
- `data.js` : lettres, étapes, mots d'exemple, textes des cours. C'est ici qu'on ajoute du contenu.
- `app.js` : atelier, tuto, cours en bref, exercices.
  - Atelier : glisser une lettre dans une case (doigt ou souris), ou toucher la lettre puis la case.
    Une lettre déjà posée se glisse vers une autre case (échange) ou hors des cases (retirée).
    À la souris, survoler une lettre montre d'où sort le son (schéma de la bouche).
  - Exercices : « +1 », confettis et mot d'encouragement à chaque bonne réponse.
    Au clavier : 1 à 4 pour répondre, R pour réécouter, Retour arrière pour la dictée, Échap pour quitter.
- Accueil (`#/`) : quatre portes (Lettres, Vocabulaire, Coran, Révision), trois jeux, et le reste dans « Plus tard ».
  Pensé pour un enfant comme pour un adulte débutant : garder peu de choix et des textes courts.
- Lettres (`#/alphabet`) : les 16 étapes. `alphabet-formes.js` (`#/lettres`) : les 28 lettres avec le son, leurs formes et « Je la connais ».
- `audio.js` : le son. Chaque texte arabe a son enregistrement, en voix homme (`audio/homme/`) ou femme (`audio/femme/`), au choix dans Réglages. `AUDIO_FILES` relie le texte exact à son fichier. Si un fichier manque, la voix du téléphone prend le relais.
  Régénérer les sons (Azure, clé dans `AZURE_SPEECH_KEY`) : `outils/generer_audio.py`, avec les listes `outils/audio/textes.txt` (tout) et `outils/audio/syllabes.txt` (version lente, argument `lent`). Les fichiers sortent dans `audio_iqra/` et `audio_iqra_femme/`, à copier dans `audio/homme/` et `audio/femme/`.
- `store.js` : la progression (localStorage). `Store.merge()` fusionne une progression venue du serveur
  sans rien perdre (le meilleur score gagne).
- `account.js` : compte email (connexion par code) et sauvegarde de la progression dans Supabase.
  Optionnel : sans configuration, l'app marche sur l'appareil seulement. Mise en place : `supabase/README.md`
  (schéma SQL dans `supabase/schema.sql`), puis les deux valeurs dans `config.js`.
- `sw.js` : cache hors ligne. Change `VERSION` à chaque mise à jour.

## La méthode (`#/methode`)

Le parcours guidé, de la première lettre à la compréhension de la Fâtiha : 6 niveaux, 38 leçons, un bilan par niveau (80 % pour valider, faisable d'emblée pour sauter un niveau).

- `methode-data.js` : tout le contenu (leçons, phrases, dialogues, histoires, versets mot à mot). Contenu original.
- `methode.js` : séances, révision espacée (1, 3, 7, 16, 35, 80, 180 jours), écriture au doigt, dictées, bilans.
- `methode.css` : habillage, couleur du niveau dans `--c`.
- Après toute modification du contenu : `node outils/verifier_methode.js` (chaque texte a son enregistrement, chaque mot à lire n'utilise que des lettres déjà apprises, les versets sont identiques à `coran/`).
- La progression est dans `Store`, clé `methode`. Les sons écoutés restent disponibles hors ligne (cache `iqra-sons`).

## Mes cours (`#/cours`)

Le suivi de la formation en ligne : prochain cours, cases faites, notes et fichiers, avec des ponts vers la méthode. Aucun contenu des cours dans le dépôt, seulement les titres et les liens (`cours-data.js`). Le suivi reste sur l'appareil.

## Le Coran mot à mot (`#/coran`)

- `coran.js` : liste des sourates, lecture verset par verset, tuiles des mots, mots composés, audio.
- `coran/NNN.json` et `coran/sourates.js` : données générées, ne pas modifier à la main.
- `outils/construire_coran.py` : régénère les données. Sources : Quranic Arabic Corpus (découpage et nature
  des mots), traduction de Muhammad Hamidullah, `outils/lexique.tsv` (sens français des mots, un lemme par ligne).
  Pour compléter un sens manquant : ajoute la ligne dans `lexique.tsv` (les clés à faire sont dans
  `outils/manquants.tsv`), puis lance `python3 alphabet/outils/construire_coran.py`.
- Audio : versets sur everyayah.com (choix du récitateur), mots seuls sur audio.qurancdn.com (quran.com).
- Lecture suivie mot à mot (option « Suivre mot à mot », activée par défaut) : `Sync` dans `coran.js` charge le fichier
  audio de la sourate et le minutage de chaque mot sur api.quran.com (`chapter_recitations/{id}/{sourate}?segments=true`,
  l'id est `qdc` dans `RECITATEURS`), puis surligne le mot récité dans le verset et dans les tuiles. Barre en bas :
  pause, vitesse (×1, ×0,75, ×0,5), verset en boucle, arrêt. Toucher un mot pendant la lecture y fait sauter.
  Si l'API ne répond pas, la lecture repasse verset par verset sur everyayah.com.

## Le vocabulaire (`#/vocab`)

- `vocab-data.js` : les mots (876 mots, 38 thèmes en 8 parties). Une ligne par mot :
  `emoji | mot arabe voyellé | phonétique | traduction`. C'est ici qu'on ajoute des mots ou des thèmes.
- `vocab.js` et `vocab.css` : écran des thèmes, onglet Découvrir (cartes à toucher, « Écouter tous les mots »,
  aide à la lecture) et trois jeux à étoiles : écoute et trouve, les paires, construis le mot.
  Les étoiles et les mots écoutés sont gardés dans `store.js`, comme le reste. Au clavier : 1 à 4 pour répondre,
  R pour réécouter, Échap pour quitter un jeu.

## Grammaire et conjugaison

- `gram-data.js` : le contenu des 20 leçons (écrans, exemples) et le vocabulaire des exercices
  (noms, adjectifs, personnes, verbes). Pour ajouter un verbe régulier, une ligne dans `G_VERBS` suffit :
  il apparaît dans l'atelier de conjugaison et dans les exercices.
- `grammaire.js` : les écrans (cours écran par écran, exercices à 3 niveaux), le conjugueur
  (passé, présent, impératif à partir des 3 lettres de la racine) et les générateurs de questions.
- `grammaire.css` : le style de cette partie.
- Accès direct : `alphabet/#/gram` (toutes les leçons) et `alphabet/#/gram/conj` (atelier de conjugaison).
- Les étoiles sont rangées dans la même progression que l'alphabet (`Store`), sous les clés `g1` à `g20` et `conj`.

## Une phrase en arabe (`#/phrases`)

- `phrases-data.js` : les phrases (74, en 5 groupes, du plus simple jusqu'aux versets du Coran). Le format est expliqué en tête du fichier :
  chaque phrase a son illustration (`illu`, quelques emoji) ; chaque mot est rangé en vocabulaire, grammaire ou conjugaison, avec sa carte, sa règle (« petit » → « petite ») et la leçon liée.
- `phrases.js` et `phrases.css` : on touche chaque mot pour le découvrir (« ? » → sens + étiquette de couleur),
  le compteur « mots compris » avance, puis « Phrase comprise » montre la traduction en couleurs.
  Trois jeux à étoiles : que veut dire la phrase, le sens d'un mot, remets la phrase en ordre.
  Au clavier : Espace = mot suivant, R = écouter la phrase ; dans les jeux 1 à 4, R, Retour arrière, Échap.
- La progression (`phrDone`, étoiles sous `phrases`) est dans le même `Store` que le reste.

## Fiches de traduction (`#/traduction`)

- `traduction-data.js` : 78 fiches d'après la 1re partie « Des mots » du manuel de traduction (« il y a », « avoir l'air », « dès que »…),
  rangées en 7 thèmes. Le format est expliqué en tête du fichier : règle simple, phrase d'exemple (français, arabe voyellé, phonétique),
  mot à mot, construction, autres emplois. `verif: true` marque une tournure à vérifier.
- `traduction.js` et `traduction.css` : liste par thème et écran d'une fiche (bleu nuit et doré). Rien à taper :
  boutons d'écoute sur la phrase, chaque mot et chaque autre emploi, « J'ai compris » pour marquer la fiche apprise.
- La progression (`tradDone`) est dans le même `Store` que le reste.
