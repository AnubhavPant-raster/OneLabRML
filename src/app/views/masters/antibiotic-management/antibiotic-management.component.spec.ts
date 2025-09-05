import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AntibioticManagementComponent } from './antibiotic-management.component';

describe('AntibioticManagementComponent', () => {
  let component: AntibioticManagementComponent;
  let fixture: ComponentFixture<AntibioticManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AntibioticManagementComponent]
    });
    fixture = TestBed.createComponent(AntibioticManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
