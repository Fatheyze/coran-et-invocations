# Coran simplifié et illustré

Onglet « 🎨 Coran illustré » de `index.html` (accès direct : `index.html#illustre`).

- `outils/passages.json` : le texte des fiches, recopié page par page du PDF « Coran Simplifié et Illustré ».
  Une ligne par fiche : `page`, `juz`, `s` (numéro de sourate), `nom`, `surnom`, `versets`, `total`, `lieu`,
  `resume` (encadré « en bref »), `recit`, `notes` (encadrés complémentaires ; une liste entre crochets devient une liste à puces),
  `verset` (`fr` = texte du PDF, `s`/`v`/`v2` = référence), `concepts` (paires terme / définition), `theme`.
- `outils/construire.py` : génère `passages.js` (trie dans l'ordre du Coran, ajoute l'identifiant stable `id`
  et, pour le verset mis en avant, le texte arabe et la traduction Hamidullah tirés de `alphabet/coran/`).
  Après toute modification de `passages.json` : `python3 coran-illustre/outils/construire.py`.
- `outils/extraire_pages.py` : extrait les illustrations du PDF en webp (`pages/` pour la fiche en grand, `mini/` pour les vignettes).
- La progression est dans le navigateur : `vc-il-appris` (fiches apprises), `vc-il-scores` (meilleur score par niveau de quiz),
  et les fiches apprises entrent dans le programme de révision (`vc-revision`, clé `p` + id).

## Quiz progressifs

Chaque fiche a trois niveaux. Le suivant s'ouvre quand le précédent est réussi à 75 % ou plus.
1. Découverte : thème principal, sens du nom de la sourate, sourate d'un résumé ou d'un verset (mauvaises réponses tirées de juz éloignés).
2. Compréhension : retrouver le passage d'un récit ou d'un résumé, le verset mis en avant (mauvaises réponses tirées de juz voisins).
3. Maîtrise : concepts clés, détails « à retenir », verset à compléter, référence du verset.

Le bouton 🎯 Quiz du haut pose 12 questions sur le juz choisi (ou tout le Coran), 4 de chaque niveau, de la plus simple à la plus difficile.

## Remarques sur le PDF (à corriger dans le PDF si tu le mets à jour)

Quand la citation française correspond exactement à un autre verset (=), l'app affiche, récite et cite ce verset-là (pages 14, 33, 48, 49, 62, 84, 95, 111).
Quand elle n'en est qu'une paraphrase proche (≈), l'app garde la référence imprimée.

- 2:207 (p8) citation ≈ 4:95/9:20 ; 4:35 (p14) citation = 49:9
- p18 Al-An'am lieu « Médine » (sourate mecquoise ; p19 dit La Mecque)
- p22 Al-Anfal 1-40 : verset mis en avant = Al-A'raf 29 (même que p21)
- p25 At-Tawbah juz 11 : le PDF indique versets 1-93 (corrigé en 94-129 dans l'app)
- p33 An-Nahl : « Allah ne fait pas l'injustice, même du poids d'un atome » est An-Nisa 40, pas An-Nahl 40
- p42 An-Nur : verset mis en avant = Al-Mu'minun 1 (même que p41)
- p48 Al-Qasas 77 : citation « Quiconque désire l'au-delà… » = Al-Isra 19
- p49 Al-Ankabut 60 : citation « Repose-toi sur Allah ; Allah suffit comme protecteur » = Al-Ahzab 3 ; pas de fiche pour Al-Ankabut 1-45
- p58 Yasin : le PDF indique juz 22, versets 1-28 (contenu = versets 28-83, juz 23 ; corrigé dans l'app)
- p59 As-Saffat 3 : citation « En vérité, les croyants réussissent » ≈ Al-Mu'minun 1
- p60 Sad 38 : citation « Ce Coran est le meilleur des récits » ≈ Yusuf 3
- p62 Az-Zumar 33 : citation « La récompense du bien n'est-elle pas le bien ? » = Ar-Rahman 60
- p69 Al-Jathiya 29 : citation « Ne voient-ils pas qu'Allah, qui a créé les cieux… » ≈ Al-Ahqaf 33
- p75 Adh-Dhariyat 49 : citation « À Lui appartient tout ce qui est dans les cieux… Tout le glorifie » ≈ At-Taghabun 1
- p84 As-Saff 9 : citation « Rappelez-vous le bienfait d'Allah… lorsqu'un peuple décida de porter la main sur vous » = Al-Ma'idah 11
- pages 86 et 88 : doublons des pages 84 (As-Saff) et 85 (Al-Munafiqun), non repris
- p89 At-Taghabun : récit coupé en fin de bloc (« que l'on doit… ») ; thème principal identique à Al-Munafiqun ; référence du verset absente (64:15 ajoutée)
- p91 At-Tahrim : référence du verset absente (66:6 ajoutée)
- p95 Al-Ma'arij 44 : citation « Le jour où ils le verront… un soir ou une matinée » = An-Nazi'at 46
- p102 Al-Mursalat : thème principal identique à Al-Insan (« La création de l'être humain »)
- p103 An-Naba 18 : citation « Savez-vous ce qu'est le Jour de la Résurrection ? » ≈ Al-Infitar 17-18
- p111 At-Tariq 15 : citation « Je jure par l'astre qui frappe, l'étoile du matin » = At-Tariq 1-3
- p113 Al-Ghashiyah : référence « 40 » impossible (26 versets) ; la citation correspond au verset 2 (utilisé pour l'audio)
- p124 Al-Qari'ah 6 : citation « En ce jour-là, les gens se verront présenter leurs actes » ≈ Az-Zalzalah 6 ; à partir de la page 122, deux sourates par page, sans thème principal
- p127 : le bandeau indique « Sourate Al-Fil (versets 1-5) » mais la fiche porte sur Al-Ma'un (107, 7 versets) ; corrigé dans l'app
- p129 : le second bandeau indique « Sourate An-Nasr (versets 1-3) » mais la fiche porte sur Al-Ikhlas (112, 4 versets) ; corrigé dans l'app
