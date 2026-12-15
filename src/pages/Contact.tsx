import React, { useState } from 'react';
import { Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowRight, AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { contactService } from '@/services/contactService';
import { bookingService } from '@/services/bookingService';
import { SOCIAL_LINKS } from '@/constants/social';
import { assetUrl } from '@/lib/utils';

const SERVICES = [
  'Pre-Wedding Photography & Videography',
  'Photography, Videography & Candid Photography',
  'Baby Photo Shoot & Portfolios',
  'Matrimony Photography',
  'Webcast Live Streaming',
  'HD Live Video Mixing',
  '360 Degree VR Videos',
  'LED Wall Live Display',
  'Drone Camera Aerial Videography',
];

const contactSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email address is required'),
  phone: z.string().min(6, 'Phone number is required'),
  service: z.string().min(1, 'Please select a photography service'),
  eventDate: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(10, 'Please share a brief note (at least 10 characters)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      eventDate: '',
      location: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);
    setWhatsappUrl(null);

    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      eventType: data.service,
      eventDate: data.eventDate || undefined,
      location: data.location || undefined,
      message: data.message,
    };

    const result = await contactService.submitContact(payload);
    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
      form.reset();
      toast({ title: 'Enquiry Sent', description: result.message });
      return;
    }

    setSubmitError(result.message);
    if (!result.configured) {
      setWhatsappUrl(bookingService.createWhatsAppBookingLink(payload));
    }
    toast({
      title: result.configured ? 'Submission Failed' : 'Direct Enquiry Required',
      description: result.message,
      variant: 'destructive',
    });
  };

  return (
    <PageTransition>
      <SEO
        title="Contact & Studio Location Bangalore"
        description="Contact Prabhu and the Sushma Digital Studio team in RPC Layout, Vijaynagar, Bangalore. Schedule an in-person heirloom album consultation, verify event date availability, or request custom event production quotes."
        canonical="https://sushmadigitalstudio.com/contact"
      />

      {/* 1. CINEMATIC HERO */}
      <section className="relative h-[68vh] min-h-[460px] w-full overflow-hidden bg-[#142C45] flex items-end">
        <img
          src={assetUrl('/portfolio/0I0A3445.webp')}
          alt="Grand wedding ceremony documented by Sushma Digital Studio"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
          fetchPriority="high"
          decoding="sync"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.35) 0%, rgba(20,44,69,0.88) 100%)',
          }}
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 sm:pb-16 pt-28">
          <FadeIn>
            <div className="mb-4 text-white/80">
              <Breadcrumbs />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.1] max-w-3xl mb-4">
              Every Story Begins With A Conversation.
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-xl leading-relaxed mb-6">
              Reach out to Prabhu and our Bangalore studio team to discuss your celebration dates and vision.
            </p>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-white border-b border-white/40 pb-1.5 hover:border-white transition-colors"
            >
              Send an Enquiry <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* 2. CONTACT + ENQUIRY SECTION */}
      <section id="contact-form" className="py-14 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT: Studio Introduction & Verified Contact Details */}
            <FadeIn className="lg:col-span-5">
              <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
                Get In Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#142C45] font-normal leading-snug mb-5">
                Visit Our Studio or Write to Us
              </h2>
              <p className="text-[#475569] text-base leading-relaxed mb-10">
                We welcome couples and families to meet Prabhu in person at our Vijayanagar studio to view handcrafted archival albums and discuss coverage.
              </p>

              <div className="divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
                <div className="py-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#64748B] mb-1">Studio Address</p>
                  <p className="text-sm sm:text-base text-[#142C45]">
                    RPC Layout, Vijayanagar, Bangalore, Karnataka
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#64748B] mb-1">Email</p>
                  <a
                    href="mailto:sushmadigitalstudio@gmail.com"
                    className="text-sm sm:text-base text-[#142C45] hover:text-[#D92F26] transition-colors"
                  >
                    sushmadigitalstudio@gmail.com
                  </a>
                </div>

                <div className="py-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#64748B] mb-1">Direct WhatsApp</p>
                  <a
                    href={SOCIAL_LINKS.WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#142C45] hover:text-[#D92F26] transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                </div>

                <div className="py-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#64748B] mb-2">Social</p>
                  <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em] font-semibold">
                    <a
                      href={SOCIAL_LINKS.INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#142C45] hover:text-[#D92F26] transition-colors"
                    >
                      Instagram
                    </a>
                    <a
                      href={SOCIAL_LINKS.FACEBOOK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#142C45] hover:text-[#D92F26] transition-colors"
                    >
                      Facebook
                    </a>
                    <a
                      href={SOCIAL_LINKS.YOUTUBE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#142C45] hover:text-[#D92F26] transition-colors"
                    >
                      YouTube
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* RIGHT: Clean Editorial Enquiry Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              {isSubmitted ? (
                <div className="border-t-2 border-[#142C45] bg-[#F5F6F8] p-8 sm:p-10">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#142C45] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif text-2xl text-[#142C45] mb-2">Enquiry Received</h3>
                      <p className="text-sm text-[#475569] leading-relaxed mb-6">
                        Thank you for writing to Sushma Digital Studio. Prabhu &amp; team will review your message and respond within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="text-xs uppercase tracking-[0.18em] font-semibold text-[#D92F26] hover:text-[#142C45] transition-colors"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Full Name *
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                placeholder="Your full name"
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] placeholder-[#64748B]/60 focus:outline-none transition-colors"
                              />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Email Address *
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="email"
                                placeholder="you@example.com"
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] placeholder-[#64748B]/60 focus:outline-none transition-colors"
                              />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Phone Number *
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="tel"
                                placeholder="+91 98450 00000"
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] placeholder-[#64748B]/60 focus:outline-none transition-colors"
                              />
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Photography Service *
                            </FormLabel>
                            <FormControl>
                              <select
                                {...field}
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] focus:outline-none transition-colors"
                              >
                                <option value="">Select a service</option>
                                {SERVICES.map((svc) => (
                                  <option key={svc} value={svc}>
                                    {svc}
                                  </option>
                                ))}
                              </select>
                            </FormControl>
                            <FormMessage className="text-[#D92F26] text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="eventDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Event Date
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="date"
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] focus:outline-none transition-colors"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                              Event Location
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                placeholder="e.g. Bangalore / Mysore"
                                className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] placeholder-[#64748B]/60 focus:outline-none transition-colors"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45] font-semibold">
                            Message *
                          </FormLabel>
                          <FormControl>
                            <textarea
                              {...field}
                              rows={4}
                              placeholder="Tell us about your celebration, timings, or requirements..."
                              className="w-full border-b border-[#E2E6EC] focus:border-[#142C45] bg-transparent py-3 text-sm text-[#142C45] placeholder-[#64748B]/60 focus:outline-none transition-colors resize-none"
                            />
                          </FormControl>
                          <FormMessage className="text-[#D92F26] text-xs" />
                        </FormItem>
                      )}
                    />

                    {submitError && (
                      <div
                        className="border-l-2 border-[#D92F26] bg-[#F5F6F8] p-4 text-sm text-[#142C45]"
                        role="alert"
                      >
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-[#D92F26] shrink-0 mt-0.5" />
                          <div className="space-y-3">
                            <p>{submitError}</p>
                            {whatsappUrl && (
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-[#142C45] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#D92F26] transition-colors"
                              >
                                <MessageCircle size={14} /> Send Enquiry via WhatsApp
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                      {!isSubmitting && <ArrowRight size={15} />}
                    </button>
                  </form>
                </Form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. CLOSING SECTION */}
      <section className="relative py-24 sm:py-32 bg-[#142C45] text-white overflow-hidden">
        <img
          src={assetUrl('/portfolio/KRJ05992.webp')}
          alt="Pre-wedding couple portrait by Sushma Digital Studio"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          loading="lazy"
          decoding="async"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal leading-[1.15] mb-6">
              We&rsquo;d Love To Tell Your Story.
            </h2>
            <Link
              href="/book"
              className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-colors"
            >
              Reserve Your Date <ArrowRight size={15} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
