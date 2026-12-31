import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  template: `
    <div class="section-header" [class.text-center]="centered()" [class.mx-auto]="centered()">
      <span class="eyebrow font-mono-label">
        <span class="eyebrow-dot" aria-hidden="true"></span>
        {{ eyebrow() }}
      </span>
      <h2 class="section-title mt-2 mb-0">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="section-subtitle text-muted-custom mt-3 mb-0">{{ subtitle() }}</p>
      }
    </div>
  `,
  styles: `
    .section-header {
      max-width: 680px;
      margin-bottom: 2.75rem;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent-sky);
    }

    .eyebrow-dot {
      width: 18px;
      height: 2px;
      border-radius: 999px;
      background: var(--accent-gradient);
      display: inline-block;
    }

    .section-title {
      font-size: clamp(1.75rem, 3.2vw, 2.35rem);
      font-weight: 800;
      letter-spacing: -0.025em;
      color: var(--text-primary);
      line-height: 1.2;
    }

    .section-subtitle {
      font-size: 1.02rem;
      line-height: 1.65;
    }
  `,
})
export class SectionHeaderComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly centered = input<boolean>(false);
}
