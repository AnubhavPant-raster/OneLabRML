import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeMethodologyDialogComponent } from './change-methodology-dialog.component';

describe('ChangeMethodologyDialogComponent', () => {
  let component: ChangeMethodologyDialogComponent;
  let fixture: ComponentFixture<ChangeMethodologyDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChangeMethodologyDialogComponent]
    });
    fixture = TestBed.createComponent(ChangeMethodologyDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
