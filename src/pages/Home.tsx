import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { assetUrl } from '@/lib/utils';
import weddingImg from '@assets/portfolio-wedding.jpg';
import fashionImg from '@assets/portfolio-fashion.jpg';

const HERO_VIDEOS = [
  assetUrl('/videos/video_1.mp4'),
  assetUrl('/videos/video_2.mp4'),
];

const FEATURED_WORKS = [
  {
    src: '/portfolio/0I0A3419.webp',
    alt: 'Royal wedding ceremony captured by Sushma Digital Studio',
    caption: 'Royal Wedding Ceremony',
    location: 'Bangalore Palace Grounds',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/portfolio/KRJ05992.webp',
    alt: 'Intimate pre-wedding couple portrait in natural light',
    caption: 'Pre-Wedding Editorial',
    location: 'Heritage Estate',
    aspect: 'aspect-[16/10]',
  },
  {
    src: '/portfolio/0I0A3726-Edit.webp',
    alt: 'Bridal fine-art portraiture in traditional silk attire',
    caption: 'Bridal Portraiture',
    location: 'Vijayanagar Studio',
    aspect: 'aspect-[4/5]',
  },
];

const EDITORIAL_SERVICES = [
  {
    number: '01',
    title: 'Wedding & Candid Storytelling',
    desc: 'Complete multi-day wedding documentation blending traditional rituals, unscripted candid emotion, and 4K cinema.',
    img: weddingImg,
    alt: 'Traditional South Indian wedding ceremony',
  },
  {
    number: '02',
    title: 'Pre-Wedding & Couple Cinema',
    desc: 'Editorial concept direction and natural-light couple portraiture across heritage and outdoor locations.',
    img: assetUrl('/portfolio/KRJ05992.webp'),
    alt: 'Pre-wedding couple portrait',
  },
  {
    number: '03',
    title: 'Portraiture, Baby & Matrimony',
    desc: 'Timeless studio and natural-light portraits for milestones, fashion portfolios, and matrimony profiles.',
    img: fashionImg,
    alt: 'Editorial studio portraiture',
  },
  {
    number: '04',
    title: 'Live Broadcast, LED Wall & 4K Drone',
    desc: 'Multi-camera HD live video mixing, webcast streaming, indoor/outdoor LED walls, and aerial cinematography.',
    img: assetUrl('/portfolio/0I0A3445.webp'),
    alt: 'Grand mandap and live event production',
  },
];

const SIGNATURE_GALLERY = [
  { src: '/portfolio/0I0A3445.webp', label: 'Grand Mandap' },
  { src: '/portfolio/0I0A3971.webp', label: 'Sacred Nuptials' },
  { src: '/portfolio/KRJ06695.webp', label: 'Heritage Rituals' },
  { src: '/portfolio/KRJ08037.webp', label: 'Evening Reception' },
];

