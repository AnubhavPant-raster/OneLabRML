import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingTestReportComponent } from './pending-test-report.component';

describe('PendingTestReportComponent', () => {
  let component: PendingTestReportComponent;
  let fixture: ComponentFixture<PendingTestReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PendingTestReportComponent]
    });
    fixture = TestBed.createComponent(PendingTestReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
