import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddReferenceRangesComponent } from './add-reference-ranges.component';

describe('AddReferenceRangesComponent', () => {
  let component: AddReferenceRangesComponent;
  let fixture: ComponentFixture<AddReferenceRangesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddReferenceRangesComponent]
    });
    fixture = TestBed.createComponent(AddReferenceRangesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
