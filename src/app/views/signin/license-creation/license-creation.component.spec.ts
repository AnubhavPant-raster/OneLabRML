import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenseCreationComponent } from './license-creation.component';

describe('LicenseCreationComponent', () => {
  let component: LicenseCreationComponent;
  let fixture: ComponentFixture<LicenseCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LicenseCreationComponent]
    });
    fixture = TestBed.createComponent(LicenseCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
