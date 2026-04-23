/* =============================================
   grid.js — Construction et manipulation de la grille DOM
   ============================================= */

const gridEl = document.getElementById('grid-container');

/**
 * (Re)construit la grille dans le DOM.
 * Supprime les cellules existantes et en crée size×size nouvelles.
 * @param {number} size  Côté de la grille (ex: 3 → grille 3×3)
 */
function buildGrid(size) {
  gridEl.innerHTML = '';
  const cellPx = getCellPixelSize(size);

  gridEl.style.gridTemplateColumns = `repeat(${size}, ${cellPx}px)`;

  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement('div');
    cell.className    = 'cell disabled';
    cell.style.width  = cellPx + 'px';
    cell.style.height = cellPx + 'px';
    cell.dataset.idx  = i;
    cell.addEventListener('click', onCellClick);
    gridEl.appendChild(cell);
  }
}

/**
 * Retourne toutes les cellules actuellement dans la grille.
 * @returns {HTMLElement[]}
 */
function getCells() {
  return Array.from(gridEl.querySelectorAll('.cell'));
}

/**
 * Remet toutes les cellules en état neutre + désactivé.
 */
function resetCells() {
  getCells().forEach(c => { c.className = 'cell disabled'; });
}

/**
 * Active les cellules (rend le clic possible) sauf celles déjà sélectionnées.
 */
function enableCells() {
  getCells().forEach(c => {
    if (!c.classList.contains('user-selected')) {
      c.classList.remove('disabled');
    }
  });
}

/**
 * Désactive toutes les cellules (bloque les clics).
 */
function disableAllCells() {
  getCells().forEach(c => c.classList.add('disabled'));
}

/**
 * Allume les cellules du motif (état .lit).
 * @param {number[]} pattern
 */
function lightUpCells(pattern) {
  const cells = getCells();
  pattern.forEach(i => cells[i].classList.add('lit'));
}

/**
 * Éteint les cellules du motif (retire .lit).
 * @param {number[]} pattern
 */
function lightDownCells(pattern) {
  const cells = getCells();
  pattern.forEach(i => cells[i].classList.remove('lit'));
}

/**
 * Marque les cases non trouvées comme .missed et les trouvées comme .correct.
 * Utilisé après épuisement des essais.
 * @param {number[]} pattern
 * @param {number[]} userInput
 */
function revealPattern(pattern, userInput) {
  const cells = getCells();
  pattern.forEach(i => {
    if (userInput.includes(i)) {
      cells[i].className = 'cell disabled correct';
    } else {
      cells[i].classList.add('missed');
    }
  });
}

/**
 * Marque toutes les cases du motif comme .correct (succès).
 * @param {number[]} pattern
 */
function markAllCorrect(pattern) {
  const cells = getCells();
  pattern.forEach(i => { cells[i].className = 'cell disabled correct'; });
}
