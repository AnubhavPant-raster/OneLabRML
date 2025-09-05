import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceBookEntryComponent } from './price-book-entry.component';

describe('PriceBookEntryComponent', () => {
  let component: PriceBookEntryComponent;
  let fixture: ComponentFixture<PriceBookEntryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PriceBookEntryComponent]
    });
    fixture = TestBed.createComponent(PriceBookEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
