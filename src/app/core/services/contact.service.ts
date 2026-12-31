import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PORTFOLIO_PROFILE } from '../../data/portfolio.data';
import { ContactPayload, ContactSubmitResult } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  isConfigured(): boolean {
    const endpoint = PORTFOLIO_PROFILE.formspreeEndpoint.trim();
    return Boolean(endpoint && !endpoint.includes('YOUR_FORM_ID'));
  }

  async sendMessage(payload: ContactPayload): Promise<ContactSubmitResult> {
    if (!this.isConfigured()) {
      return { status: 'unconfigured' };
    }

    try {
      const headers = new HttpHeaders({
        Accept: 'application/json',
        'Content-Type': 'application/json',
      });

      await firstValueFrom(
        this.http.post(PORTFOLIO_PROFILE.formspreeEndpoint, payload, { headers }),
      );
      return { status: 'sent' };
    } catch {
      return {
        status: 'error',
        message:
          'Unable to send your message right now. Please try again or reach out directly via email.',
      };
    }
  }
}
