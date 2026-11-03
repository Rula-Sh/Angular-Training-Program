import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildTemplateReference } from './child-template-reference';

describe('ChildTemplateReference', () => {
  let component: ChildTemplateReference;
  let fixture: ComponentFixture<ChildTemplateReference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildTemplateReference],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildTemplateReference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
