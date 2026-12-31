import React, { useState, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { PageTransition } from '@/components/ui/motion';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { assetUrl, portfolioSrcSet } from '@/lib/utils';
import { IntroSketchBorder } from '@/components/home/IntroSketchBorder';
import weddingImg from '@assets/portfolio-wedding.webp';
import fashionImg from '@assets/portfolio-fashion.webp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

const FILM_REEL_PLATES = [
  { src: '/portfolio/0I0A3732.webp', title: 'Festive Rituals' },
  { src: '/portfolio/KRJ06111.webp', title: 'Bride & Groom Close-Up' },
  { src: '/portfolio/_RJJ5178.webp', title: 'Sangeet Night Lights' },
  { src: '/portfolio/_RJJ3402.webp', title: 'Family Blessings' },
  { src: '/portfolio/0I0A4123.webp', title: 'Traditional Ceremony' },
  { src: '/portfolio/KRJ06075.webp', title: 'Joyful Celebrations' },
  { src: '/portfolio/0I0A3445.webp', title: 'Grand Celebration' },
  { src: '/portfolio/KRJ06695.webp', title: 'Heritage Mandap' },
];

export default function Home() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = SERVICE_PLATES[activeServiceIdx];
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Opening logo-to-hero sequence (both desktop and mobile, when motion is enabled)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.gsap-hero-stagger', { y: 20, opacity: 0 });
        gsap.set('.gsap-hero-img', { scale: 1.08 });
        window.dispatchEvent(new CustomEvent('sushma:hero-reveal', { detail: { visible: false } }));

        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.gsap-hero-section',
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              window.dispatchEvent(
                new CustomEvent('sushma:hero-reveal', { detail: { visible: self.progress >= 0.65 } })
              );
            },
          },
        });

        introTl
          // 1-2. Smoothly enlarge the central logo dramatically
          .to('.gsap-intro-logo', { scale: 1.85, duration: 0.4, ease: 'power1.out' }, 0)
          // 3. Smoothly scale, dissolve and fade the logo away
          .to('.gsap-intro-logo', { scale: 2.4, opacity: 0, duration: 0.35, ease: 'power2.inOut' }, 0.4)
          // 4. Reveal the homepage hero and navbar only after the logo disappears
          .to('.gsap-intro-curtain', { opacity: 0, pointerEvents: 'none', duration: 0.4, ease: 'power2.out' }, 0.75)
          .to('.gsap-hero-img', { scale: 1, duration: 0.65, ease: 'power2.out' }, 0.75)
          .to('.gsap-hero-stagger', { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: 'power2.out' }, 0.9);
      });

      // Mobile (< 1024px) scroll-driven horizontal 35mm film-reel scrub (no pin)
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const reelSection = document.querySelector<HTMLElement>('.gsap-film-reel-section');
        const reelTrack = document.querySelector<HTMLElement>('.gsap-film-reel-track');
        if (reelSection && reelTrack) {
          gsap.to(reelTrack, {
            x: () => -(reelTrack.scrollWidth - window.innerWidth + 32),
            ease: 'none',
            scrollTrigger: {
              trigger: reelSection,
              start: 'top 85%',
              end: 'bottom 15%',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // Desktop (1024px+) subtle parallax & single pinned 35mm film-reel exhibition
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const reelSection = document.querySelector<HTMLElement>('.gsap-film-reel-section');
        const reelTrack = document.querySelector<HTMLElement>('.gsap-film-reel-track');
        if (reelSection && reelTrack) {
          gsap.to(reelTrack, {
            x: () => -(reelTrack.scrollWidth - window.innerWidth + 64),
            ease: 'none',
            scrollTrigger: {
              trigger: reelSection,
              start: 'top top',
              end: () => `+=${Math.max(700, reelTrack.scrollWidth - window.innerWidth)}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>('.gsap-layered-plate').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 10 },
            {
              yPercent: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('.gsap-parallax-img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });

      // Shared scroll-triggered storytelling reveals (all viewports with motion enabled)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Introductory cream section: staggered flanking portraits & central heading
        gsap.fromTo(
          '.gsap-intro-portrait',
          { y: 22, opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.gsap-intro-section',
              start: 'top 84%',
              once: true,
            },
          }
        );

        gsap.from('.gsap-intro-heading', {
          y: 16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: '.gsap-intro-section',
            start: 'top 82%',
            once: true,
          },
        });

        // Exhibition images: mask + opacity reveal
        gsap.utils.toArray<HTMLElement>('.gsap-exhibition-item').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20, opacity: 0, clipPath: 'inset(4% 0% 4% 0%)' },
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.75,
              ease: 'power2.out',
              clearProps: 'all',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // Editorial statement typography mask
        gsap.fromTo(
          '.gsap-statement-mask',
          { clipPath: 'inset(0 0 100% 0)', y: 16, opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.gsap-statement-mask',
              start: 'top 86%',
              once: true,
            },
          }
        );

        // Archive strip film-like horizontal wipe
        gsap.fromTo(
          '.gsap-archive-item',
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.gsap-archive-strip',
              start: 'top 85%',
              once: true,
            },
          }
        );

        // Founder portrait clip-path reveal + text stagger
        gsap.fromTo(
          '.gsap-founder-portrait',
          { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.gsap-founder-section',
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.from('.gsap-founder-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: '.gsap-founder-section',
            start: 'top 82%',
            once: true,
          },
        });

        // Closing contact section reveal + background scale settle
        gsap.fromTo(
          '.gsap-closing-bg',
          { scale: 1.1 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gsap-closing-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.from('.gsap-closing-reveal', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: '.gsap-closing-section',
            start: 'top 85%',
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
        title="Sushma Digital Studio | Fine-Art Wedding & Editorial Photography Bangalore"
        description="Sushma Digital Studio — 21+ years of luxury wedding photography, candid storytelling, 4K aerial cinematography, and live broadcast production in Bangalore led by State Honor Karnataka Chayarathna awardee Prabhu."
        canonical="https://sushmadigitalstudio.com/"
      />

      {/* 1. FULL-BLEED CINEMATIC EDITORIAL HERO */}
      <section className="gsap-hero-section relative min-h-[100dvh] w-full bg-[#FFFFFF] text-[#142C45] p-2 sm:p-3 flex">
        {/* Pure-white intro curtain with centered studio logo & vintage outer-edge sketch border */}
        <div className="gsap-intro-curtain flex motion-reduce:hidden fixed inset-0 z-[60] bg-[#FFFFFF] items-center justify-center overflow-hidden">
          <IntroSketchBorder />
          <img
            src={assetUrl('/logo.png')}
            alt="Sushma Digital Studio"
            className="gsap-intro-logo relative z-10 h-24 sm:h-28 lg:h-32 xl:h-36 w-auto max-w-[70vw] object-contain"
          />
        </div>

        {/* Rounded-2xl photographic canvas */}
        <div className="relative w-full min-h-[calc(100dvh-1rem)] sm:min-h-[calc(100dvh-1.5rem)] rounded-2xl overflow-hidden flex items-end">

        {/* Full-bleed background photograph */}
        <img
          src={weddingImg}
          alt="Sushma Digital Studio fine-art wedding photography in Bangalore"
          className="gsap-hero-img absolute inset-0 w-full h-full object-cover object-[center_22%] lg:object-center"
          fetchPriority="high"
          decoding="sync"
        />

        {/* Subtle editorial vignette for headline & floating UI contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.22) 0%, rgba(20,44,69,0.08) 45%, rgba(20,44,69,0.72) 100%)',
          }}
        />

        {/* Bottom-left oversized distressed Syne display headline */}
        <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 pb-8 sm:pb-12 md:pb-14 flex items-end justify-between gap-6">
          <h1 className="gsap-hero-stagger font-serif heading-grunge text-[clamp(2.4rem,10vw,7.5rem)] text-white font-extrabold uppercase leading-[0.88] tracking-[-0.03em] select-text">
            WE CAPTURE
            <br />
            CULTURE
          </h1>

          {/* Bottom-right dark cutout with circular social icon buttons */}
          <div className="gsap-hero-stagger hidden sm:inline-flex items-center gap-2.5 bg-[#FFFFFF] rounded-tl-2xl pl-4 pt-4 pb-1 pr-1 shrink-0 -mr-5 sm:-mr-8 md:-mr-12 -mb-8 sm:-mb-12 md:-mb-14">
            <a
              href="https://www.instagram.com/sushmadigitalstudio/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-[#142C45]/75 hover:text-[#142C45] hover:border-white/40 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a
              href="https://www.facebook.com/sushmadigitalstudio/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-[#142C45]/75 hover:text-[#142C45] hover:border-white/40 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href="https://wa.me/919845034567"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-[#142C45]/75 hover:text-[#142C45] hover:border-white/40 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </a>
          </div>
        </div>
        </div>
      </section>

      {/* 1B. DARK INTRODUCTORY EDITORIAL SECTION */}
      <section className="gsap-intro-section py-16 sm:py-24 bg-[#FFFFFF] text-[#142C45]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="gsap-intro-portrait lg:col-span-3">
            <div className="aspect-[3/4] overflow-hidden bg-[#FFFFFF] border border-[#142C45]/10">
              <img
                src={assetUrl('/portfolio/0I0A3419.webp')}
                srcSet={portfolioSrcSet('/portfolio/0I0A3419.webp')}
                sizes="(max-width: 1023px) 92vw, 24vw"
                alt="Royal wedding ceremony captured by Sushma Digital Studio"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="lg:col-span-6 text-center px-2 sm:px-6 py-4">
            <span className="gsap-intro-heading text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
              Sushma Digital Studio
            </span>
            <h2 className="gsap-intro-heading font-serif text-3xl sm:text-5xl text-[#142C45] font-normal leading-[1.12] mb-5">
              Dedicated To Making Your Dreams Come True.
            </h2>
            <p className="gsap-intro-heading text-[#142C45]/70 text-sm sm:text-base max-w-lg mx-auto leading-relaxed mb-7">
              Twenty-one years of preserving sacred rituals, unscripted emotion, and heirloom wedding portraiture across Bangalore and Karnataka.
            </p>
            <Link
              href="/about"
              className="gsap-intro-heading inline-flex items-center gap-2.5 border border-white/30 text-[#142C45] hover:border-white hover:bg-white hover:text-[#142C45] text-xs uppercase tracking-[0.2em] font-semibold px-7 py-3.5 transition-colors"
            >
              About Us <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gsap-intro-portrait lg:col-span-3">
            <div className="aspect-[3/4] overflow-hidden bg-[#FFFFFF] border border-[#142C45]/10">
              <img
                src={assetUrl('/portfolio/KRJ05992.webp')}
                srcSet={portfolioSrcSet('/portfolio/KRJ05992.webp')}
                sizes="(max-width: 1023px) 92vw, 24vw"
                alt="Pre-wedding couple portrait in natural light"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXHIBITION SEQUENCE: Dark asymmetric editorial columns */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] text-[#142C45]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 lg:min-h-[92dvh] flex items-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Left independent column */}
            <div className="flex flex-col gap-5">
              <div className="gsap-exhibition-item relative">
                <div className="w-full aspect-[16/10] max-h-[42vh] overflow-hidden bg-[#FFFFFF] rounded-lg">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[0].src)}
                    alt={EXHIBITION_PLATES[0].alt}
                    className="gsap-parallax-img w-full h-full object-cover object-[center_65%] block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#142C45]/10 pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[0].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#142C45]/55">
                    {EXHIBITION_PLATES[0].place}
                  </span>
                </div>
              </div>

              <div className="gsap-statement-mask pt-4">
                <p className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-[#142C45] leading-[1.15] mb-5">
                  Twenty-one years of preserving sacred rituals and unscripted emotion.
                </p>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#D92F26] hover:text-white transition-colors"
                >
                  View Full Portfolio <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right independent column */}
            <div className="flex flex-col gap-5">
              <div className="gsap-exhibition-item">
                <div className="w-full aspect-[16/9] max-h-[30vh] overflow-hidden bg-[#FFFFFF] rounded-lg">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[2].src)}
                    alt={EXHIBITION_PLATES[2].alt}
                    className="w-full h-full object-cover object-[center_18%] block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#142C45]/10 pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[2].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#142C45]/55">
                    {EXHIBITION_PLATES[2].place}
                  </span>
                </div>
              </div>

              <div className="gsap-exhibition-item relative">
                <div className="w-full aspect-[16/9] max-h-[30vh] overflow-hidden bg-[#FFFFFF] rounded-lg">
                  <img
                    src={assetUrl(EXHIBITION_PLATES[1].src)}
                    alt={EXHIBITION_PLATES[1].alt}
                    className="gsap-parallax-img w-full h-full object-cover object-[center_65%] block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between border-b border-[#142C45]/10 pb-2">
                  <span className="font-serif text-base sm:text-lg text-[#142C45]">
                    {EXHIBITION_PLATES[1].title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#142C45]/55">
                    {EXHIBITION_PLATES[1].place}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. SINGLE CONTINUOUS CINEMATIC 35MM FILM REEL */}
      <section className="gsap-film-reel-section py-14 sm:py-20 lg:h-[100dvh] lg:py-0 bg-[#FFFFFF] border-t border-[#142C45]/10 overflow-hidden flex flex-col justify-center">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 mb-8 sm:mb-10 flex items-baseline justify-between">
          <div>
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-1.5">
              Selected Archive
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#142C45] font-normal">
              Wedding Film Archive
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors"
          >
            Full Exhibition <ArrowRight size={14} />
          </Link>
        </div>

        {/* Full-width dark navy 35mm archival film base */}
        <div className="w-full bg-[#0B1726] border-y border-[#1E3552] py-3">
          {/* Top sprocket-hole perforation band */}
          <div aria-hidden="true" className="film-sprockets mb-3" />

          <div className="gsap-film-reel-track flex gap-5 sm:gap-7 px-5 sm:px-8 lg:px-12 pb-2 lg:pb-0 w-max">
            {FILM_REEL_PLATES.map((plate, i) => (
              <Link
                key={plate.src}
                href="/portfolio"
                className="group relative w-[78vw] sm:w-[46vw] lg:w-[320px] xl:w-[360px] shrink-0 snap-start bg-[#FFFFFF] p-2.5 border border-white/15 block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#08111C]">
                  <img
                    src={assetUrl(plate.src)}
                    srcSet={portfolioSrcSet(plate.src)}
                    sizes="(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 360px"
                    alt={plate.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-white/55">
                  <span>35MM &bull; {String(i + 1).padStart(2, '0')}A</span>
                  <span className="truncate ml-3">{plate.title}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom sprocket-hole perforation band */}
          <div aria-hidden="true" className="film-sprockets mt-3" />
        </div>
      </section>

      {/* 4. VINTAGE GALLERY EXHIBITION */}
      <section className="gsap-archive-strip py-14 sm:py-20 bg-[#FFFFFF] text-[#142C45]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 lg:pb-6 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible">
            {ARCHIVE_STRIP.map((item, idx) => (
              <Link
                key={item.src}
                href="/gallery"
                className={`gsap-archive-item group block shrink-0 w-[72vw] sm:w-[46vw] lg:w-auto snap-center transition-transform duration-500 ${
                  idx % 2 === 1 ? 'lg:translate-y-5' : ''
                }`}
              >
                <div className="bg-[#18181B] p-[5px] border border-[#09090B] shadow-[0_14px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:-translate-y-1.5 group-hover:shadow-[0_20px_42px_rgba(0,0,0,0.34)] transition-all duration-500">
                  <div className="border border-[#27272A] p-[3px] bg-[#111113] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
                    <div className="bg-[#1E1E22] p-3.5 sm:p-4 border border-[#09090B] shadow-[inset_0_2px_6px_rgba(0,0,0,0.75)]">
                      <div className="aspect-[3/4] overflow-hidden bg-[#09090B] p-[2px] ring-1 ring-[#D4AF37]/85 shadow-[0_0_0_1px_rgba(0,0,0,0.7)]">
                        <div className="w-full h-full overflow-hidden">
                          <img
                            src={assetUrl(item.src)}
                            alt={item.label}
                            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#142C45]/65 group-hover:text-[#142C45] transition-colors">
                  {item.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER PHOTOGRAPHIC SECTION */}
      <section className="gsap-founder-section py-12 sm:py-20 bg-[#FFFFFF] text-white">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative px-[9%] py-[12%] drop-shadow-[0_24px_40px_rgba(20,44,69,0.28)]">
              <div className="gsap-founder-portrait aspect-[4/5] overflow-hidden bg-[#0E2034]">
                <img
                  src={assetUrl('/founder-portrait.jpg')}
                  alt="Prabhu, Founder of Sushma Digital Studio"
                  className="gsap-parallax-img w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <img
                src={assetUrl('/ornate-gold-frame.png')}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-fill z-10"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="gsap-founder-reveal text-[#258FEA] text-xs uppercase tracking-[0.25em] font-semibold block mb-4">
              Prabhu &bull; State Honor &ldquo;Karnataka Chayarathna&rdquo;
            </span>
            <blockquote className="gsap-founder-reveal font-editorial-italic text-2xl sm:text-3xl text-[#142C45] leading-relaxed mb-8">
              &ldquo;{TESTIMONIALS_DATA[0].content}&rdquo;
            </blockquote>
            <p className="gsap-founder-reveal text-xs uppercase tracking-[0.2em] text-[#142C45]/70 mb-8">
              {TESTIMONIALS_DATA[0].name} &mdash; {TESTIMONIALS_DATA[0].role}
            </p>
            <Link
              href="/about"
              className="gsap-founder-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] border-b border-[#142C45]/30 pb-1.5 hover:border-[#142C45] transition-colors"
            >
              About the Studio <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. MINIMAL CONTACT ENDING */}
      <section className="gsap-closing-section relative py-20 sm:py-28 bg-[#142C45] text-white overflow-hidden">
        <img
          src={assetUrl('/portfolio/KRJ08273.webp')}
          alt="Outdoor couple session by Sushma Digital Studio"
          className="gsap-closing-bg absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#142C45]/55 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
          <h2 className="gsap-closing-reveal font-serif text-3xl sm:text-5xl text-white font-normal leading-[1.15] mb-6">
            Reserve Your Dates.
          </h2>
          <div className="gsap-closing-reveal flex flex-wrap items-center justify-center gap-4">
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
      </div>
    </PageTransition>
  );
}
