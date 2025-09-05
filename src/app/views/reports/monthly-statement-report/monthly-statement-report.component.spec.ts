import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyStatementReportComponent } from './monthly-statement-report.component';

describe('MonthlyStatementReportComponent', () => {
  let component: MonthlyStatementReportComponent;
  let fixture: ComponentFixture<MonthlyStatementReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MonthlyStatementReportComponent]
    });
    fixture = TestBed.createComponent(MonthlyStatementReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
