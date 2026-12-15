import type { BookingInquiryData } from '@/types/contact';
import { SOCIAL_LINKS } from '@/constants/social';

export interface SubmissionResult {
  success: boolean;
  configured: boolean;
  message: string;
}

const BOOKING_ENDPOINT = import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined;

export const bookingService = {
  isConfigured(): boolean {
    return Boolean(BOOKING_ENDPOINT && BOOKING_ENDPOINT.trim().length > 0);
  },

  /**
   * Generates a pre-filled WhatsApp direct message URL for mobile/desktop enquiries.
   */
  createWhatsAppBookingLink(data: Partial<BookingInquiryData>): string {
    const lines = [
      `*New Enquiry — Sushma Digital Studio*`,
      data.name ? `• Name: ${data.name}` : null,
      data.phone ? `• Phone: ${data.phone}` : null,
      data.email ? `• Email: ${data.email}` : null,
      data.eventType ? `• Service/Event: ${data.eventType}` : null,
      data.eventDate ? `• Date: ${data.eventDate}` : null,
      data.location ? `• Location: ${data.location}` : null,
      data.budgetRange ? `• Budget: ${data.budgetRange}` : null,
      data.message ? `• Note: ${data.message}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    return `${SOCIAL_LINKS.WHATSAPP}?text=${text}`;
  },

  /**
   * Submits a booking enquiry to the configured backend endpoint.
   * Never fakes success when no backend endpoint is configured.
   */
  async submitBooking(data: BookingInquiryData): Promise<SubmissionResult> {
    if (!this.isConfigured()) {
      return {
        success: false,
        configured: false,
        message:
          'Online enquiry submission is not configured yet. Please send your enquiry directly via WhatsApp or email.',
      };
    }

    try {
      const response = await fetch(BOOKING_ENDPOINT!.trim(), {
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
          message: 'Unable to submit your enquiry right now. Please try again or contact us via WhatsApp.',
        };
      }

      return {
        success: true,
        configured: true,
        message:
          'Your enquiry has been received. Prabhu & team will review date availability and respond within 24 hours.',
      };
    } catch {
      return {
        success: false,
        configured: true,
        message: 'Network error while sending your enquiry. Please check your connection or use WhatsApp.',
      };
    }
  },
};
