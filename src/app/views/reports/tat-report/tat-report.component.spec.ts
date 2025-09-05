import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TatReportComponent } from './tat-report.component';

describe('TatReportComponent', () => {
  let component: TatReportComponent;
  let fixture: ComponentFixture<TatReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TatReportComponent]
    });
    fixture = TestBed.createComponent(TatReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
