import { Component, input } from '@angular/core';
import { NavItem, ProfileData } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  readonly profile = input.required<ProfileData>();
  readonly navItems = input.required<NavItem[]>();
  readonly currentYear = new Date().getFullYear();

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
