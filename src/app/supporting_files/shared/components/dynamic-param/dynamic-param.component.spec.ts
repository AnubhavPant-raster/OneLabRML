import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicParamComponent } from './dynamic-param.component';

describe('DynamicParamComponent', () => {
  let component: DynamicParamComponent;
  let fixture: ComponentFixture<DynamicParamComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DynamicParamComponent]
    });
    fixture = TestBed.createComponent(DynamicParamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
