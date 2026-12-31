import React, { useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { PRICING_PACKAGES } from '@/data/pricing';
import { assetUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gsap-pricing-hero-stagger', {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
        });

        gsap.fromTo(
          '.gsap-pricing-hero-img',
          { scale: 1.04, opacity: 0, clipPath: 'inset(4% 0% 4% 0%)' },
          {
            scale: 1,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'all',
          }
        );

        gsap.from('.gsap-pricing-card', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: '.gsap-pricing-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="Photography Packages & Investment | Bangalore"
        description="Explore bespoke wedding photography, pre-wedding, and live broadcast packages by Sushma Digital Studio in Bangalore. Transparent collections tailored to your celebration."
        canonical="https://sushmadigitalstudio.com/pricing"
      />

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-14 sm:pb-20 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="gsap-pricing-hero-stagger">
            <Breadcrumbs />
          </div>
          <span className="gsap-pricing-hero-stagger text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
            Collections &amp; Investment
          </span>
          <h1 className="gsap-pricing-hero-stagger font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
            Bespoke Photography Collections
          </h1>
          <p className="gsap-pricing-hero-stagger text-[#475569] text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Every celebration is unique. Our collections are structured to preserve your heritage with clarity, whether for an intimate portrait session or a multi-day royal wedding.
          </p>
          <div className="gsap-pricing-hero-img aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-[#F5F6F8]">
            <img
              src={assetUrl('/portfolio/0I0A4123.webp')}
              alt="Traditional wedding ceremony documented by Sushma Digital Studio"
              className="w-full h-full object-cover"
              fetchPriority="high"
              decoding="sync"
            />
          </div>
        </div>
      </section>

      {/* Architectural Editorial Collections */}
      <section className="py-16 sm:py-24 bg-[#F5F6F8] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="gsap-pricing-grid grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`gsap-pricing-card h-full flex flex-col justify-between bg-white p-8 sm:p-10 border-t-2 ${
                  pkg.highlight ? 'border-[#D92F26]' : 'border-[#142C45]'
                }`}
              >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#64748B] font-medium">
                        {pkg.tag}
                      </span>
                      {pkg.highlight && (
                        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#D92F26]">
                          Signature
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-3xl text-[#142C45] font-normal mb-2">
                      {pkg.name}
                    </h2>
                    <p className="font-editorial-italic text-xl text-[#D92F26] mb-5">
                      {pkg.price}
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed pb-6 mb-6 border-b border-[#E2E6EC]">
                      {pkg.desc}
                    </p>

                    <ul className="space-y-3 mb-10">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="text-sm text-[#142C45] flex items-start gap-3">
                          <span className="text-[#D92F26] mt-1 text-xs">&mdash;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/book"
                    className={`w-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold py-4 transition-colors ${
                      pkg.highlight
                        ? 'bg-[#D92F26] hover:bg-[#c02820] text-white'
                        : 'bg-[#142C45] hover:bg-[#D92F26] text-white'
                    }`}
                  >
                    Request Custom Quote <ArrowRight size={14} />
                  </Link>
                </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        subtitle="Investment & Booking"
        title="Pricing & Retainer FAQ"
        description="Information regarding custom quotes, advance retainers, and deliverables."
        items={[
          {
            q: 'How do I receive an exact quote for my wedding dates?',
            a: 'Share your event dates, venue, and required services through our booking enquiry form or WhatsApp. Prabhu and our coordinator will prepare a tailored proposal within 24 hours.',
          },
          {
            q: 'Are travel and outstation charges included?',
            a: 'For events within Bangalore, standard coverage is included. Outstation weddings across Karnataka or India include transparent travel and accommodation arrangements discussed upfront.',
          },
        ]}
      />
      </div>
    </PageTransition>
  );
}
