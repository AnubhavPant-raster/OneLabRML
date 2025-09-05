import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptExplorerComponent } from './receipt-explorer.component';

describe('ReceiptExplorerComponent', () => {
  let component: ReceiptExplorerComponent;
  let fixture: ComponentFixture<ReceiptExplorerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReceiptExplorerComponent]
    });
    fixture = TestBed.createComponent(ReceiptExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
