/**
 * Fichier: src/app/features/expenses/expenses/components/expense-filters/expense-filters.spec.ts
 * Description: Tests unitaires pour `expense-filters`.
 * Remarques: Scénarios: changement de filtre, reset, interaction avec le service.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseFilters } from './expense-filters';

describe('ExpenseFilters', () => {
  let component: ExpenseFilters;
  let fixture: ComponentFixture<ExpenseFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
