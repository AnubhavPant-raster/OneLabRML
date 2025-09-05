import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SampleTypesComponent } from './sample-types.component';

describe('SampleTypesComponent', () => {
  let component: SampleTypesComponent;
  let fixture: ComponentFixture<SampleTypesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SampleTypesComponent]
    });
    fixture = TestBed.createComponent(SampleTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
