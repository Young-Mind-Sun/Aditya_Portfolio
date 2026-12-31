import { Component, input } from '@angular/core';
import { FocusArea } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-about',
  imports: [SectionHeaderComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly focusAreas = input.required<FocusArea[]>();
}
