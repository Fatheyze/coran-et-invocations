/* Configuration du compte et de la sauvegarde (Supabase, gratuit).
   Tant que les deux valeurs sont vides, l'app marche sans compte, sur l'appareil seulement.
   Mise en place pas à pas : voir supabase/README.md.
   La clé « anon public » est faite pour être publique : la sécurité repose sur les règles RLS (schema.sql). */
window.IQRA_CONFIG = {
  supabaseUrl: '',      // ex. 'https://xxxxxxxx.supabase.co'
  supabaseAnonKey: '',  // clé « anon public » du projet
};
