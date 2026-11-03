import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentTemplateReference } from './parent-template-reference';

describe('ParentTemplateReference', () => {
  let component: ParentTemplateReference;
  let fixture: ComponentFixture<ParentTemplateReference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentTemplateReference],
    }).compileComponents();

    fixture = TestBed.createComponent(ParentTemplateReference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
