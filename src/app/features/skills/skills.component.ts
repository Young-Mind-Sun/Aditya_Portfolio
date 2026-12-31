import { Component, input } from '@angular/core';
import { SkillGroup } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-skills',
  imports: [SectionHeaderComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  readonly skillGroups = input.required<SkillGroup[]>();
}
