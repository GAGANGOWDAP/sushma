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
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { assetUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.gsap-testimonials-hero-stagger',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.gsap-testimonials-hero-img',
          { scale: 1.04, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.gsap-testimonial-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.gsap-testimonials-grid',
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.gsap-testimonials-parallax',
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gsap-testimonials-parallax',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="Client Stories & Testimonials | Sushma Digital Studio"
        description="Read genuine client stories from Bangalore weddings, corporate summits, and family milestones documented by Prabhu and Sushma Digital Studio."
        canonical="https://sushmadigitalstudio.com/testimonials"
      />

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-14 sm:pb-20 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="gsap-testimonials-hero-stagger">
              <Breadcrumbs />
            </div>
            <span className="gsap-testimonials-hero-stagger text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              Client Words
            </span>
            <h1 className="gsap-testimonials-hero-stagger font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
              Stories from Our Families &amp; Partners
            </h1>
            <p className="gsap-testimonials-hero-stagger text-[#475569] text-base sm:text-lg max-w-2xl leading-relaxed">
              Reflections from couples, families, and event directors across Karnataka who entrusted us with their most meaningful celebrations.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="gsap-testimonials-parallax aspect-[16/10] w-full overflow-hidden bg-[#F5F6F8]">
              <img
                src={assetUrl('/portfolio/KRJJ3948.webp')}
                alt="Sacred garlands ceremony documented by Sushma Digital Studio"
                className="gsap-testimonials-hero-img w-full h-full object-cover"
                fetchPriority="high"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Pull-Quotes */}
      <section className="py-16 sm:py-24 bg-[#F5F6F8] border-b border-[#E2E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="gsap-testimonials-grid grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {TESTIMONIALS_DATA.map((item) => (
              <blockquote
                key={item.name}
                className="gsap-testimonial-item border-l-2 border-[#D92F26] pl-6 sm:pl-8 py-2"
              >
                <p className="font-editorial-italic text-xl sm:text-2xl text-[#142C45] leading-relaxed mb-6">
                  &ldquo;{item.content}&rdquo;
                </p>
                <footer>
                  <p className="text-sm font-semibold text-[#142C45]">{item.name}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#64748B] mt-1">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#142C45] font-normal">
                Planning an upcoming celebration?
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                Share your dates with Prabhu and our studio team.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors self-start sm:self-auto"
            >
              Enquire Now <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <FAQSection
        subtitle="Client Experience"
        title="Working With Our Studio"
        description="What families can expect before, during, and after their celebration."
        items={[
          {
            q: 'How soon do we receive our edited wedding photographs?',
            a: 'We share a curated preview within days of your celebration, followed by your complete color-graded digital master gallery and handcrafted archival album.',
          },
          {
            q: 'Can we meet Prabhu in person before booking?',
            a: 'Yes. We welcome you to visit our Vijayanagar, Bangalore studio to view physical heirloom albums and discuss your event schedule.',
          },
        ]}
      />
      </div>
    </PageTransition>
  );
}
