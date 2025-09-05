import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterwisePatientCountReportComponent } from './centerwise-patient-count-report.component';

describe('CenterwisePatientCountReportComponent', () => {
  let component: CenterwisePatientCountReportComponent;
  let fixture: ComponentFixture<CenterwisePatientCountReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CenterwisePatientCountReportComponent]
    });
    fixture = TestBed.createComponent(CenterwisePatientCountReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
