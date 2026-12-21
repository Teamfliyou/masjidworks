/* ==========================================================================
   MasjidWorks — FICHIER DE CONFIGURATION
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour faire vivre le site :
   - ajouter / retirer un projet          → tableau `projets`
   - mettre le lien de Qalamio ou d'Amana → champ `url` du projet
   - ajouter une mosquée test             → tableau `mosqueesTest`
   - adresse de contact                   → `contactEmail`
   Aucune compilation : on enregistre, on recharge la page, c'est fait.
   ========================================================================== */

window.MASJIDWORKS = {
  nom: 'MasjidWorks',
  slogan: 'Les outils libres des mosquées',

  // ⚠️ À remplir : l'adresse qui reçoit les demandes du formulaire.
  // Tant qu'elle est vide, le formulaire propose de copier le message.
  contactEmail: '',

  // Lien vers l'organisation GitHub / GitLab (laisser vide si pas encore prêt)
  codeSource: '',

  // Nombre total de places pour la phase de test (pilote compris)
  placesTest: 5,

  // Mosquées test : la première est la mosquée pilote.
  // Pour en ajouter une : copier un bloc { ... } et changer les valeurs.
  mosqueesTest: [
    {
      nom: 'Mosquée de Saint-Omer',
      ville: 'Saint-Omer · Pas-de-Calais',
      initiales: 'SO',
      role: 'Pilote',
      // Mettre le chemin du logo quand il est prêt, ex. 'assets/img/logo-saint-omer.png'
      logo: 'assets/img/logo-saint-omer.png'
    }
  ],

  /* ------------------------------------------------------------------------
     PROJETS
     statut : 'disponible' | 'test' | 'preparation' | 'idee'
     url    : lien vers l'outil. Vide = bouton « Bientôt disponible ».
     source : lien vers le code source (facultatif).
     icone  : clock | book | building | heart | users | calendar | megaphone | box
     ------------------------------------------------------------------------ */
  projets: [
    {
      id: 'mawaqit',
      nom: 'MAWAQIT',
      categorie: 'Horaires de prière',
      statut: 'disponible',
      couleur: '#0E5A47',
      icone: 'clock',
      description: 'Les horaires de prière et d’iqama fixés par la mosquée, sur l’écran de la salle de prière et dans l’application des fidèles.',
      points: ['Horaires de prière et d’iqama', 'Annonces et événements', 'Application mobile pour les fidèles'],
      url: 'https://mawaqit.net',
      source: ''
    },
    {
      id: 'qalamio',
      nom: 'Qalamio',
      categorie: 'Services scolaires',
      statut: 'test',
      couleur: '#B8862F',
      icone: 'book',
      description: 'La gestion de l’école de la mosquée, au même endroit pour toute l’équipe pédagogique.',
      points: ['Inscriptions et élèves', 'Classes et enseignants', 'Suivi des élèves'],
      url: 'https://6ptgsk2ebhbaphaymroolwey.91.134.138.16.sslip.io',  // vitrine Qalamio (adresse provisoire Coolify)
      source: ''
    },
    {
      id: 'amana',
      nom: 'Amana',
      categorie: 'Gestion de la mosquée',
      statut: 'test',
      couleur: '#14231E',
      icone: 'building',
      description: 'L’administration de l’association, pour un bureau mieux organisé et des comptes plus clairs.',
      points: ['Comptabilité', 'Réunions', 'Secrétariat'],
      url: 'https://t7daqr0lcs7nuiihhg4lrosx.91.134.138.16.sslip.io',  // vitrine Amana (adresse provisoire Coolify)
      source: ''
    },

    /* --- Projets en préparation / à l'étude -------------------------------
       Exemples à adapter : renommez, supprimez ou ajoutez selon vos vrais projets. */
    {
      id: 'dons',
      nom: 'Dons & collectes',
      categorie: 'Finances',
      statut: 'preparation',
      couleur: '#7A4E8C',
      icone: 'heart',
      description: 'Suivre les collectes et les projets de la mosquée, avec des reçus clairs pour les donateurs.',
      points: ['Campagnes de collecte', 'Reçus pour les donateurs', 'Suivi en toute transparence'],
      url: '',
      source: ''
    },
    {
      id: 'benevoles',
      nom: 'Bénévoles',
      categorie: 'Organisation',
      statut: 'idee',
      couleur: '#2F6E8C',
      icone: 'users',
      description: 'Organiser les équipes de bénévoles : plannings, nettoyage, accueil, ramadan, événements.',
      points: ['Plannings partagés', 'Rappels automatiques', 'Équipes par mission'],
      url: '',
      source: ''
    },
    {
      id: 'evenements',
      nom: 'Événements',
      categorie: 'Vie de la communauté',
      statut: 'idee',
      couleur: '#A4513A',
      icone: 'calendar',
      description: 'Conférences, iftars, sorties : inscriptions, places limitées et communication aux fidèles.',
      points: ['Inscriptions en ligne', 'Gestion des places', 'Liste des participants'],
      url: '',
      source: ''
    }
  ]
};
