/**
 * Fichier: src/app/core/models/expense.model.ts
 * Description: Modèle `Expense` décrivant la structure des dépenses (champs, types).
 * Remarques: Documenter chaque propriété et valeurs attendues/format.
 */
export type ExpenseCategories = 
    | 'all'
    | 'food'
    | 'transport'
    | 'shopping'
    | 'health'
    | 'education'
    | 'other';

export interface ExpenseModel{
    id: string,
    title: string,
    amount: number,
    category: ExpenseCategories,
    date : Date
}