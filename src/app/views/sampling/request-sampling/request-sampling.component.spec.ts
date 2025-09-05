import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestSamplingComponent } from './request-sampling.component';

describe('RequestSamplingComponent', () => {
  let component: RequestSamplingComponent;
  let fixture: ComponentFixture<RequestSamplingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RequestSamplingComponent]
    });
    fixture = TestBed.createComponent(RequestSamplingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
