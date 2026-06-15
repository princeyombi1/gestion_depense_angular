/**
 * Fichier: src/app/features/expenses/expenses/expenses.ts
 * Description: Composant ou module de la vue `expenses`. Orchestration des sous-composants (liste, filtres, formulaire).
 * Remarques: Décrire l'API du composant (inputs/outputs) et les événements émis.
 */
import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../../core/services/expense.service';
import { ExpenseForm } from "./components/expense-form/expense-form";
import { ExpenseItem } from "./components/expense-item/expense-item";
import { ExpenseCategories } from '../../../core/models/expense.model';

@Component({
  selector: 'app-expenses',
  imports: [ExpenseForm, ExpenseItem],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css',
})
export class Expenses {

  protected expensesService = inject(ExpenseService);

  categories: ExpenseCategories[] = [
  'all',
  'food',
  'transport',
  'shopping',
  'education',
  'other'
];
}
