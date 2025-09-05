import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialMapTestComponent } from './material-map-test.component';

describe('MaterialMapTestComponent', () => {
  let component: MaterialMapTestComponent;
  let fixture: ComponentFixture<MaterialMapTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaterialMapTestComponent]
    });
    fixture = TestBed.createComponent(MaterialMapTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
