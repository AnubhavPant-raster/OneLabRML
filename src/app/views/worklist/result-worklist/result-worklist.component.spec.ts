import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultWorklistComponent } from './result-worklist.component';

describe('ResultWorklistComponent', () => {
  let component: ResultWorklistComponent;
  let fixture: ComponentFixture<ResultWorklistComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResultWorklistComponent]
    });
    fixture = TestBed.createComponent(ResultWorklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
