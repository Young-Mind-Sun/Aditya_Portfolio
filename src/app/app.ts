import { AfterViewInit, Component, OnDestroy, inject, signal } from '@angular/core';
import { ProjectItem } from './core/models/portfolio.models';
import { ScrollSpyService } from './core/services/scroll-spy.service';
import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FOCUS_AREAS,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECTS_LIST,
  SKILL_GROUPS,
} from './data/portfolio.data';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { FooterComponent } from './features/footer/footer.component';
import { HeroComponent } from './features/hero/hero.component';
import { NavbarComponent } from './features/navbar/navbar.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ProjectModalComponent } from './shared/components/project-modal/project-modal.component';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    ProjectModalComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly scrollSpy = inject(ScrollSpyService);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly profile = PORTFOLIO_PROFILE;
  readonly navItems = NAV_ITEMS;
  readonly focusAreas = FOCUS_AREAS;
  readonly skillGroups = SKILL_GROUPS;
  readonly experiences = EXPERIENCE_LIST;
  readonly education = EDUCATION_LIST;
  readonly projects = PROJECTS_LIST;

  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly toastMessage = signal('');
  readonly toastVisible = signal(false);

  ngAfterViewInit(): void {
    this.scrollSpy.observe(this.navItems.map((item) => item.id));
  }

  ngOnDestroy(): void {
    this.scrollSpy.disconnect();
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }

  showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastVisible.set(true);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastVisible.set(false);
    }, 3400);
  }
}
