/* =============================================
   config.js — Constantes et configuration du jeu
   ============================================= */

const CONFIG = {

  /* --- Règles de jeu --- */
  MAX_LIVES:       3,   // Nombre de vies au départ
  MAX_ATTEMPTS:    3,   // Essais autorisés par niveau avant de perdre une vie

  /* --- Durées (ms) --- */
  SHOW_TIME_BASE:  1200, // Temps d'affichage du motif au niveau 1
  SHOW_TIME_MIN:   400,  // Temps minimum d'affichage (niveaux élevés)
  SHOW_TIME_STEP:  40,   // Réduction par niveau
  WRONG_FREEZE:    600,  // Durée d'affichage de la case rouge avant de continuer
  FEEDBACK_DELAY:  900,  // Pause après succès avant niveau suivant
  GAMEOVER_DELAY:  1500, // Pause avant game over après épuisement des essais
  PRE_SHOW_DELAY:  400,  // Pause avant d'allumer les cases
  POST_SHOW_DELAY: 300,  // Pause après extinction des cases

  /* --- Taille de grille selon le niveau --- */
  // [ { minLevel, size } ] — premier match gagnant (ordre décroissant)
  GRID_SIZES: [
    { minLevel: 10, size: 6 },
    { minLevel: 6,  size: 5 },
    { minLevel: 3,  size: 4 },
    { minLevel: 1,  size: 3 },
  ],

  /* --- Nombre de cases allumées selon le niveau --- */
  LIT_BASE:        2,    // Base de cases allumées
  LIT_MULTIPLIER:  0.8,  // Facteur d'augmentation par niveau
  LIT_MAX_RATIO:   0.6,  // Maximum : 60% de la grille

  /* --- Difficulté : paliers de niveau et couleurs de fond --- */
  DIFFICULTIES: [
    {
      label:    'Facile',
      minLevel: 1,
      maxLevel: 3,
      bgClass:  'bg-easy',
      bgGradient: 'linear-gradient(160deg, #1a3d1a 0%, #2d6e2d 50%, #3a8c3a 100%)',
    },
    {
      label:    'Commun',
      minLevel: 4,
      maxLevel: 6,
      bgClass:  'bg-common',
      bgGradient: 'linear-gradient(160deg, #1a2a3d 0%, #2d4e6e 50%, #2a5c8c 100%)',
    },
    {
      label:    'Difficile',
      minLevel: 7,
      maxLevel: 8,
      bgClass:  'bg-hard',
      bgGradient: 'linear-gradient(160deg, #3d3a1a 0%, #6e6420 50%, #8c7c2a 100%)',
    },
    {
      label:    'Très difficile',
      minLevel: 9,
      maxLevel: 12,
      bgClass:  'bg-vhard',
      bgGradient: 'linear-gradient(160deg, #3d2a1a 0%, #6e4a20 50%, #8c5e2a 100%)',
    },
    {
      label:    'Hardcore',
      minLevel: 13,
      maxLevel: Infinity,
      bgClass:  'bg-hardcore',
      bgGradient: 'linear-gradient(160deg, #3d1a1a 0%, #6e2020 50%, #8c2a2a 100%)',
    },
  ],

  /* --- Score --- */
  // Points = niveau × cases_du_motif × SCORE_BASE × essais_restants
  SCORE_BASE: 10,
};
