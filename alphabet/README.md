# Harfi (provisoire) · Apprends à lire l'arabe

App web (PWA) distincte de l'app Coran : alphabet, prononciation et lecture en 16 étapes.

- `index.html` : page de l'app. Ouvre `alphabet/` sur le site pour l'utiliser.
- `data.js` : lettres, étapes, mots d'exemple, textes des cours. C'est ici qu'on ajoute du contenu.
- `app.js` : atelier, tuto, cours en bref, exercices.
- `audio.js` : le son. Par défaut la voix arabe de l'appareil. Pour mettre un vrai enregistrement,
  ajoute une entrée dans `AUDIO_FILES` (clé = texte arabe exact, valeur = chemin du fichier).
- `store.js` : la progression (localStorage). Pour synchroniser téléphone et Mac plus tard,
  écrire un adaptateur (par ex. Supabase) avec les mêmes méthodes `load()` et `save(state)`.
- `sw.js` : cache hors ligne. Change `VERSION` à chaque mise à jour.
