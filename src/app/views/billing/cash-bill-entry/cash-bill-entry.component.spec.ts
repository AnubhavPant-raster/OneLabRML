import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CashBillEntryComponent } from './cash-bill-entry.component';

describe('CashBillEntryComponent', () => {
  let component: CashBillEntryComponent;
  let fixture: ComponentFixture<CashBillEntryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CashBillEntryComponent]
    });
    fixture = TestBed.createComponent(CashBillEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
