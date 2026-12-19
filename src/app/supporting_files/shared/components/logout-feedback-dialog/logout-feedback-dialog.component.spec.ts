import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoutFeedbackDialogComponent } from './logout-feedback-dialog.component';

describe('LogoutFeedbackDialogComponent', () => {
  let component: LogoutFeedbackDialogComponent;
  let fixture: ComponentFixture<LogoutFeedbackDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LogoutFeedbackDialogComponent]
    });
    fixture = TestBed.createComponent(LogoutFeedbackDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
