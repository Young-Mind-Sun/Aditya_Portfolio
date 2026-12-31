import { Component, HostListener, inject, input, signal } from '@angular/core';
import { NavItem } from '../../core/models/portfolio.models';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly navItems = input.required<NavItem[]>();
  readonly brandName = input.required<string>();
  readonly initials = input.required<string>();

  readonly themeService = inject(ThemeService);
  readonly scrollSpy = inject(ScrollSpyService);

  readonly isMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  onNavClick(sectionId: string): void {
    this.scrollSpy.setActive(sectionId);
    this.closeMenu();
  }
}
