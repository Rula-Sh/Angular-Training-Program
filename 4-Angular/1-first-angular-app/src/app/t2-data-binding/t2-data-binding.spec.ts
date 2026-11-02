import { ComponentFixture, TestBed } from '@angular/core/testing';

import { T2DataBinding } from './t2-data-binding';

describe('T2DataBinding', () => {
  let component: T2DataBinding;
  let fixture: ComponentFixture<T2DataBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [T2DataBinding],
    }).compileComponents();

    fixture = TestBed.createComponent(T2DataBinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
