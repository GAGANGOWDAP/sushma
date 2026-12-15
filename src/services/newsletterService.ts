import type { SubmissionResult } from './bookingService';

const NEWSLETTER_ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined;

export const newsletterService = {
  isConfigured(): boolean {
    return Boolean(NEWSLETTER_ENDPOINT && NEWSLETTER_ENDPOINT.trim().length > 0);
  },

  async subscribe(email: string): Promise<SubmissionResult> {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      return {
        success: false,
        configured: this.isConfigured(),
        message: 'Please provide a valid email address.',
      };
    }

    if (!this.isConfigured()) {
      return {
        success: false,
        configured: false,
        message: 'Newsletter subscription is currently unavailable.',
      };
    }

    try {
      const response = await fetch(NEWSLETTER_ENDPOINT!.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!response.ok) {
        return {
          success: false,
          configured: true,
          message: 'Unable to subscribe right now. Please try again later.',
        };
      }

      return {
        success: true,
        configured: true,
        message: 'Thank you for subscribing to Sushma Digital Studio.',
      };
    } catch {
      return {
        success: false,
        configured: true,
        message: 'Network error while subscribing. Please try again later.',
      };
    }
  },
};
