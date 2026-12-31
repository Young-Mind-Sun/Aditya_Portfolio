import { Component, HostListener, effect, input, output, signal } from '@angular/core';
import { ProjectItem } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.css',
})
export class ProjectModalComponent {
  readonly project = input<ProjectItem | null>(null);
  readonly closed = output<void>();

  readonly activeImageIndex = signal(0);

  constructor() {
    effect(() => {
      const current = this.project();
      this.activeImageIndex.set(0);
      if (typeof document !== 'undefined') {
        document.body.style.overflow = current ? 'hidden' : '';
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.project()) {
      this.close();
    }
  }

  selectImage(index: number): void {
    const current = this.project();
    if (!current || index < 0 || index >= current.screenshots.length) {
      return;
    }
    this.activeImageIndex.set(index);
  }

  close(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    this.closed.emit();
  }
}
