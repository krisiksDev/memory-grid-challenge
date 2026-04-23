/* =============================================
   utils.js — Fonctions utilitaires pures
   ============================================= */

/**
 * Attend un certain nombre de millisecondes.
 * @param {number} ms
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Mélange un tableau en place (algorithme Fisher-Yates).
 * @param {Array} arr
 * @returns {Array} Le même tableau mélangé
 */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Génère un motif aléatoire : indices des cases à allumer.
 * @param {number} gridSize  Côté de la grille (ex: 3 pour 3×3)
 * @param {number} litCount  Nombre de cases à allumer
 * @returns {number[]}
 */
function generatePattern(gridSize, litCount) {
  const all = Array.from({ length: gridSize * gridSize }, (_, i) => i);
  return shuffle(all).slice(0, litCount);
}

/**
 * Retourne la taille de grille appropriée pour un niveau donné.
 * @param {number} level
 * @returns {number}
 */
function getGridSize(level) {
  for (const { minLevel, size } of CONFIG.GRID_SIZES) {
    if (level >= minLevel) return size;
  }
  return 3;
}

/**
 * Retourne le nombre de cases allumées pour un niveau et une taille de grille.
 * @param {number} level
 * @param {number} gridSize
 * @returns {number}
 */
function getLitCount(level, gridSize) {
  const total = gridSize * gridSize;
  const base  = CONFIG.LIT_BASE + Math.floor(level * CONFIG.LIT_MULTIPLIER);
  return Math.min(base, Math.floor(total * CONFIG.LIT_MAX_RATIO));
}

/**
 * Retourne la durée d'affichage du motif pour un niveau donné.
 * @param {number} level
 * @returns {number} durée en ms
 */
function getShowTime(level) {
  return Math.max(
    CONFIG.SHOW_TIME_MIN,
    CONFIG.SHOW_TIME_BASE - level * CONFIG.SHOW_TIME_STEP
  );
}

/**
 * Retourne l'objet de difficulté correspondant à un niveau.
 * @param {number} level
 * @returns {object}
 */
function getDifficulty(level) {
  return (
    CONFIG.DIFFICULTIES.find(d => level >= d.minLevel && level <= d.maxLevel)
    || CONFIG.DIFFICULTIES[CONFIG.DIFFICULTIES.length - 1]
  );
}

/**
 * Calcule le score gagné pour un niveau réussi.
 * @param {number} level
 * @param {number} patternLength
 * @param {number} attemptsLeft
 * @returns {number}
 */
function calcScore(level, patternLength, attemptsLeft) {
  return level * patternLength * CONFIG.SCORE_BASE * attemptsLeft;
}

/**
 * Calcule la taille en pixels d'une cellule selon la taille de grille.
 * @param {number} gridSize
 * @returns {number}
 */
function getCellPixelSize(gridSize) {
  const maxWidth = Math.min(320, window.innerWidth - 40);
  return Math.floor((maxWidth - (gridSize - 1) * 7) / gridSize);
}
