import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeltaCheckComponent } from './delta-check.component';

describe('DeltaCheckComponent', () => {
  let component: DeltaCheckComponent;
  let fixture: ComponentFixture<DeltaCheckComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeltaCheckComponent]
    });
    fixture = TestBed.createComponent(DeltaCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
