# Gestion-depense-perso — Présentation du projet

## Objectif
Ce projet est une application web légère pour suivre des dépenses personnelles. Il permet d'ajouter, modifier, supprimer et filtrer des dépenses, ainsi que de voir des statistiques (total, dépense la plus élevée, nombre d'items).

## Fonctionnalités principales
- Ajouter une dépense (titre, montant, catégorie, date automatique).
- Modifier une dépense existante via le formulaire.
- Supprimer une dépense.
- Filtrer les dépenses par catégorie (ex: `food`, `transport`, `shopping`, `education`, `other`) ou afficher `all`.
- Calculs agrégés:
  - `totalExpense`: total des dépenses visibles selon le filtre.
  - `highestExpense`: montant le plus élevé parmi les dépenses.
  - `expensesCount`: nombre d'éléments filtrés.
- Persistance locale: les dépenses sont sauvegardées dans `localStorage`.

## Structure du projet (principaux fichiers)
- `src/main.ts` — Point d'entrée; bootstrap de l'application.
- `src/app/app.ts` — Composant racine de l'application.
- `src/app/app.routes.ts` — Définition des routes (actuellement vide).
- `src/app/core/models/expense.model.ts` — Modèle `ExpenseModel` et `ExpenseCategories`.
- `src/app/core/services/expense.service.ts` — Service principal: logique métier, état réactif, CRUD, persistance.
- `src/app/features/expenses/expenses/expenses.ts` — Composant de la page dépenses; agrège les sous-composants.
- `src/app/features/expenses/expenses/components/expense-form/expense-form.ts` — Formulaire d'ajout / modification.
- `src/app/features/expenses/expenses/components/expense-item/expense-item.ts` — Composant pour afficher une dépense.
- `src/app/features/expenses/expenses/components/expense-filters/expense-filters.ts` — Composant de filtres (contrôles UI).

## Flux de données et architecture
- Le `ExpenseService` expose des `signals` et des `computed` qui maintiennent l'état applicatif:
  - `expenses`: liste des dépenses
  - `filter`: catégorie courante
  - `editingExpense`: dépense actuellement en édition
- Les composants injectent `ExpenseService` et lisent/écrivent l'état via les méthodes publiques (`addExpense`, `updateExpense`, `deleteExpense`, `setFilter`, `startEditingExpense`).
- Les données sont sérialisées dans `localStorage` automatiquement via un `effect` dans le service.

## Comment lancer le projet (développement)
1. Installer les dépendances:

```bash
npm install
```

2. Lancer le serveur de développement:

```bash
npm start
```

3. Ouvrir `http://localhost:4200` (ou le port configuré) dans le navigateur.

> Remarque: Le projet utilise Tailwind/DaisyUI (`src/styles.css`) — vérifier la configuration si les styles ne s'appliquent pas.

## Tests
- Les fichiers de test unitaires se trouvent à côté des composants (`*.spec.ts`).
- Exécuter les tests via:

```bash
npm test
```

## Points d'attention / suggestions
- `app.routes.ts` est actuellement vide; si des pages additionnelles sont prévues, ajouter des routes.
- La validation du formulaire est basique; ajouter des messages d'erreur utilisateur pour une meilleure UX.
- Actuellement la persistance utilise `localStorage`; pour multi-appareils, prévoir une API de backend.
- Ajouter des tests E2E si nécessaire pour couvrir les scénarios critiques (ajout, modification, suppression).

## Fichiers utiles
- `src/PROJECT_COMMENTS_FR.md` — Contient les suggestions de commentaires générés automatiquement pour chaque fichier.

---

Si vous voulez, je peux:
- Mettre ce contenu dans `README.md` à la racine (remplacer ou fusionner),
- Générer une version anglaise, ou
- Ajouter une section "API" ou des exemples d'utilisation.
