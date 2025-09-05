import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatewisePatientCountReportComponent } from './datewise-patient-count-report.component';

describe('DatewisePatientCountReportComponent', () => {
  let component: DatewisePatientCountReportComponent;
  let fixture: ComponentFixture<DatewisePatientCountReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DatewisePatientCountReportComponent]
    });
    fixture = TestBed.createComponent(DatewisePatientCountReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
