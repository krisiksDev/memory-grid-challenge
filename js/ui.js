/* =============================================
   ui.js — Mises à jour du DOM (affichage uniquement)
   ============================================= */

/* --- Sélecteurs DOM (cachés une seule fois) --- */
const DOM = {
  gameWrap:    document.getElementById('game-wrap'),
  levelBadge:  document.getElementById('level-badge'),
  levelVal:    document.getElementById('level-val'),
  scoreVal:    document.getElementById('score-val'),
  message:     document.getElementById('message'),
  progressWrap:document.getElementById('progress-wrap'),
  actionBtn:   document.getElementById('action-btn'),
  overlay:     document.getElementById('overlay'),
  modalTitle:  document.getElementById('modal-title'),
  modalDesc:   document.getElementById('modal-desc'),
  hearts:      [
    document.getElementById('h1'),
    document.getElementById('h2'),
    document.getElementById('h3'),
  ],
  attempts:    [
    document.getElementById('a1'),
    document.getElementById('a2'),
    document.getElementById('a3'),
  ],
};

/* ---- Fonctions d'affichage ---- */

/**
 * Met à jour toute la barre du haut + fond de page.
 */
function renderTopBar() {
  DOM.levelVal.textContent = State.level;
  DOM.scoreVal.textContent = State.score;

  const diff = getDifficulty(State.level);
  DOM.levelBadge.textContent      = diff.label;
  DOM.gameWrap.style.background   = diff.bgGradient;

  renderHearts();
  renderAttempts();
}

/**
 * Met à jour les cœurs de vie.
 */
function renderHearts() {
  DOM.hearts.forEach((el, i) => {
    el.className = 'heart' + (i < State.lives ? '' : ' dead');
  });
}

/**
 * Met à jour les points d'essais.
 */
function renderAttempts() {
  const used = CONFIG.MAX_ATTEMPTS - State.attemptsLeft;
  DOM.attempts.forEach((el, i) => {
    el.className = 'attempt-dot' + (i < used ? ' used' : '');
  });
}

/**
 * Affiche un message d'état sous la grille.
 * @param {string} text
 * @param {'good'|'bad'|'info'|''} type
 */
function setMessage(text, type = '') {
  DOM.message.textContent = text;
  DOM.message.className   = type;
}

/**
 * Reconstruit les points de progression (cases trouvées / total).
 * @param {number} found
 * @param {number} total
 */
function renderProgress(found, total) {
  DOM.progressWrap.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'prog-dot' + (i < found ? ' filled' : '');
    DOM.progressWrap.appendChild(dot);
  }
}

/**
 * Affiche le modal Game Over.
 */
function showModal() {
  DOM.modalTitle.textContent = 'Game Over';
  DOM.modalDesc.textContent  = `Niveau ${State.level} — ${State.score} points`;
  DOM.overlay.classList.remove('hidden');
}

/**
 * Cache le modal.
 */
function hideModal() {
  DOM.overlay.classList.add('hidden');
}

/**
 * Cache le bouton Démarrer (utilisé une seule fois au lancement).
 */
function hideStartButton() {
  DOM.actionBtn.style.display = 'none';
}
