import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { ContactService } from '../../core/services/contact.service';
import { PORTFOLIO_PROFILE } from '../../data/portfolio.data';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should validate required form fields', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_PROFILE);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component.contactForm.valid).toBe(false);

    component.contactForm.setValue({
      name: 'Recruiter',
      email: 'recruiter@example.com',
      subject: 'Frontend Role',
      message: 'We would love to connect regarding an Angular role.',
    });
    expect(component.contactForm.valid).toBe(true);
  });

  it('should show warning instead of faking send when Formspree is unconfigured', async () => {
    const contactService = TestBed.inject(ContactService);
    vi.spyOn(contactService, 'isConfigured').mockReturnValue(false);

    const fixture = TestBed.createComponent(ContactComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_PROFILE);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    component.contactForm.setValue({
      name: 'Visitor',
      email: 'visitor@example.com',
      subject: 'Hello',
      message: 'Testing unconfigured endpoint behavior cleanly.',
    });

    await component.onSubmit();
    expect(component.feedbackType()).toBe('warning');
  });
});
