/**
 * Fichier: src/app/features/expenses/expenses/components/expense-item/expense-item.ts
 * Description: Composant représentant une ligne/élément de dépense dans la liste.
 * Remarques: Documenter les inputs, événements (edit/delete) et format d'affichage.
 */
import { Component, inject, Input } from '@angular/core';
import { ExpenseService } from '../../../../../core/services/expense.service';
import { ExpenseModel } from '../../../../../core/models/expense.model';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-expense-item',
  imports: [
    DatePipe,
    UpperCasePipe
  ],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css',
})
export class ExpenseItem {
  @Input({required: true}) expense! : ExpenseModel
  private expenseService = inject(ExpenseService);

  deleteExpense(id: string){
    this.expenseService.deleteExpense(id)
  }

  editingExpense(expense: ExpenseModel){
    this.expenseService.startEditingExpense(expense)
  }

}
