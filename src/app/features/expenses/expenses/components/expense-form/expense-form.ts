/**
 * Fichier: src/app/features/expenses/expenses/components/expense-form/expense-form.ts
 * Description: Composant formulaire pour ajouter/modifier une dépense.
 * Remarques: Documenter les `@Input()` et `@Output()` ainsi que la validation du formulaire.
 */
import { ExpenseCategories } from './../../../../../core/models/expense.model';
import { Component, effect, inject } from '@angular/core';
import { ExpenseService } from '../../../../../core/services/expense.service';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-form',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm {
  private formBuilder = inject(FormBuilder)
  protected expenseService = inject(ExpenseService);

  constructor(){
    effect(()=>{
      const expense = this.expenseService.editingExpense()
      if(!expense) return;

      this.form.patchValue({
        title: expense.title,
        amount: expense.amount,
        category: expense.category
      })
    })
  }

  form = this.formBuilder.group({
    title: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    category: ['food' as ExpenseCategories, Validators.required]
  })

  submit() {

  if (this.form.invalid) return;

  const editingExpense = this.expenseService.editingExpense();

  if (editingExpense) {

    this.expenseService.updateExpense({
      ...editingExpense,
      title: this.form.value.title!,
      amount: this.form.value.amount!,
      category: this.form.value.category!
    });

  } else {

    this.expenseService.addExpense({
      id: crypto.randomUUID(),
      title: this.form.value.title!,
      amount: this.form.value.amount!,
      category: this.form.value.category!,
      date: new Date()
    });

  }

  this.form.reset({
    title: '',
    amount: 0,
    category: 'food'
  });

}

}
