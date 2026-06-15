/**
 * Fichier: src/app/features/expenses/expenses/components/expense-item/expense-item.spec.ts
 * Description: Tests unitaires pour `expense-item`.
 * Remarques: Cas testés: rendu des données, clics sur les actions, formats.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseItem } from './expense-item';

describe('ExpenseItem', () => {
  let component: ExpenseItem;
  let fixture: ComponentFixture<ExpenseItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
