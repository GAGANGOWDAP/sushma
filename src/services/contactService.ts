import type { ContactFormData } from '@/types/contact';
import type { SubmissionResult } from './bookingService';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export const contactService = {
  isConfigured(): boolean {
    return Boolean(CONTACT_ENDPOINT && CONTACT_ENDPOINT.trim().length > 0);
  },

  /**
   * Submits a general contact enquiry to the configured backend endpoint.
   * Never fakes success when no backend endpoint is configured.
   */
  async submitContact(data: ContactFormData): Promise<SubmissionResult> {
    if (!this.isConfigured()) {
      return {
        success: false,
        configured: false,
        message:
          'Online contact form is not configured yet. Please reach us directly via WhatsApp, phone, or email.',
      };
    }

    try {
      const response = await fetch(CONTACT_ENDPOINT!.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          source: 'sushma-digital-website',
        }),
      });

      if (!response.ok) {
        return {
          success: false,
          configured: true,
          message: 'Unable to send your message right now. Please try again or contact us via WhatsApp.',
        };
      }

      return {
        success: true,
        configured: true,
        message: 'Your message has been sent to Sushma Digital Studio. We will respond within 24 hours.',
      };
    } catch {
      return {
        success: false,
        configured: true,
        message: 'Network error while sending your message. Please check your connection or use WhatsApp.',
      };
    }
  },
};
