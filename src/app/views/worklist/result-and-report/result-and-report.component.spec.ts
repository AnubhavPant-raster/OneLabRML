import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultAndReportComponent } from './result-and-report.component';

describe('ResultAndReportComponent', () => {
  let component: ResultAndReportComponent;
  let fixture: ComponentFixture<ResultAndReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResultAndReportComponent]
    });
    fixture = TestBed.createComponent(ResultAndReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
