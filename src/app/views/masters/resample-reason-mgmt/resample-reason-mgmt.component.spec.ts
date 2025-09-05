import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResampleReasonMgmtComponent } from './resample-reason-mgmt.component';

describe('ResampleReasonMgmtComponent', () => {
  let component: ResampleReasonMgmtComponent;
  let fixture: ComponentFixture<ResampleReasonMgmtComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResampleReasonMgmtComponent]
    });
    fixture = TestBed.createComponent(ResampleReasonMgmtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
