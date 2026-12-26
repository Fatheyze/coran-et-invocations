/* Iqra · Mes cours : le plan de la formation en ligne suivie par l'élève (titres et liens seulement, aucun contenu des cours).
   Leçon : [identifiant, titre, adresse après COURS_SITE]. Les identifiants servent aux notes et aux fichiers : ne pas les changer. */
'use strict';
const COURS_SITE = 'https://etudiant.apprendre-larabe-facilement.com/programme/';
const COURS_PLAN = [
  { id: 'lire-ecrire-base', cours: 'Apprendre à lire & écrire', titre: 'Apprendre à lire et écrire', lecons: [
    ['lire-ecrire-c01', '1. L’alphabet arabe 1/3', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-1-29-lalphabet-arabe-1-3/'],
    ['lire-ecrire-c02', '2. L’alphabet arabe 2/3', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-2-29-lalphabet-arabe-2-3/'],
    ['lire-ecrire-c03', '3. L’alphabet arabe 3/3', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-3-29-lalphabet-arabe-3-3/'],
    ['lire-ecrire-c04', '4. La Fatha', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-4-29-la-fatha/'],
    ['lire-ecrire-c05', '5. Exercices Fatha', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-5-29-exercices-sur-la-fatha/'],
    ['lire-ecrire-c06', '6. La Kasra', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-6-29-la-kasra/'],
    ['lire-ecrire-c07', '7. Exercices Kasra', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-7-29-exercices-sur-la-kasra/'],
    ['lire-ecrire-c08', '8. La Damma', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-8-29-la-damma/'],
    ['lire-ecrire-c09', '9. Exercices Damma', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-9-29-exercices-sur-la-damma/'],
    ['lire-ecrire-c10', '10. La Soukoun', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-10-29-la-soukoun/'],
    ['lire-ecrire-c11', '11. Exercices Soukoun', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-11-29-exercices-sur-la-soukoun/'],
    ['lire-ecrire-c12', '12. La Shadda', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-12-29-la-shadda/'],
    ['lire-ecrire-c13', '13. Exercices Shadda', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-13-29-exercices-sur-la-shadda/'],
    ['lire-ecrire-c14', '14. Madd bil èlif', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-14-29-le-madd-bil-elif/'],
    ['lire-ecrire-c15', '15. Exercices Madd èlif', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-15-29-exercices-sur-le-madd-bil-elif/'],
    ['lire-ecrire-c16', '16. Madd bil yè', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-16-29-le-madd-bil-ye/'],
    ['lire-ecrire-c17', '17. Exercices Madd yè', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-17-29-exercices-sur-le-madd-bil-ye/'],
    ['lire-ecrire-c18', '18. Madd bil waw', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-18-29-le-madd-bil-waw/'],
    ['lire-ecrire-c19', '19. Exercices Madd waw', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-19-29-exercices-sur-le-madd-bil-waw/'],
    ['lire-ecrire-c20', '20. Tanwin bil fath', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-20-29-le-tanwin-bil-fath/'],
    ['lire-ecrire-c21', '21. Exercices Tanwin fath', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-21-29-exercices-sur-le-tanwin-bil-fath/'],
    ['lire-ecrire-c22', '22. Tanwin bil kasr', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-22-29-le-tanwin-bil-kasr/'],
    ['lire-ecrire-c23', '23. Exercices Tanwin kasr', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-23-29-exercices-sur-le-tanwin-bil-kasr/'],
    ['lire-ecrire-c24', '24. Tanwin bid damm', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-24-29-le-tanwin-bid-damm/'],
    ['lire-ecrire-c25', '25. Exercices Tanwin damm', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-25-29-exercices-sur-le-tanwin-bid-damm/'],
    ['lire-ecrire-c26', '26. L’allongement long', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-26-29-lallongement-long/'],
    ['lire-ecrire-c27', '27. Bon à savoir 1/2', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-27-29-bon-a-savoir-1-2/'],
    ['lire-ecrire-c28', '28. Bon à savoir 2/2', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-28-29-bon-a-savoir-2-2/'],
    ['lire-ecrire-c29', '29. Mise en pratique finale', 'apprendre-a-lire-ecrire/parties/lexplication-en-video/lecons/cours-29-29-mise-en-pratique-finale/'],
    ['lire-ecrire-reviser', 'Réviser les acquis', 'apprendre-a-lire-ecrire/'],
    ['lire-ecrire-ecrire', 'Apprendre à écrire (supports PDF, niveaux 1 à 4)', 'apprendre-a-lire-ecrire/parties/supports-pdf/'],
    ['lire-ecrire-bonus', 'Bonus', 'apprendre-a-lire-ecrire/'],
  ] },
  { id: 'arabophone-n1', cours: 'Devenir arabophone', titre: 'Niveau 1', lecons: [
    ['arabophone-n1-t1', '1. Les Salutations : étude de texte (L’arrivée d’Anas en Égypte), dialogue (Les retrouvailles avec Bilal), hadith (Mérites du Salam), compléments, règles', 'devenir-arabophone/parties/thematique-1-les-salutations/'],
    ['arabophone-n1-t2', '2. Les Présentations : étude de texte (En direction de l’appartement), dialogue (Les présentations avec ses nouveaux colocataires), verset (Al-Houjourat : 13), compléments, règles', 'devenir-arabophone/'],
    ['arabophone-n1-t3', '3. Les Questions : étude de texte (La discussion au salon), dialogue (Discussion matinale), verset (Al-Anbiya : 7), compléments, règles', 'devenir-arabophone/'],
    ['arabophone-n1-t4', '4. Le Comportement : étude de texte (Le Déjeuner), dialogue (Le Tajine au Poulet de Khalid), hadith (Mérites du bon comportement), compléments, règles', 'devenir-arabophone/'],
    ['arabophone-n1-t5', '5. Les Jours : étude de texte (Sur le chemin vers le Centre), dialogue (L’inscription au Centre), hadith (Le Jeûne du lundi et jeudi), compléments, règles', 'devenir-arabophone/'],
    ['arabophone-n1-recap', 'Récapitulatif et préparation', 'devenir-arabophone/'],
    ['arabophone-n1-examen', 'Examen du niveau 1', 'devenir-arabophone/'],
  ] },
  { id: 'arabophone-n2', cours: 'Devenir arabophone', titre: 'Niveau 2', lecons: [
    ['arabophone-n2-t1', '1. Les Mois', 'devenir-arabophone/parties/thematique-1-les-mois/'],
    ['arabophone-n2-t2', '2. Les Couleurs et les Formes', 'devenir-arabophone/parties/thematique-2-les-couleurs-et-les-formes/'],
    ['arabophone-n2-t3', '3. Les Nombres jusqu’à 100', 'devenir-arabophone/parties/thematique-3-les-nombres-jusqua-100/'],
    ['arabophone-n2-t4', '4. Les Nombres au-dessus de 100', 'devenir-arabophone/parties/thematique-4-les-nombres-au-dessus-de-100/'],
    ['arabophone-n2-t5', '5. L’heure', 'devenir-arabophone/parties/thematique-5-lheure/'],
    ['arabophone-n2-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n2-examen', 'Examen du niveau 2', 'devenir-arabophone/parties/examen-du-niveau-2-de-devenir-arabophone/'],
  ] },
  { id: 'arabophone-n3', cours: 'Devenir arabophone', titre: 'Niveau 3', lecons: [
    ['arabophone-n3-t1', '1. La Famille', 'devenir-arabophone/parties/thematique-1-la-famille/'],
    ['arabophone-n3-t2', '2. Le Salon', 'devenir-arabophone/parties/thematique-2-le-salon/'],
    ['arabophone-n3-t3', '3. La Cuisine', 'devenir-arabophone/parties/thematique-3-la-cuisine/'],
    ['arabophone-n3-t4', '4. La Chambre et la Salle de Bain', 'devenir-arabophone/parties/thematique-4-la-chambre-et-la-salle-de-bain/'],
    ['arabophone-n3-t5', '5. La Vie Quotidienne', 'devenir-arabophone/parties/thematique-5-la-vie-quotidienne/'],
    ['arabophone-n3-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n3-examen', 'Examen du niveau 3', 'devenir-arabophone/parties/examen-du-niveau-3-de-devenir-arabophone/'],
  ] },
  { id: 'arabophone-n4', cours: 'Devenir arabophone', titre: 'Niveau 4', lecons: [
    ['arabophone-n4-t1', '1. La Vie Maritale', 'devenir-arabophone/parties/thematique-1-la-vie-maritale/'],
    ['arabophone-n4-t2', '2. Les Amis', 'devenir-arabophone/parties/thematique-2-les-amis/'],
    ['arabophone-n4-t3', '3. Les Passions', 'devenir-arabophone/parties/thematique-3-les-passions/'],
    ['arabophone-n4-t4', '4. Le Sport', 'devenir-arabophone/parties/thematique-4-le-sport/'],
    ['arabophone-n4-t5', '5. Les Émotions', 'devenir-arabophone/parties/thematique-5-les-emotions/'],
    ['arabophone-n4-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n4-examen', 'Examen du niveau 4', 'devenir-arabophone/parties/examen-du-niveau-4-de-devenir-arabophone/'],
  ] },
  { id: 'arabophone-n5', cours: 'Devenir arabophone', titre: 'Niveau 5', lecons: [
    ['arabophone-n5-t1', '1. La Rue et la Circulation', 'devenir-arabophone/parties/thematique-1-la-rue-et-la-circulation/'],
    ['arabophone-n5-t2', '2. Les Moyens de Transports', 'devenir-arabophone/parties/thematique-2-les-moyens-de-transports/'],
    ['arabophone-n5-t3', '3. La Capitale', 'devenir-arabophone/parties/thematique-3-la-capitale/'],
    ['arabophone-n5-t4', '4. La Différence entre la Ville et la Campagne', 'devenir-arabophone/parties/thematique-4-la-difference-entre-la-ville-et-la-campagne/'],
    ['arabophone-n5-t5', '5. Le Climat et les Vêtements', 'devenir-arabophone/parties/thematique-5-le-climat-et-les-vetements/'],
    ['arabophone-n5-t6', '6. Le Marché', 'devenir-arabophone/parties/thematique-6-le-marche/'],
    ['arabophone-n5-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n5-examen', 'Examen du niveau 5', 'devenir-arabophone/'],
  ] },
  { id: 'arabophone-n6', cours: 'Devenir arabophone', titre: 'Niveau 6', lecons: [
    ['arabophone-n6-t1', '1. Les Boutiques', 'devenir-arabophone/parties/thematique-1-les-boutiques/'],
    ['arabophone-n6-t2', '2. La Mosquée', 'devenir-arabophone/parties/thematique-2-la-mosquee/'],
    ['arabophone-n6-t3', '3. La Bibliothèque', 'devenir-arabophone/parties/thematique-3-la-bibliotheque/'],
    ['arabophone-n6-t4', '4. Les Examens', 'devenir-arabophone/parties/thematique-4-les-examens/'],
    ['arabophone-n6-t5', '5. Les Vacances', 'devenir-arabophone/parties/thematique-5-les-vacances/'],
    ['arabophone-n6-t6', '6. L’Aéroport', 'devenir-arabophone/parties/thematique-6-laeroport/'],
    ['arabophone-n6-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n6-examen', 'Examen du niveau 6', 'devenir-arabophone/'],
  ] },
  { id: 'arabophone-n7', cours: 'Devenir arabophone', titre: 'Niveau 7', lecons: [
    ['arabophone-n7-t1', '1. L’Hôtel', 'devenir-arabophone/parties/thematique-1-lhotel/'],
    ['arabophone-n7-t2', '2. La Omra', 'devenir-arabophone/parties/thematique-2-la-omra/'],
    ['arabophone-n7-t3', '3. Le Restaurant', 'devenir-arabophone/parties/thematique-3-le-restaurant/'],
    ['arabophone-n7-t4', '4. Le Tourisme', 'devenir-arabophone/parties/thematique-4-le-tourisme/'],
    ['arabophone-n7-t5', '5. Le Zoo', 'devenir-arabophone/parties/thematique-5-le-zoo/'],
    ['arabophone-n7-t6', '6. La Recherche de Travail', 'devenir-arabophone/parties/thematique-6-la-recherche-de-travail/'],
    ['arabophone-n7-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n7-examen', 'Examen du niveau 7', 'devenir-arabophone/'],
  ] },
  { id: 'arabophone-n8', cours: 'Devenir arabophone', titre: 'Niveau 8', lecons: [
    ['arabophone-n8-t1', '1. La Banque', 'devenir-arabophone/parties/thematique-1-la-banque/'],
    ['arabophone-n8-t2', '2. Les Médias', 'devenir-arabophone/parties/thematique-2-les-medias/'],
    ['arabophone-n8-t3', '3. Le Travail', 'devenir-arabophone/parties/thematique-3-le-travail/'],
    ['arabophone-n8-t4', '4. La Technologie', 'devenir-arabophone/parties/thematique-4-la-technologie/'],
    ['arabophone-n8-t5', '5. L’Hôpital', 'devenir-arabophone/parties/thematique-5-lhopital/'],
    ['arabophone-n8-t6', '6. La Pharmacie', 'devenir-arabophone/parties/thematique-6-la-pharmacie/'],
    ['arabophone-n8-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n8-examen', 'Examen du niveau 8', 'devenir-arabophone/parties/examen-du-niveau-8-de-devenir-arabophone/'],
  ] },
  { id: 'arabophone-n9', cours: 'Devenir arabophone', titre: 'Niveau 9', lecons: [
    ['arabophone-n9-t1', '1. La Préservation du Temps', 'devenir-arabophone/parties/thematique-1-la-preservation-du-temps/'],
    ['arabophone-n9-t2', '2. L’Importance de la Langue Arabe', 'devenir-arabophone/parties/thematique-2-limportance-de-la-langue-arabe/'],
    ['arabophone-n9-t3', '3. Les Études en Privé', 'devenir-arabophone/parties/thematique-3-les-etudes-en-prive/'],
    ['arabophone-n9-t4', '4. Les Réseaux Sociaux', 'devenir-arabophone/parties/thematique-4-les-reseaux-sociaux/'],
    ['arabophone-n9-t5', '5. L’Enseignement', 'devenir-arabophone/parties/thematique-5-lenseignement/'],
    ['arabophone-n9-t6', '6. Conclusion', 'devenir-arabophone/parties/thematique-6-conclusion/'],
    ['arabophone-n9-recap', 'Récapitulatif et préparation pour l’examen', 'devenir-arabophone/'],
    ['arabophone-n9-examen', 'Examen du niveau 9', 'devenir-arabophone/parties/examen-du-niveau-9-de-devenir-arabophone/'],
  ] },
];

/* Cours en ligne → leçon de la méthode qui travaille la même chose (ordre de methode-data.js) */
const COURS_METHODE = {
  'lire-ecrire-c01': '1-1', 'lire-ecrire-c02': '1-3', 'lire-ecrire-c03': '2-1', // alphabet
  'lire-ecrire-c04': '1-1', 'lire-ecrire-c05': '1-1', // fatha
  'lire-ecrire-c06': '1-3', 'lire-ecrire-c07': '1-3', // kasra
  'lire-ecrire-c08': '1-4', 'lire-ecrire-c09': '1-4', // damma
  'lire-ecrire-c10': '1-5', 'lire-ecrire-c11': '1-5', // soukoun
  'lire-ecrire-c12': '1-9', 'lire-ecrire-c13': '1-9', // chadda
  'lire-ecrire-c14': '1-1', 'lire-ecrire-c15': '1-1', // allongement avec alif
  'lire-ecrire-c16': '1-3', 'lire-ecrire-c17': '1-3', // allongement avec ya
  'lire-ecrire-c18': '1-4', 'lire-ecrire-c19': '1-4', // allongement avec waw
  'lire-ecrire-c20': '3-2', 'lire-ecrire-c21': '3-2', 'lire-ecrire-c22': '3-2', 'lire-ecrire-c23': '3-2', 'lire-ecrire-c24': '3-2', 'lire-ecrire-c25': '3-2', // tanwin
  'arabophone-n1-t1': '1-2', 'arabophone-n1-t2': '1-6', 'arabophone-n1-t3': '4-3', // salutations, présentations, questions
  'arabophone-n3-t1': '2-3', // famille
};
