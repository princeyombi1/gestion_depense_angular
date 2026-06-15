/**
 * Fichier: src/app/core/services/expense.service.ts
 * Description: Service responsable de la gestion des dépenses (CRUD, filtrage, persistence).
 * Remarques: Documenter les méthodes publiques: `getExpenses()`, `addExpense()`, `removeExpense()`, etc.
 */
import { computed, effect, Injectable, signal } from "@angular/core";
import { ExpenseCategories, ExpenseModel } from "../models/expense.model";


@Injectable({
    providedIn: 'root'
})
export class ExpenseService{

    private readonly expensesSignal = signal<ExpenseModel[]>(this.loadFromLocalStorage());
    private readonly filterSignal = signal<ExpenseCategories>('all');

    readonly expenses = this.expensesSignal.asReadonly();
    readonly filter = this.filterSignal.asReadonly();

    private editingExpenseSignal = signal<ExpenseModel | null>(null);
    readonly editingExpense = this.editingExpenseSignal.asReadonly();
    startEditingExpense(expense: ExpenseModel):void{
        this.editingExpenseSignal.set(expense);
    }
    cancleEditingExpense(): void{
        this.editingExpenseSignal.set(null)
    }

    public filterExpenses = computed(()=>{
        const expenses = this.expensesSignal();
        const filterExpense = this.filterSignal();

        if(filterExpense === 'all'){
            return expenses
        }

        return expenses.filter(
            expenses => expenses.category === filterExpense
        )
    })

    setFilter(category: ExpenseCategories):void{
        this.filterSignal.set(category);
    }

    public expensesCount = computed(() =>
        this.filterExpenses().length
    );

    public highestExpense = computed(() => {
        const expenses = this.expensesSignal();

        if (!expenses.length) return 0;

        return Math.max(
            ...expenses.map(expense => expense.amount)
        );
    });

    public totalExpense = computed(() =>
        this.filterExpenses().reduce(
            (total, expense) => total + Number(expense.amount),
            0
        )
    );


    constructor() {
        effect(() => {
            try {
            localStorage.setItem(
                'expenses',
                JSON.stringify(this.expensesSignal())
            );
            } catch (error) {
            console.error(
                'Erreur lors de la sauvegarde',
                error
            );
            }
        });
    }

    /** 
     * CRUD
    */
   addExpense(expense: ExpenseModel): void{
    this.expensesSignal.update(expenses => [...expenses, expense]);
   }
   deleteExpense(id: string): void{
    this.expensesSignal.update(
        expenses => expenses.filter(expense => expense.id !== id)
    )
   }
   updateExpense(expenseUpdated: ExpenseModel): void{
    this.expensesSignal.update(
        expenses => expenses.map(
            expense => expense.id === expenseUpdated.id ? expenseUpdated : expense
        )
    )

    this.cancleEditingExpense()
   }

    private loadFromLocalStorage(): ExpenseModel[] {
        try {
            const expensesData = localStorage.getItem('expenses');

            return expensesData
                ? JSON.parse(expensesData)
                : [];
        } catch {
            return [];
        }
    }
}