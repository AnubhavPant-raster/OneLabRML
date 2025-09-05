import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBillSequenceComponent } from './add-bill-sequence.component';

describe('AddBillSequenceComponent', () => {
  let component: AddBillSequenceComponent;
  let fixture: ComponentFixture<AddBillSequenceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddBillSequenceComponent]
    });
    fixture = TestBed.createComponent(AddBillSequenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
