import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import React, { useState } from 'react';
import { PageTransition, FadeIn } from '../components/ui/motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Calendar, MapPin, Mail, ArrowRight, AlertCircle, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { FAQSection } from '@/components/common/FAQSection';
import { bookingService } from '@/services/bookingService';
import { assetUrl } from '@/lib/utils';

const SERVICES_LIST = [
  'Pre-Wedding Photography & Videography',
  'Photography, Videography & Candid Photography',
  'Baby Photo Shoot & Portfolios',
  'Matrimony Photography',
  'Webcast Live Streaming',
  'HD Live Video Mixing',
  '360 Degree VR Videos',
  'LED Wall Live Display',
  'Drone Camera Aerial Videography',
  'Custom Event Package'
];

const bookSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Phone number is required'),
  service: z.string().min(2, 'Please select a service'),
  date: z.string().min(2, 'Date is required'),
  location: z.string().min(2, 'Location is required'),
  notes: z.string().optional(),
});

type BookFormValues = z.infer<typeof bookSchema>;

export default function Book() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState<string | null>(null);
  
  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '',
      service: '', date: '', location: '', notes: ''
    }
  });

  const onSubmit = async (data: BookFormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);
    setWhatsappFallbackUrl(null);

    const payload = {
      name: `${data.firstName} ${data.lastName}`.trim(),
      email: data.email,
      phone: data.phone,
      eventType: data.service,
      eventDate: data.date,
      location: data.location,
      message: data.notes || '',
    };

    const result = await bookingService.submitBooking(payload);
    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
      toast({ title: 'Enquiry Received', description: result.message });
      return;
    }

    setSubmitError(result.message);
    if (!result.configured) {
      setWhatsappFallbackUrl(bookingService.createWhatsAppBookingLink(payload));
    }
    toast({
      title: result.configured ? 'Submission Failed' : 'Direct Enquiry Required',
      description: result.message,
      variant: 'destructive',
    });
  };

  if (isSubmitted) {
    return (
      <PageTransition>
        <SEO
          title="Booking Request Received"
          description="Your booking reservation request has been received by Sushma Digital Studio Bangalore. We will contact you within 24 hours to confirm your date."
          canonical="https://sushmadigitalstudio.com/book"
        />
        <section className="min-h-screen flex items-center justify-center bg-[#F5F6F8] pt-28 pb-16 px-6">
          <div className="text-center px-8 py-12 bg-white border border-[#E2E6EC] rounded-xl max-w-lg shadow-xl">
            <div className="w-16 h-16 bg-[#F5F6F8] border border-[#D92F26] rounded-full flex items-center justify-center mx-auto mb-6 text-[#D92F26]">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#142C45] mb-3 font-bold">Booking Request Received!</h2>
            <p className="text-[#475569] text-sm mb-8 leading-relaxed">
              Thank you for reaching out to <span className="text-[#142C45] font-semibold">Sushma Digital Studio</span>. Prabhu will review your request and contact you within 24 hours to confirm session details.
            </p>
            <Link href="/" className="btn-primary">
              Return Home
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <SEO
        title="Book a Photography Session"
        description="Reserve your wedding or event date with Sushma Digital Studio Bangalore. Submit our streamlined booking reservation form for weddings, pre-weddings, live streaming, LED walls, and commercial cinematography."
        canonical="https://sushmadigitalstudio.com/book"
      />
      {/* Dark Bento Booking Layout */}
      <section className="pt-24 sm:pt-28 pb-12 px-3 sm:px-4 bg-[#FFFFFF] text-[#142C45]">
        <div className="w-full max-w-[1440px] mx-auto space-y-3 sm:space-y-4">
          {/* Top Row: Booking Form (Left) + 2x2 Social Photo Grid (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Left Dark Booking Form Card */}
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
              <h1 className="font-serif text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#142C45] mb-6">
                Book a Session
              </h1>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    {/* Personal Details */}
                    <div className="space-y-5">
                      <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-[#142C45]/60 border-b border-[#142C45]/10 pb-3 flex items-center justify-between">
                        1. Personal Details
                        <span className="text-[#D92F26] text-[11px] font-mono font-normal">Step 1 of 2</span>
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormField control={form.control} name="firstName" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">First Name *</FormLabel>
                            <FormControl>
                              <input {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm" placeholder="Your first name" data-testid="booking-first-name" />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>
                        <FormField control={form.control} name="lastName" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Last Name *</FormLabel>
                            <FormControl>
                              <input {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm" placeholder="Your last name" data-testid="booking-last-name" />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Email Address *</FormLabel>
                            <FormControl>
                              <input type="email" {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm" placeholder="yourname@gmail.com" data-testid="booking-email" />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>
                        <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Phone Number *</FormLabel>
                            <FormControl>
                              <input type="tel" {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm" placeholder="+91 98000 00000" data-testid="booking-phone" />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>
                      </div>
                    </div>

                    {/* Event & Service Details */}
                    <div className="space-y-5">
                      <h3 className="font-serif text-xl text-[#142C45] border-b border-[#E2E6EC] pb-3 flex items-center justify-between">
                        2. Event &amp; Service Details
                        <span className="text-[#258FEA] text-xs font-mono font-normal">Step 2 of 2</span>
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormField control={form.control} name="service" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Service Required *</FormLabel>
                            <FormControl>
                              <select {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] focus:outline-none focus:border-[#258FEA] transition-colors text-sm" data-testid="booking-service">
                                <option value="" className="bg-white text-[#64748B]">Select a service...</option>
                                {SERVICES_LIST.map((svc) => (
                                   <option key={svc} value={svc} className="bg-white text-[#142C45]">
                                    {svc}
                                  </option>
                                ))}
                              </select>
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>

                        <FormField control={form.control} name="date" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Event Date *</FormLabel>
                            <FormControl>
                              <input type="date" {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] focus:outline-none focus:border-[#258FEA] transition-colors text-sm [color-scheme:light]" data-testid="booking-date" />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                          </FormItem>
                        )}/>
                      </div>

                      <FormField control={form.control} name="location" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Event Location / City *</FormLabel>
                          <FormControl>
                            <input placeholder="e.g. Vijayanagar, Bangalore / Mysore" {...field} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm" data-testid="booking-location" />
                          </FormControl>
                          <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                        </FormItem>
                      )}/>

                      <FormField control={form.control} name="notes" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-[#142C45]">Additional Notes / Special Requirements</FormLabel>
                          <FormControl>
                            <textarea {...field} rows={3} className="w-full rounded-md border border-[#E2E6EC] bg-white px-4 py-3 text-[#142C45] placeholder-[#64748B]/50 focus:outline-none focus:border-[#258FEA] transition-colors text-sm resize-none" placeholder="Tell us about the event schedule, duration, or specific preferences..." data-testid="booking-notes" />
                          </FormControl>
                          <FormMessage className="text-[#D92F26] text-xs font-semibold" />
                        </FormItem>
                      )}/>
                    </div>

                    {submitError && (
                      <div className="rounded-lg border border-[#D92F26]/30 bg-[#D92F26]/5 p-4 text-sm text-[#142C45]" role="alert">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-[#D92F26] shrink-0 mt-0.5" />
                          <div className="space-y-2">
                            <p className="font-medium text-[#142C45]">{submitError}</p>
                            {whatsappFallbackUrl && (
                              <a
                                href={whatsappFallbackUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D92F26] transition-colors"
                              >
                                <MessageCircle size={15} /> Send Enquiry via WhatsApp
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-3 bg-[#258FEA] hover:bg-[#D92F26] text-[#142C45] text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      data-testid="submit-booking"
                    >
                      {isSubmitting ? 'Sending Enquiry...' : 'Submit'}
                    </button>
                  </form>
                </Form>
            </div>

            {/* Right Social & Studio Photo Grid (YouTube removed, Portfolio extended full-width) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: 'Instagram', href: 'https://www.instagram.com/sushmadigitalstudio/', img: '/portfolio/0I0A3419.webp', span: '' },
                { label: 'Facebook', href: 'https://www.facebook.com/sushmadigitalstudio/', img: '/portfolio/0I0A4123.webp', span: '' },
                { label: 'Portfolio', href: '/portfolio', img: '/portfolio/0I0A3445.webp', span: 'col-span-2' },
              ].map((tile) => (
                <a
                  key={tile.label}
                  href={tile.href}
                  target={tile.href.startsWith('http') ? '_blank' : undefined}
                  rel={tile.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group relative rounded-xl overflow-hidden border border-[#142C45]/10 bg-[#FFFFFF] min-h-[160px] sm:min-h-[200px] flex items-center justify-center ${tile.span}`}
                >
                  <img
                    src={assetUrl(tile.img)}
                    alt={tile.label}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#142C45]/15 group-hover:bg-transparent transition-colors" />
                  <span className="relative z-10 w-10 h-10 rounded-full border border-white/35 bg-[#FFFFFF]/60 backdrop-blur-sm flex items-center justify-center text-[#142C45] text-[10px] uppercase tracking-wider font-semibold">
                    {tile.label.slice(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Row: Map (Left) + Get In Touch Card (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#142C45]/10 bg-[#FFFFFF] min-h-[280px]">
              <iframe
                title="Sushma Digital Studio Location"
                src="https://www.google.com/maps?q=No+540,+8th+Main,+4th+Cross,+RPC+Layout,+Vijayanagar,+Bangalore+560040&output=embed"
                className="w-full h-full min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#142C45] mb-6">
                  Get In Touch
                </h2>
                <div className="space-y-4 text-sm text-[#142C45]/75">
                  <p>No 540, 8th Main, 4th Cross, R.P.C Layout, Vijayanagar 2nd Stage, Bangalore - 560040</p>
                  <p>
                    <a href="mailto:sushmadigistudio1989@gmail.com" className="hover:text-[#142C45] transition-colors">
                      sushmadigistudio1989@gmail.com
                    </a>
                  </p>
                  <p>Prabhu (Karnataka Chayarathna Awardee)</p>
                </div>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#142C45]/45 mt-8 pt-6 border-t border-[#142C45]/10">
                Instant Response &bull; 2 to 4 Hours on Business Days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Process FAQ */}
      <FAQSection
        subtitle="Reservation Process"
        title="Event Booking & Confirmation FAQ"
        description="Important details about dates, confirmation retainers, customization, and date adjustments."
        items={[
          {
            q: 'What happens immediately after I submit this booking form?',
            a: 'Our studio coordinator reviews your requested dates and services against our calendar. We follow up within 24 hours to confirm date availability and schedule your introductory consultation.',
          },
          {
            q: 'Is my event date locked immediately upon submitting this request?',
            a: 'Dates are officially locked once the booking confirmation agreement is finalized and the advance retainer is received. Form submissions hold priority reservation status in our queue.',
          },
          {
            q: 'Can we customize our service requirements after booking?',
            a: 'Yes. You can add services (such as LED wall screens, drone coverage, or extra hours) at any point as your event schedule develops closer to the date.',
          },
          {
            q: 'What is your rescheduling policy if our wedding date changes?',
            a: 'We understand that auspicious dates or circumstances may shift. If you need to reschedule, your booking retainer transfers to your new date subject to calendar availability.',
          },
        ]}
      />
    </PageTransition>
  );
}
