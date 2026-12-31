import { Component, input, output } from '@angular/core';
import { ProjectItem } from '../../core/models/portfolio.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-projects',
  imports: [SectionHeaderComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  readonly projects = input.required<ProjectItem[]>();
  readonly selectProject = output<ProjectItem>();

  openProject(project: ProjectItem): void {
    this.selectProject.emit(project);
  }
}
