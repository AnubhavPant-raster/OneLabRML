import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestListDialogComponent } from './test-list-dialog.component';

describe('TestListDialogComponent', () => {
  let component: TestListDialogComponent;
  let fixture: ComponentFixture<TestListDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestListDialogComponent]
    });
    fixture = TestBed.createComponent(TestListDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
