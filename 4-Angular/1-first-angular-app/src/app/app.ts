import { Component, signal } from '@angular/core';
import { Basics } from './basics/basics';
import { T1LifecycleHooks } from './t1-lifecycle-hooks/t1-lifecycle-hooks';
import { T2DataBinding } from './t2-data-binding/t2-data-binding';
import { ParentTemplateReference } from './t3-template-reference/parent-template-reference/parent-template-reference';

@Component({
  selector: 'app-root',
  imports: [Basics, T1LifecycleHooks, T2DataBinding, ParentTemplateReference],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('1-first-angular-app');
}
