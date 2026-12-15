import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { assetUrl } from '@/lib/utils';
import weddingImg from '@assets/portfolio-wedding.jpg';
import fashionImg from '@assets/portfolio-fashion.jpg';

const EXHIBITION_PLATES = [
  {
    src: '/portfolio/0I0A3419.webp',
    alt: 'Royal wedding ceremony captured by Sushma Digital Studio',
    title: 'Royal Wedding Ceremony',
    place: 'Bangalore',
  },
  {
    src: '/portfolio/KRJ05992.webp',
    alt: 'Pre-wedding couple portrait in natural light',
    title: 'Pre-Wedding Editorial',
    place: 'Heritage Estate',
  },
  {
    src: '/portfolio/0I0A3726-Edit.webp',
    alt: 'Bridal fine-art portraiture in traditional silk attire',
    title: 'Bridal Portraiture',
    place: 'Vijayanagar',
  },
];

const SERVICE_PLATES = [
  {
    number: '01',
    title: 'Wedding & Candid Storytelling',
    img: weddingImg,
    alt: 'Traditional wedding ceremony',
  },
  {
    number: '02',
    title: 'Pre-Wedding & Couple Cinema',
    img: assetUrl('/portfolio/KRJ06075.webp'),
    alt: 'Pre-wedding couple portrait',
  },
  {
    number: '03',
    title: 'Portraiture, Baby & Matrimony',
    img: fashionImg,
    alt: 'Editorial studio portraiture',
  },
  {
    number: '04',
    title: 'Live Broadcast, LED Wall & 4K Drone',
    img: assetUrl('/portfolio/KRJJ3948.webp'),
    alt: 'Grand mandap and live event production',
  },
];

const ARCHIVE_STRIP = [
  { src: '/portfolio/0I0A3445.webp', label: 'Grand Mandap' },
  { src: '/portfolio/0I0A3971.webp', label: 'Sacred Nuptials' },
  { src: '/portfolio/KRJ06695.webp', label: 'Heritage Rituals' },
  { src: '/portfolio/KRJ08037.webp', label: 'Evening Reception' },
];

