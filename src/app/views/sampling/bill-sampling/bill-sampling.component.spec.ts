import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillSamplingComponent } from './bill-sampling.component';

describe('BillSamplingComponent', () => {
  let component: BillSamplingComponent;
  let fixture: ComponentFixture<BillSamplingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BillSamplingComponent]
    });
    fixture = TestBed.createComponent(BillSamplingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
