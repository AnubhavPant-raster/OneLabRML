import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResendDialogueComponent } from './resend-dialogue.component';

describe('ResendDialogueComponent', () => {
  let component: ResendDialogueComponent;
  let fixture: ComponentFixture<ResendDialogueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResendDialogueComponent]
    });
    fixture = TestBed.createComponent(ResendDialogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
