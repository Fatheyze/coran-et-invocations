# Mise en place de la sauvegarde (Supabase, gratuit)

Pourquoi Supabase : offre gratuite suffisante pour une famille, connexion par email sans mot de passe,
base Postgres protégée par RLS, et une simple clé publique côté site. Aucun serveur à gérer.

1. Crée un compte sur supabase.com, puis un projet (région Europe, mot de passe de base de données à garder).
2. **SQL Editor** : colle le contenu de `schema.sql` et clique sur Run.
3. **Authentication › Sign In / Providers** : garde « Email » activé. Désactive « Confirm email » si tu veux
   une connexion immédiate (le code reste obligatoire dans tous les cas).
4. **Authentication › Email Templates › Magic Link** : dans le texte, ajoute `{{ .Token }}` pour que l'email
   contienne le code à 6 chiffres, par exemple : « Ton code Iqra : {{ .Token }} ».
5. **Project Settings › API** : copie l'URL du projet et la clé `anon` `public`.
6. Dans `alphabet/config.js`, colle les deux valeurs. Commit et push : l'app affiche alors « Compte et sauvegarde ».

Limite : l'envoi d'emails intégré à Supabase est limité en nombre par heure. Pour une utilisation large,
brancher un SMTP personnalisé (Project Settings › Authentication › SMTP).

Données stockées : l'adresse email, et la progression (étoiles, étape en cours, réglages). Rien d'autre.
Pour un enfant, utilise l'adresse email d'un parent. Dans l'app : « Se déconnecter » efface la progression
de l'appareil (elle reste sur le compte), « Supprimer mon compte » efface le compte et la progression.