export default function Home() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [videoIdx, setVideoIdx] = useState(0);
  const activeService = EDITORIAL_SERVICES[activeServiceIdx];

  return (
    <PageTransition>
      <SEO
        title="Sushma Digital Studio | Luxury Wedding & Editorial Photography Bangalore"
        description="Sushma Digital Studio — 21+ years of luxury wedding photography, candid storytelling, 4K aerial cinematography, and live broadcast production in Bangalore led by State Honor Karnataka Chayarathna awardee Prabhu."
        canonical="https://sushmadigitalstudio.com/"
      />

      {/* 1. HERO: Full-screen cinematic video */}
      <section className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-[#142C45] flex items-end">
        <video
          key={HERO_VIDEOS[videoIdx]}
          src={HERO_VIDEOS[videoIdx]}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.35) 0%, rgba(20,44,69,0.25) 45%, rgba(20,44,69,0.88) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-14 sm:pb-20 pt-28">
          <FadeIn>
            <p className="text-white/80 text-[11px] sm:text-xs uppercase tracking-[0.28em] font-medium mb-4">
              Bangalore &bull; Est. 2005 &bull; 21+ Years of Legacy
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] text-white font-normal tracking-tight leading-[1.1] max-w-2xl mb-8">
              Professional Wedding Photography &amp; Event Production in Bangalore
            </h1>
            <div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors duration-300"
              >
                Explore Portfolio <ArrowRight size={15} />
              </Link>
              <p className="text-white/80 text-xs sm:text-sm font-light tracking-wide mt-5">
                Led by State Honor &ldquo;Karnataka Chayarathna&rdquo; Awardee Prabhu
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. INTRODUCTION: Refined studio introduction with asymmetric composition */}
      <section className="py-14 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn className="lg:col-span-7">
              <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-4">
                The Studio
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal leading-[1.18] mb-6">
                Documenting life&rsquo;s most sacred celebrations with quiet dignity and cinematic precision.
              </h2>
              <p className="text-[#475569] text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
                Founded in Vijaynagar, Bangalore, Sushma Digital Studio has spent over two decades preserving multi-generational weddings, cultural milestones, and distinguished public events across Karnataka.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#E2E6EC] max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#142C45]">21+</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">Years Experience</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#142C45]">1,500+</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">Events Covered</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#D92F26]">State</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">Honor Awardee</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl('/founder-portrait.jpg')}
                    alt="Prabhu, Founder of Sushma Digital Studio"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#64748B] mt-4">
                  Prabhu &mdash; Founder &amp; Principal Photographer
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. FEATURED WORK: Large editorial photography showcase */}
      <section className="py-14 sm:py-24 bg-[#F5F6F8] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
                Selected Works
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal">
                Editorial Showcase
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
            >
              View Full Portfolio <ArrowRight size={14} />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {FEATURED_WORKS.map((work, idx) => (
              <FadeIn key={work.src} delay={0.08 * idx}>
                <Link href="/portfolio" className="block group">
                  <figure>
                    <div className="aspect-[4/5] overflow-hidden bg-white">
                      <img
                        src={assetUrl(work.src)}
                        alt={work.alt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="mt-4 flex items-baseline justify-between gap-3 border-b border-[#E2E6EC] pb-3">
                      <span className="font-serif text-lg text-[#142C45] group-hover:text-[#D92F26] transition-colors">{work.caption}</span>
                      <span className="text-xs text-[#64748B] uppercase tracking-wider shrink-0">{work.location}</span>
                    </figcaption>
                  </figure>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PHOTOGRAPHY SERVICES: Image-led editorial presentation */}
      <section className="py-14 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="mb-14 max-w-2xl">
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
              Craft &amp; Services
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal">
              Comprehensive Visual Storytelling
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
              {EDITORIAL_SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.number}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left py-6 sm:py-7 pl-4 -ml-4 border-l-2 group transition-colors flex items-start gap-5 ${
                      isActive ? 'border-[#D92F26]' : 'border-transparent'
                    }`}
                  >
                    <span
                      className={`font-serif text-sm pt-1 transition-colors ${
                        isActive ? 'text-[#D92F26]' : 'text-[#64748B]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`font-serif text-xl sm:text-2xl transition-colors ${
                          isActive ? 'text-[#142C45]' : 'text-[#475569] group-hover:text-[#142C45]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#F5F6F8]">
                <img
                  src={activeService.img}
                  alt={activeService.alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-6 flex items-center justify-between">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
                >
                  Explore All Services <ArrowRight size={14} />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#258FEA] hover:text-[#142C45] transition-colors"
                >
                  Request Quote <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE PORTFOLIO: Curated, immersive gallery */}
      <section className="py-14 sm:py-24 bg-[#F5F6F8] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
                Curated Archive
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal">
                Signature Moments
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
            >
              Open Full Gallery <ArrowRight size={14} />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SIGNATURE_GALLERY.map((item, idx) => (
              <FadeIn key={item.src} delay={idx * 0.06}>
                <Link href="/gallery" className="group block">
                  <div className="aspect-[3/4] overflow-hidden bg-white">
                    <img
                      src={assetUrl(item.src)}
                      alt={item.label}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#475569] group-hover:text-[#142C45] transition-colors">
                    {item.label}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDIO STORY: Visually rich founder & award legacy */}
      <section className="py-14 sm:py-24 bg-[#142C45] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#0E2034] p-2">
                <img
                  src={assetUrl('/awards/award-karnataka-chayarathna-2022.jpg')}
                  alt="Karnataka Chayarathna 2022 State Honor Award"
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="lg:col-span-6">
              <span className="text-[#258FEA] text-xs uppercase tracking-[0.25em] font-semibold block mb-4">
                Heritage &amp; Recognition
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal leading-[1.18] mb-6">
                Honored by the State, Trusted by Generations.
              </h2>
              <p className="text-white/80 text-base leading-relaxed mb-8">
                Recipient of the prestigious <strong className="text-white font-medium">Karnataka Chayarathna</strong>, <strong className="text-white font-medium">Chhaya Shree</strong>, and <strong className="text-white font-medium">Chhaya Ratna</strong> honors, Prabhu has been entrusted to photograph Karnataka&rsquo;s Chief Ministers, Governors, and cultural icons alongside hundreds of family weddings.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white hover:text-[#258FEA] transition-colors border-b border-white/30 pb-1.5"
              >
                Read Studio Story <ArrowRight size={14} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS: Minimal, editorial presentation */}
      <section className="py-14 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="mb-14">
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
              Client Words
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal">
              Stories from Our Families
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {TESTIMONIALS_DATA.slice(0, 2).map((item, idx) => (
              <FadeIn key={item.name} delay={idx * 0.1}>
                <blockquote className="border-l-2 border-[#D92F26] pl-6 sm:pl-8">
                  <p className="font-serif italic text-lg sm:text-xl text-[#142C45] leading-relaxed mb-6">
                    &ldquo;{item.content}&rdquo;
                  </p>
                  <footer>
                    <p className="text-sm font-semibold text-[#142C45]">{item.name}</p>
                    <p className="text-xs uppercase tracking-wider text-[#64748B] mt-0.5">{item.role}</p>
                  </footer>
                </blockquote>
              </FadeIn>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
            >
              Read More Client Stories <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA: Strong photographic background with refined enquiry invitation */}
      <section className="relative py-28 sm:py-36 bg-[#142C45] text-white overflow-hidden">
        <img
          src={assetUrl('/portfolio/KRJ08273.webp')}
          alt="Outdoor couple session by Sushma Digital Studio"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          loading="lazy"
          decoding="async"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-white/80 text-xs uppercase tracking-[0.28em] font-semibold block mb-4">
              Reserve Your Date
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.15] mb-6">
              Let Us Preserve Your Celebration.
            </h2>
            <p className="text-white/80 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Our calendar books several months in advance for weddings and major productions. Share your dates with Prabhu and our studio team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-colors"
              >
                Enquire Now <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-white/40 hover:border-white text-white text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-colors"
              >
                Visit Studio
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
