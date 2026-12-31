import React, { useState, useRef } from 'react';
import { Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowRight, AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition } from '@/components/ui/motion';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { contactService } from '@/services/contactService';
import { bookingService } from '@/services/bookingService';
import { SOCIAL_LINKS } from '@/constants/social';
import { assetUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const reveals = gsap.utils.toArray<HTMLElement>('.gsap-contact-reveal');
        if (reveals.length > 0) {
          gsap.from(reveals, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '#contact-form',
              start: 'top 86%',
              once: true,
            },
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="Contact & Studio Location Bangalore"
        description="Contact Prabhu and the Sushma Digital Studio team in RPC Layout, Vijaynagar, Bangalore. Schedule an in-person heirloom album consultation, verify event date availability, or request custom event production quotes."
        canonical="https://sushmadigitalstudio.com/contact"
      />

      {/* 1. DARK BENTO CONTACT LAYOUT */}
      <section id="contact-form" className="pt-24 sm:pt-28 pb-12 px-3 sm:px-4 bg-[#FFFFFF] text-[#142C45]">
        <div className="w-full max-w-[1440px] mx-auto space-y-3 sm:space-y-4">
          {/* Top Row: Form (Left) + 2x2 Social Photo Grid (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Left Dark Form Card */}
            <div className="gsap-contact-reveal lg:col-span-6 bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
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
                            <FormLabel className="text-xs uppercase tracking-[0.14em] text-[#142C45]/70 font-medium">
                              Name
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                placeholder="Your full name"
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] placeholder-[#FFFFFF]/35 focus:outline-none transition-colors"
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
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                              Email Address *
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="email"
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] placeholder-[#FFFFFF]/35 focus:outline-none transition-colors"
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
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                              Phone Number *
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="tel"
                                placeholder="+91 98450 00000"
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] placeholder-[#FFFFFF]/35 focus:outline-none transition-colors"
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
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                              Photography Service *
                            </FormLabel>
                            <FormControl>
                              <select
                                {...field}
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] focus:outline-none transition-colors"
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
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                              Event Date
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                type="date"
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] focus:outline-none transition-colors"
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
                            <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                              Event Location
                            </FormLabel>
                            <FormControl>
                              <input
                                {...field}
                                placeholder="e.g. Bangalore / Mysore"
                                className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] placeholder-[#FFFFFF]/35 focus:outline-none transition-colors"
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
                          <FormLabel className="text-xs uppercase tracking-[0.18em] text-[#142C45]/80 font-medium">
                            Message *
                          </FormLabel>
                          <FormControl>
                            <textarea
                              {...field}
                              rows={4}
                              placeholder="Tell us about your celebration, timings, or requirements..."
                              className="w-full rounded-lg border border-[#142C45]/10 bg-[#F8FAFC] focus:border-white/30 px-4 py-3 text-sm text-[#142C45] placeholder-[#FFFFFF]/35 focus:outline-none transition-colors resize-none"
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
                                className="inline-flex items-center gap-2 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#D92F26] transition-colors"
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
                      className="w-full inline-flex items-center justify-center gap-3 bg-[#258FEA] hover:bg-[#D92F26] text-[#142C45] text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit'}
                    </button>
                  </form>
                </Form>
              )}
            </div>

            {/* Right Social & Studio Photo Grid (YouTube removed, Portfolio extended full-width) */}
            <div className="gsap-contact-reveal lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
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
            <div className="gsap-contact-reveal lg:col-span-6 rounded-2xl overflow-hidden border border-[#142C45]/10 bg-[#FFFFFF] min-h-[280px]">
              <iframe
                title="Sushma Digital Studio Location"
                src="https://www.google.com/maps?q=RPC+Layout,+Vijayanagar,+Bangalore,+Karnataka&output=embed"
                className="w-full h-full min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="gsap-contact-reveal lg:col-span-6 bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#142C45] mb-6">
                  Get In Touch
                </h2>
                <div className="space-y-4 text-sm text-[#142C45]/75">
                  <p>RPC Layout, Vijayanagar, Bangalore, Karnataka 560040</p>
                  <p>
                    <a href="mailto:sushmadigitalstudio@gmail.com" className="hover:text-[#142C45] transition-colors">
                      sushmadigitalstudio@gmail.com
                    </a>
                  </p>
                  <p>
                    <a href="tel:+919845034567" className="hover:text-[#142C45] transition-colors">
                      +91 98450 34567
                    </a>
                  </p>
                </div>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D92F26] font-semibold mt-8 pt-6 border-t border-[#142C45]/10">
                Mon &ndash; Sun &bull; 10:00 AM &ndash; 8:30 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      </div>
    </PageTransition>
  );
}
