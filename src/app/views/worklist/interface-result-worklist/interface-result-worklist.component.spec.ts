import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterfaceResultWorklistComponent } from './interface-result-worklist.component';

describe('InterfaceResultWorklistComponent', () => {
  let component: InterfaceResultWorklistComponent;
  let fixture: ComponentFixture<InterfaceResultWorklistComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InterfaceResultWorklistComponent]
    });
    fixture = TestBed.createComponent(InterfaceResultWorklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
