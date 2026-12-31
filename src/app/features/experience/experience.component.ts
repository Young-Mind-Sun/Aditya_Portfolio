import { Component, input } from '@angular/core';
import { EducationItem, ExperienceItem } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-experience',
  imports: [SectionHeaderComponent],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  readonly experiences = input.required<ExperienceItem[]>();
  readonly education = input<EducationItem[]>([]);
}
