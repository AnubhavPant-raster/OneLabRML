import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillSequenceComponent } from './bill-sequence.component';

describe('BillSequenceComponent', () => {
  let component: BillSequenceComponent;
  let fixture: ComponentFixture<BillSequenceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BillSequenceComponent]
    });
    fixture = TestBed.createComponent(BillSequenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
