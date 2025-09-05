import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestwiseCountReportComponent } from './testwise-count-report.component';

describe('TestwiseCountReportComponent', () => {
  let component: TestwiseCountReportComponent;
  let fixture: ComponentFixture<TestwiseCountReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestwiseCountReportComponent]
    });
    fixture = TestBed.createComponent(TestwiseCountReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
