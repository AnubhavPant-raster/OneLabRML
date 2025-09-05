import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeItemDialogComponent } from './charge-item-dialog.component';

describe('ChargeItemDialogComponent', () => {
  let component: ChargeItemDialogComponent;
  let fixture: ComponentFixture<ChargeItemDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChargeItemDialogComponent]
    });
    fixture = TestBed.createComponent(ChargeItemDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
