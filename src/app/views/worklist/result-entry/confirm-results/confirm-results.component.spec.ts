import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmResultsComponent } from './confirm-results.component';

describe('ConfirmResultsComponent', () => {
  let component: ConfirmResultsComponent;
  let fixture: ComponentFixture<ConfirmResultsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConfirmResultsComponent]
    });
    fixture = TestBed.createComponent(ConfirmResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
