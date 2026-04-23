# Memory Grid Game

Jeu de mémoire visuelle inspiré du défi "How Sharp Is a Pro Gamer's Memory?" de LoL Esports.  
Le joueur doit mémoriser un motif de cases qui s'allument simultanément, puis les retrouver.

---

## Lancer le jeu

Aucune installation requise. Ouvre simplement `index.html` dans un navigateur moderne.

```
memory-game/
└── index.html   ← double-clic ou glisser dans le navigateur
```

> Le jeu fonctionne entièrement en local, sans serveur ni connexion internet.

---

## Structure du projet

```
memory-game/
├── index.html          Point d'entrée HTML
│
├── css/
│   ├── reset.css       Réinitialisation des styles navigateur
│   ├── theme.css       Variables CSS et couleurs par difficulté
│   ├── layout.css      Mise en page, stats, modal
│   ├── grid.css        Grille de jeu et états des cellules
│   └── ui.css          Responsive mobile et ajustements fins
│
├── js/
│   ├── config.js       Toutes les constantes et paramètres du jeu
│   ├── utils.js        Fonctions pures (sleep, shuffle, calculs)
│   ├── state.js        État global de la partie
│   ├── ui.js           Mises à jour du DOM (affichage)
│   ├── grid.js         Construction et manipulation de la grille
│   ├── game.js         Logique principale (phases du jeu)
│   └── main.js         Point d'entrée, écouteurs d'événements
│
└── docs/
    ├── README.md        Ce fichier
    ├── GAMEPLAY.md      Règles détaillées du jeu
    └── ARCHITECTURE.md  Explication technique de la structure
```

---

## Règles rapides

1. Un motif de cases s'allume simultanément pendant quelques secondes
2. Mémorise les positions, puis clique dessus dans n'importe quel ordre
3. Tu as **3 essais** par niveau — chaque erreur consume un essai
4. Si tu épuises les 3 essais, tu perds **1 vie** et le niveau recommence
5. Réussir un niveau = passer au suivant (grille plus grande, plus de cases)

---

## Niveaux de difficulté

| Niveaux | Difficulté    | Fond      |
|---------|---------------|-----------|
| 1 – 3   | Facile        | Vert      |
| 4 – 6   | Commun        | Bleu      |
| 7 – 8   | Difficile     | Jaune/Or  |
| 9 – 12  | Très difficile| Orange    |
| 13 +    | Hardcore      | Rouge     |

---

## Compatibilité navigateurs

| Navigateur | Support |
|------------|---------|
| Chrome 90+ | ✅      |
| Firefox 88+| ✅      |
| Safari 14+ | ✅      |
| Edge 90+   | ✅      |

Utilise uniquement du HTML/CSS/JS vanilla — aucune dépendance externe.
