import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumericDialogComponent } from './numeric-dialog.component';

describe('NumericDialogComponent', () => {
  let component: NumericDialogComponent;
  let fixture: ComponentFixture<NumericDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NumericDialogComponent]
    });
    fixture = TestBed.createComponent(NumericDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
