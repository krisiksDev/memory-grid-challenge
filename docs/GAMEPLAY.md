# Règles du jeu — GAMEPLAY.md

## Objectif

Mémoriser et reproduire des motifs de cases sur une grille.  
Le jeu devient progressivement plus difficile à chaque niveau réussi.

---

## Déroulement d'un niveau

### 1. Phase de mémorisation
- La grille affiche toutes les cases grises
- Un certain nombre de cases **s'allument en blanc simultanément**
- Elles restent visibles pendant quelques secondes (durée décroissante selon le niveau)
- Elles s'éteignent toutes en même temps

### 2. Phase de réponse
- Le joueur clique sur les cases qu'il pense faire partie du motif
- **L'ordre n'a pas d'importance**
- Les cases correctement cochées restent **gris clair** (validées)
- Une case incorrecte devient **rouge** pendant 0,6 seconde, puis disparaît
- Les cases correctes déjà cochées **restent en place** entre les erreurs

### 3. Fin de niveau
- **Succès** : toutes les bonnes cases trouvées → passage au niveau suivant
- **Échec des essais** : 3 erreurs cumulées → perte d'une vie, nouveau motif au même niveau

---

## Système de vies et d'essais

| Élément       | Valeur | Description                                          |
|---------------|--------|------------------------------------------------------|
| Vies totales  | 3      | Affichées par des ronds blancs en haut               |
| Essais/niveau | 3      | Affichés par des petits points (rouge = essai perdu) |

### Comportement en cas d'erreur

```
Erreur 1 ou 2 :
  → Case rouge 0,6s puis disparaît
  → Les cases déjà trouvées restent cochées
  → On continue sur le même motif
  → -1 essai affiché

Erreur 3 (dernier essai) :
  → Cases manquées révélées brièvement
  → -1 vie
  → Si vies > 0 : nouveau motif, essais remis à 3
  → Si vies = 0 : Game Over
```

---

## Progression de la difficulté

### Taille de la grille

| Niveaux | Grille |
|---------|--------|
| 1 – 2   | 3 × 3  |
| 3 – 5   | 4 × 4  |
| 6 – 9   | 5 × 5  |
| 10 +    | 6 × 6  |

### Nombre de cases allumées

Calculé par la formule : `min(2 + niveau × 0.8, 60% de la grille)`

| Niveau | Grille | Cases allumées |
|--------|--------|----------------|
| 1      | 3×3    | 2              |
| 2      | 3×3    | 3              |
| 3      | 4×4    | 4              |
| 5      | 4×4    | 6              |
| 7      | 5×5    | 7              |
| 10     | 6×6    | 10             |

### Temps d'affichage du motif

`max(400ms, 1200ms - niveau × 40ms)`

| Niveau | Durée  |
|--------|--------|
| 1      | 1200ms |
| 5      | 1000ms |
| 10     | 800ms  |
| 20     | 400ms  |

---

## Calcul du score

```
Points = niveau × cases_du_motif × 10 × essais_restants
```

Finir proprement (sans erreur) rapporte **3× plus de points** qu'avec 2 erreurs.

---

## Conditions de fin de partie

- **Game Over** : les 3 vies sont épuisées
- Le score final et le niveau atteint sont affichés dans le modal
- Le joueur peut relancer une nouvelle partie avec "Rejouer"
