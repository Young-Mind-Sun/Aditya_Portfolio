import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileData } from '../../core/models/portfolio.models';
import { ContactService } from '../../core/services/contact.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, SectionHeaderComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  readonly profile = input.required<ProfileData>();
  readonly notify = output<string>();

  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);

  readonly isSubmitting = signal(false);
  readonly feedbackType = signal<'none' | 'success' | 'warning' | 'error'>('none');
  readonly feedbackMessage = signal('');

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  async copyEmail(): Promise<void> {
    const email = this.profile().email;
    try {
      await navigator.clipboard.writeText(email);
      this.notify.emit(`Copied ${email} to clipboard.`);
    } catch {
      this.notify.emit(`Email: ${email}`);
    }
  }

  onLinkPlaceholder(label: string): void {
    this.notify.emit(`${label} link can be added inside src/app/data/portfolio.data.ts.`);
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.feedbackType.set('none');
    this.feedbackMessage.set('');

    const result = await this.contactService.sendMessage(this.contactForm.getRawValue());
    this.isSubmitting.set(false);

    if (result.status === 'sent') {
      this.feedbackType.set('success');
      this.feedbackMessage.set('Thank you! Your message has been sent successfully.');
      this.contactForm.reset();
      this.notify.emit('Message sent!');
    } else if (result.status === 'unconfigured') {
      this.feedbackType.set('warning');
      this.feedbackMessage.set(
        `The contact form isn't connected yet. Please reach out directly via ${this.profile().email} using the Email or Copy Email buttons on the left.`,
      );
    } else {
      this.feedbackType.set('error');
      this.feedbackMessage.set(result.message);
    }
  }

  hasError(field: 'name' | 'email' | 'subject' | 'message'): boolean {
    const ctrl = this.contactForm.controls[field];
    return ctrl.invalid && (ctrl.touched || ctrl.dirty);
  }
}
