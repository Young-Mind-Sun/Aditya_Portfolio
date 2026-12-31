import { Component, input } from '@angular/core';

@Component({
  selector: 'app-toast',
  template: `
    @if (visible()) {
      <div
        class="portfolio-toast"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <i class="bi bi-check-circle-fill toast-icon" aria-hidden="true"></i>
        <span>{{ message() }}</span>
      </div>
    }
  `,
  styles: `
    .portfolio-toast {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 1600;
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.78rem 1.15rem;
      border-radius: 0.85rem;
      background: var(--bg-surface-strong);
      border: 1px solid var(--border-hover);
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 500;
      box-shadow: var(--shadow-card-hover);
      backdrop-filter: blur(16px);
      animation: toastIn 0.24s ease both;
    }

    .toast-icon {
      color: var(--accent-sky);
      font-size: 1rem;
    }

    @keyframes toastIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 575.98px) {
      .portfolio-toast {
        left: 1rem;
        right: 1rem;
        bottom: 1rem;
        justify-content: center;
      }
    }
  `,
})
export class ToastComponent {
  readonly message = input<string>('');
  readonly visible = input<boolean>(false);
}
