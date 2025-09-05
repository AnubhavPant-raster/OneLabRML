import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMethodologiesComponent } from './add-methodologies.component';

describe('AddMethodologiesComponent', () => {
  let component: AddMethodologiesComponent;
  let fixture: ComponentFixture<AddMethodologiesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddMethodologiesComponent]
    });
    fixture = TestBed.createComponent(AddMethodologiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
