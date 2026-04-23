# Architecture technique — ARCHITECTURE.md

## Vue d'ensemble

Le jeu est une application **HTML/CSS/JS vanilla** sans framework ni dépendance externe.  
Le code est découpé en modules à responsabilité unique, chargés dans l'ordre dans `index.html`.

---

## Ordre de chargement des scripts

```html
<script src="js/config.js"></script>   <!-- 1. Constantes -->
<script src="js/utils.js"></script>    <!-- 2. Fonctions pures -->
<script src="js/state.js"></script>    <!-- 3. État global -->
<script src="js/ui.js"></script>       <!-- 4. DOM / affichage -->
<script src="js/grid.js"></script>     <!-- 5. Grille -->
<script src="js/game.js"></script>     <!-- 6. Logique du jeu -->
<script src="js/main.js"></script>     <!-- 7. Initialisation -->
```

Chaque fichier peut utiliser les fonctions des fichiers chargés avant lui.

---

## Description des modules JS

### config.js
Toutes les valeurs numériques et de configuration en un seul endroit.  
Modifier ici suffit pour changer la difficulté, les durées, les couleurs, etc.

```
CONFIG.MAX_LIVES         → nombre de vies
CONFIG.MAX_ATTEMPTS      → essais par niveau
CONFIG.SHOW_TIME_BASE    → durée d'affichage du motif (ms)
CONFIG.DIFFICULTIES[]    → paliers de difficulté avec labels et gradients CSS
...
```

---

### utils.js
Fonctions pures (pas d'accès au DOM, pas d'état global).

| Fonction              | Rôle                                              |
|-----------------------|---------------------------------------------------|
| `sleep(ms)`           | Promesse de délai (utilisée avec async/await)     |
| `shuffle(arr)`        | Mélange Fisher-Yates en place                     |
| `generatePattern()`   | Génère les indices aléatoires du motif            |
| `getGridSize(level)`  | Taille de grille pour un niveau                   |
| `getLitCount()`       | Nombre de cases allumées pour un niveau           |
| `getShowTime(level)`  | Durée d'affichage du motif                        |
| `getDifficulty(level)`| Objet de difficulté (label, gradient)             |
| `calcScore()`         | Calcul des points gagnés                          |
| `getCellPixelSize()`  | Taille en px d'une cellule selon la grille        |

---

### state.js
Objet `State` unique contenant tout l'état de la partie en cours.

```js
State = {
  level, score, lives, attemptsLeft,
  gridSize, pattern, userInput,
  phase,            // 'idle' | 'showing' | 'input' | 'feedback'
  processingError   // verrou anti-double-clic pendant animation erreur
}
```

`resetState()` remet toutes les valeurs à zéro pour une nouvelle partie.

---

### ui.js
Mises à jour du DOM uniquement — aucune logique de jeu.

| Fonction              | Rôle                                              |
|-----------------------|---------------------------------------------------|
| `renderTopBar()`      | Niveau, score, fond, badge de difficulté          |
| `renderHearts()`      | Cœurs de vie (plein / vide)                       |
| `renderAttempts()`    | Points d'essais (blanc / rouge)                   |
| `setMessage()`        | Message d'état + classe CSS good/bad/info         |
| `renderProgress()`    | Points de progression (cases trouvées)            |
| `showModal()`         | Affiche le modal Game Over                        |
| `hideModal()`         | Cache le modal                                    |
| `hideStartButton()`   | Cache le bouton Démarrer                          |

---

### grid.js
Construction de la grille et manipulation CSS des cellules.

| Fonction              | Rôle                                              |
|-----------------------|---------------------------------------------------|
| `buildGrid(size)`     | (Re)construit la grille dans le DOM               |
| `getCells()`          | Retourne toutes les cellules                      |
| `resetCells()`        | Remet toutes les cellules en état neutre           |
| `enableCells()`       | Active les cellules non encore cochées            |
| `disableAllCells()`   | Bloque tous les clics                             |
| `lightUpCells()`      | Allume les cases du motif (`.lit`)                |
| `lightDownCells()`    | Éteint les cases du motif                         |
| `revealPattern()`     | Montre les cases manquées après échec             |
| `markAllCorrect()`    | Met toutes les cases en `.correct` (succès)       |

---

### game.js
Logique des phases du jeu. Utilise `async/await` pour séquencer les animations.

#### Flux principal

```
startGame()
  └─► showPattern(pattern)
        └─► [joueur clique]
              ├─ bonne case  → handleCorrectCell()
              │                  └─ toutes trouvées → handleSuccess()
              │                                          └─► showPattern() [niveau suivant]
              └─ mauvaise    → handleWrongCell()
                                 ├─ essais restants → continue sur même motif
                                 └─ plus d'essais   → -1 vie
                                                       ├─ vies restantes → showPattern() [nouveau motif]
                                                       └─ game over      → showModal()
```

#### Verrou `processingError`
Empêche les clics multiples pendant l'animation d'une erreur (case rouge de 600ms).  
Remis à `false` une fois la case retirée et les clics réactivés.

---

### main.js
Point d'entrée minimal. Attend `DOMContentLoaded` pour attacher les écouteurs d'événements et initialiser l'affichage.

---

## CSS — Organisation

| Fichier       | Contenu                                            |
|---------------|----------------------------------------------------|
| `reset.css`   | Normalisation cross-navigateur                     |
| `theme.css`   | Variables CSS (`--cell-default-bg`, etc.), classes `.bg-*` |
| `layout.css`  | Flexbox principal, cartes stats, modal             |
| `grid.css`    | Grille CSS, états `.lit` `.wrong` `.correct`, animations |
| `ui.css`      | Media queries responsive, scrollbar, user-select   |

---

## Modifier le jeu

### Changer la difficulté
Tout se passe dans `js/config.js` :
- `SHOW_TIME_BASE / SHOW_TIME_STEP` → vitesse d'affichage du motif
- `LIT_BASE / LIT_MULTIPLIER` → nombre de cases allumées
- `GRID_SIZES` → paliers de taille de grille
- `MAX_ATTEMPTS / MAX_LIVES` → vies et essais

### Ajouter un palier de difficulté
Dans `CONFIG.DIFFICULTIES`, ajouter un objet `{ label, minLevel, maxLevel, bgGradient }`.  
La couleur s'applique automatiquement via `getDifficulty()` → `renderTopBar()`.

### Changer les couleurs des cellules
Modifier les variables dans `css/theme.css` (section `:root`).
