import { Component } from '@angular/core';
import { ChildTemplateReference } from '../child-template-reference/child-template-reference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent-template-reference',
  imports: [ChildTemplateReference, CommonModule],
  templateUrl: './parent-template-reference.html',
  styleUrl: './parent-template-reference.scss',
})
export class ParentTemplateReference {}
