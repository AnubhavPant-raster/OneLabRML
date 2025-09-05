import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillExplorerComponent } from './bill-explorer.component';

describe('BillExplorerComponent', () => {
  let component: BillExplorerComponent;
  let fixture: ComponentFixture<BillExplorerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BillExplorerComponent]
    });
    fixture = TestBed.createComponent(BillExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
