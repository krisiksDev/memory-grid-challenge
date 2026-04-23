/* =============================================
   state.js — État global du jeu
   ============================================= */

/**
 * État courant de la partie.
 * Modifié directement par game.js.
 */
const State = {
  level:         1,      // Niveau actuel
  score:         0,      // Score cumulé
  lives:         CONFIG.MAX_LIVES,
  attemptsLeft:  CONFIG.MAX_ATTEMPTS,
  gridSize:      3,      // Taille actuelle de la grille (côté)
  pattern:       [],     // Indices des cases à trouver
  userInput:     [],     // Indices des cases cochées correctement par le joueur
  phase:         'idle', // 'idle' | 'showing' | 'input' | 'feedback'
  processingError: false // Verrou pendant l'animation d'erreur
};

/**
 * Réinitialise l'état pour une nouvelle partie.
 */
function resetState() {
  State.level          = 1;
  State.score          = 0;
  State.lives          = CONFIG.MAX_LIVES;
  State.attemptsLeft   = CONFIG.MAX_ATTEMPTS;
  State.gridSize       = getGridSize(1);
  State.pattern        = [];
  State.userInput      = [];
  State.phase          = 'idle';
  State.processingError = false;
}
