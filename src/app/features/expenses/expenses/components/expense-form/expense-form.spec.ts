/**
 * Fichier: src/app/features/expenses/expenses/components/expense-form/expense-form.spec.ts
 * Description: Tests unitaires pour le composant `expense-form`.
 * Remarques: Lister les cas de validation et d'émission d'événements.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseForm } from './expense-form';

describe('ExpenseForm', () => {
  let component: ExpenseForm;
  let fixture: ComponentFixture<ExpenseForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
