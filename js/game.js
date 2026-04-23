/* =============================================
   game.js — Logique principale du jeu
   ============================================= */

/* -----------------------------------------------
   PHASE 1 : Affichage du motif
   ----------------------------------------------- */

/**
 * Affiche le motif sur la grille, puis passe en phase de saisie.
 * Toutes les cases s'allument simultanément, restent visible un moment,
 * puis s'éteignent.
 *
 * @param {number[]} pattern  Indices des cases à allumer
 */
async function showPattern(pattern) {
  State.phase          = 'showing';
  State.processingError = false;

  resetCells();
  setMessage('Mémorise !', 'info');
  renderProgress(0, pattern.length);

  await sleep(CONFIG.PRE_SHOW_DELAY);
  lightUpCells(pattern);
  await sleep(getShowTime(State.level));
  lightDownCells(pattern);
  await sleep(CONFIG.POST_SHOW_DELAY);

  enableCells();
  State.phase      = 'input';
  State.userInput  = [];
  setMessage(`Retrouve les ${pattern.length} cases`, 'info');
}

/* -----------------------------------------------
   PHASE 2 : Saisie du joueur
   ----------------------------------------------- */

/**
 * Gestionnaire de clic sur une cellule.
 * Appelé depuis grid.js via l'écouteur d'événement.
 *
 * @param {MouseEvent} e
 */
function onCellClick(e) {
  if (State.phase !== 'input' || State.processingError) return;

  const idx = parseInt(e.currentTarget.dataset.idx);

  // Ignore les cases déjà cochées correctement
  if (State.userInput.includes(idx)) return;

  if (State.pattern.includes(idx)) {
    handleCorrectCell(idx);
  } else {
    handleWrongCell(idx);
  }
}

/**
 * Traite un clic sur une bonne case.
 * @param {number} idx
 */
function handleCorrectCell(idx) {
  State.userInput.push(idx);
  const cells = getCells();
  cells[idx].classList.add('user-selected');

  const found = State.userInput.filter(i => State.pattern.includes(i)).length;
  renderProgress(found, State.pattern.length);

  if (found === State.pattern.length) {
    handleSuccess();
  }
}

/**
 * Traite un clic sur une mauvaise case.
 * La case devient rouge, puis disparaît après WRONG_FREEZE ms.
 * Si c'était le dernier essai, perd une vie et recommence le niveau.
 *
 * @param {number} idx
 */
async function handleWrongCell(idx) {
  State.processingError = true;
  State.attemptsLeft--;
  renderAttempts();

  const cells = getCells();

  // Bloquer toutes les cases sauf les déjà correctes
  cells.forEach(c => {
    if (!c.classList.contains('user-selected')) c.classList.add('disabled');
  });
  cells[idx].classList.add('wrong');

  if (State.attemptsLeft <= 0) {
    // Plus d'essais : perte d'une vie
    State.lives--;
    renderTopBar();
    setMessage("Plus d'essais ! -1 vie", 'bad');
    revealPattern(State.pattern, State.userInput);

    await sleep(CONFIG.GAMEOVER_DELAY);

    if (State.lives <= 0) {
      showModal();
      return;
    }

    // Nouveau motif, réinitialiser les essais
    State.attemptsLeft = CONFIG.MAX_ATTEMPTS;
    State.pattern = generatePattern(State.gridSize, getLitCount(State.level, State.gridSize));
    await showPattern(State.pattern);

  } else {
    // Il reste des essais : la case rouge disparaît, on continue
    setMessage(`Raté ! Encore ${State.attemptsLeft} essai${State.attemptsLeft > 1 ? 's' : ''}`, 'bad');

    await sleep(CONFIG.WRONG_FREEZE);

    // Retirer l'état wrong et débloquer les cases non cochées
    cells[idx].classList.remove('wrong', 'disabled');
    cells.forEach(c => {
      if (!c.classList.contains('user-selected')) c.classList.remove('disabled');
    });

    setMessage(`Retrouve les ${State.pattern.length} cases`, 'info');
    State.processingError = false;
  }
}

/* -----------------------------------------------
   PHASE 3 : Succès / passage au niveau suivant
   ----------------------------------------------- */

/**
 * Gère la réussite du niveau.
 * Affiche les cases en vert, calcule le score, passe au niveau suivant.
 */
async function handleSuccess() {
  State.phase = 'feedback';
  disableAllCells();
  markAllCorrect(State.pattern);

  const pts = calcScore(State.level, State.pattern.length, State.attemptsLeft);
  State.score += pts;
  setMessage(`+${pts} pts`, 'good');

  const prevGridSize = State.gridSize;
  State.level++;
  State.attemptsLeft = CONFIG.MAX_ATTEMPTS;
  State.gridSize = getGridSize(State.level);

  renderTopBar();
  await sleep(CONFIG.FEEDBACK_DELAY);

  // Reconstruire la grille si elle change de taille
  if (State.gridSize !== prevGridSize) {
    buildGrid(State.gridSize);
  }

  State.pattern = generatePattern(State.gridSize, getLitCount(State.level, State.gridSize));
  await showPattern(State.pattern);
}

/* -----------------------------------------------
   Démarrage d'une partie
   ----------------------------------------------- */

/**
 * Initialise et démarre une nouvelle partie.
 */
async function startGame() {
  resetState();
  hideModal();
  hideStartButton();
  buildGrid(State.gridSize);
  renderTopBar();

  State.pattern = generatePattern(State.gridSize, getLitCount(State.level, State.gridSize));
  await showPattern(State.pattern);
}