export default function Home() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = SERVICE_PLATES[activeServiceIdx];

  return (
    <PageTransition>
      <SEO
        title="Sushma Digital Studio | Fine-Art Wedding & Editorial Photography Bangalore"
        description="Sushma Digital Studio — 21+ years of luxury wedding photography, candid storytelling, 4K aerial cinematography, and live broadcast production in Bangalore led by State Honor Karnataka Chayarathna awardee Prabhu."
        canonical="https://sushmadigitalstudio.com/"
      />

      {/* 1. IMMERSIVE PHOTOGRAPHIC OPENING */}
      <section className="relative h-[100dvh] min-h-[580px] w-full overflow-hidden bg-[#142C45] flex items-end">
        <img
          src={weddingImg}
          alt="Sushma Digital Studio fine-art wedding photography in Bangalore"
          className="absolute inset-0 w-full h-full object-cover object-[center_25%] lg:object-center"
          fetchPriority="high"
          decoding="sync"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.2) 0%, rgba(20,44,69,0.15) 50%, rgba(20,44,69,0.82) 100%)',
          }}
        />
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 pb-12 sm:pb-16 pt-24">
          <FadeIn>
            <p className="text-white/80 text-[11px] uppercase tracking-[0.28em] font-medium mb-3">
              Sushma Digital Studio &bull; Bangalore &bull; Est. 2005
            </p>
            <h1 className="font-serif text-[clamp(2rem,4.2vw,3.75rem)] text-white font-normal leading-[1.08] max-w-2xl mb-6">
              Professional Wedding Photography &amp; Event Production in Bangalore
            </h1>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] active:opacity-90 text-white text-xs uppercase tracking-[0.2em] font-semibold px-7 py-3.5 transition-colors duration-200"
            >
              Explore Archive <ArrowRight size={14} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 2. EXHIBITION SEQUENCE: Staggered independent editorial columns */}
      <section className="py-12 sm:py-16 bg-[#FFFFFF]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
            {/* Left independent column */}
            <div className="flex flex-col gap-8">
              <div>
                <div className="w-full overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[0].src)}
                    alt={EXHIBITION_PLATES[0].alt}
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#E2E6EC] pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[0].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                    {EXHIBITION_PLATES[0].place}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <p className="font-serif text-2xl sm:text-3xl text-[#142C45] leading-snug mb-4">
                  Twenty-one years of preserving sacred rituals and unscripted emotion.
                </p>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#D92F26] hover:text-[#142C45] transition-colors"
                >
                  View Full Portfolio <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right independent column */}
            <div className="flex flex-col gap-8">
              <div>
                <div className="w-full overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[2].src)}
                    alt={EXHIBITION_PLATES[2].alt}
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#E2E6EC] pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[2].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                    {EXHIBITION_PLATES[2].place}
                  </span>
                </div>
              </div>

              <div>
                <div className="w-full overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[1].src)}
                    alt={EXHIBITION_PLATES[1].alt}
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#E2E6EC] pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[1].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                    {EXHIBITION_PLATES[1].place}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES THROUGH PHOTOGRAPHY */}
      <section className="py-12 sm:py-20 bg-[#F5F6F8] border-t border-b border-[#E2E6EC]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-white">
              <img
                src={activeService.img}
                alt={activeService.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-6">
              Disciplines
            </span>
            <div className="divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
              {SERVICE_PLATES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.number}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left py-4 pl-3 border-l-2 flex items-baseline gap-4 transition-colors ${
                      isActive ? 'border-[#D92F26] text-[#142C45]' : 'border-transparent text-[#64748B] hover:text-[#142C45]'
                    }`}
                  >
                    <span className="font-serif text-xs text-[#D92F26]">{svc.number}</span>
                    <span className="font-serif text-lg sm:text-xl">{svc.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
              >
                All Services <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARCHIVE STRIP */}
      <section className="py-12 sm:py-20 bg-[#FFFFFF]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ARCHIVE_STRIP.map((item) => (
              <Link key={item.src} href="/gallery" className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl(item.src)}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-[#64748B] group-hover:text-[#142C45]">
                  {item.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER PHOTOGRAPHIC SECTION */}
      <section className="py-12 sm:py-20 bg-[#142C45] text-white">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-[#0E2034]">
              <img
                src={assetUrl('/founder-portrait.jpg')}
                alt="Prabhu, Founder of Sushma Digital Studio"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="text-[#258FEA] text-xs uppercase tracking-[0.25em] font-semibold block mb-4">
              Prabhu &bull; State Honor &ldquo;Karnataka Chayarathna&rdquo;
            </span>
            <blockquote className="font-editorial-italic text-2xl sm:text-3xl text-white/95 leading-relaxed mb-8">
              &ldquo;{TESTIMONIALS_DATA[0].content}&rdquo;
            </blockquote>
            <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-8">
              {TESTIMONIALS_DATA[0].name} &mdash; {TESTIMONIALS_DATA[0].role}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white border-b border-white/40 pb-1.5 hover:border-white transition-colors"
            >
              About the Studio <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. MINIMAL CONTACT ENDING */}
      <section className="relative py-20 sm:py-28 bg-[#142C45] text-white overflow-hidden border-t border-white/10">
        <img
          src={assetUrl('/portfolio/KRJ08273.webp')}
          alt="Outdoor couple session by Sushma Digital Studio"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          loading="lazy"
          decoding="async"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal leading-[1.15] mb-6">
            Reserve Your Dates.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-3.5 transition-colors"
            >
              Enquire Now <ArrowRight size={14} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-white/40 hover:border-white text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-3.5 transition-colors"
            >
              Contact Studio
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
