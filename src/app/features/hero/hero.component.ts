import { Component, input, output } from '@angular/core';
import { ProfileData } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  readonly profile = input.required<ProfileData>();
  readonly notify = output<string>();

  onResumePlaceholderClick(): void {
    this.notify.emit('Resume PDF will be linked here once uploaded to public/resume.pdf.');
  }
}
