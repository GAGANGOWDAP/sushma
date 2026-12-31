import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { assetUrl } from '@/lib/utils';
import { FAQSection } from '@/components/common/FAQSection';

class FlipbookErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

import founderImg from '@assets/founder-portrait.webp';
import awardChhayaRatna from '@assets/award-chhaya-ratna.webp';
import awardKarnatakaChayarathna from '@assets/award-karnataka-chayarathna-2022.webp';
import awardNationalCertificate from '@assets/award-ncvt-national-certificate.webp';
import awardChhayaShreeCert from '@assets/award-chhaya-shree-certificate.webp';

import leader1 from '@assets/leader-1.webp';
import leader2 from '@assets/leader-2.webp';
import leader3 from '@assets/leader-3.webp';
import leader4 from '@assets/leader-4.webp';
import leader5 from '@assets/leader-5.webp';
import leader6 from '@assets/leader-6.webp';
import leader7 from '@assets/leader-7.webp';
import leader8 from '@assets/leader-8.webp';
import leader9 from '@assets/leader-9.webp';
import leader10 from '@assets/leader-10.webp';
import leader11 from '@assets/leader-11.webp';
import leader12 from '@assets/leader-12.webp';
import leader13 from '@assets/leader-13.webp';
import leader14 from '@assets/leader-14.webp';
import leader15 from '@assets/leader-15.webp';

const AWARDS = [
  {
    title: 'Karnataka Chayarathna (2022)',
    issuer: 'Karnataka Photographers Association',
    desc: 'State-level honor recognizing over two decades of distinguished contribution to wedding, cultural, and documentary photography.',
    img: awardKarnatakaChayarathna,
  },
  {
    title: 'Chhaya Ratna Award',
    issuer: 'State Photography Guild',
    desc: 'Awarded for artistic excellence, technical mastery in portraiture, and consistent dedication to visual storytelling.',
    img: awardChhayaRatna,
  },
  {
    title: 'Chhaya Shree Certificate',
    issuer: 'Karnataka Photography Federation',
    desc: 'Recognition for leadership and craftsmanship in traditional and contemporary ceremony documentation.',
    img: awardChhayaShreeCert,
  },
  {
    title: 'NCVT National Trade Certificate',
    issuer: 'Government of India',
    desc: 'Certified national qualification in photography, lighting, and studio craft.',
    img: awardNationalCertificate,
  },
];

const LEADERS_GALLERY = [
  leader1, leader2, leader3, leader4, leader5,
  leader6, leader7, leader8, leader9, leader10,
  leader11, leader12, leader13, leader14, leader15,
];

export default function About() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [awardLightboxIdx, setAwardLightboxIdx] = useState<number | null>(null);
  const [bookSpread, setBookSpread] = useState<number>(0); // 0: closed cover, 1: awards 1-2, 2: awards 3-4, 3: back cover
  const [isBookPaused, setIsBookPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isBookPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setBookSpread((s) => (s >= 3 ? 0 : s + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isBookPaused]);

  const turnPrevPage = () => setBookSpread((s) => Math.max(0, s - 1));
  const turnNextPage = () => setBookSpread((s) => Math.min(3, s + 1));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gsap-about-stagger', {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
        });

        gsap.fromTo(
          '.gsap-about-portrait',
          { scale: 1.03, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out', clearProps: 'all' }
        );

        const panelScroller =
          window.innerWidth >= 1024 && rightPanelRef.current ? rightPanelRef.current : undefined;

        gsap.from('.gsap-about-milestone', {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: '.gsap-about-milestones',
            scroller: panelScroller,
            start: 'top 86%',
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('.gsap-commission-plate').forEach((el) => {
          gsap.from(el, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: el,
              scroller: panelScroller,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.gsap-about-parallax',
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gsap-about-parallax',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Dual 35mm Film Reels moving in opposite directions, linked to rightPanelRef scroll
        gsap.fromTo(
          '.gsap-reel-1',
          { xPercent: 0 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gsap-reels-stage',
              scroller: rightPanelRef.current || undefined,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          '.gsap-reel-2',
          { xPercent: -14 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gsap-reels-stage',
              scroller: rightPanelRef.current || undefined,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    setAwardLightboxIdx(null);
  }, []);
  const nextImage = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % LEADERS_GALLERY.length));
  }, []);
  const prevImage = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + LEADERS_GALLERY.length) % LEADERS_GALLERY.length));
  }, []);

  useEffect(() => {
    if (lightboxIdx === null && awardLightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (lightboxIdx !== null && e.key === 'ArrowRight') nextImage();
      if (lightboxIdx !== null && e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, awardLightboxIdx, closeLightbox, nextImage, prevImage]);

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="About Prabhu & Sushma Digital Studio | 21+ Years in Bangalore"
        description="Meet Prabhu, State Honor Karnataka Chayarathna awardee and founder of Sushma Digital Studio in Vijayanagar, Bangalore. Discover our 21+ year photography journey, national certifications, and heritage."
        canonical="https://sushmadigitalstudio.com/about"
      />

      {/* 1. DARK STICKY SPLIT-SCREEN EDITORIAL STORY */}
      <section className="pt-[88px] md:pt-4 p-3 sm:p-4 bg-[#FFFFFF] text-[#142C45] border-b border-[#142C45]/10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
          {/* Left Sticky Photographic Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] relative rounded-2xl overflow-hidden bg-[#F8FAFC] border border-[#142C45]/10 min-h-[52vh] sm:min-h-[60vh]">
            <img
              src={founderImg}
              alt="Prabhu, Founder of Sushma Digital Studio"
              className="gsap-about-portrait gsap-about-parallax w-full h-full object-cover object-top"
              fetchPriority="high"
              decoding="sync"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,44,69,0.18) 0%, rgba(20,44,69,0.1) 45%, rgba(20,44,69,0.82) 100%)',
              }}
            />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 z-10">
              <h1 className="gsap-about-stagger font-serif heading-grunge text-[2.25rem] sm:text-[clamp(2.75rem,5.5vw,5rem)] text-white font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
                ABOUT
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/90 mt-1.5 sm:mt-2 leading-snug">
                Prabhu &mdash; Founder &amp; Principal Photographer
              </p>
            </div>
          </div>

          {/* Right Independently Scrollable Editorial Column */}
          <div
            ref={rightPanelRef}
            className="lg:col-span-7 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto lg:scroll-smooth lg:snap-y lg:snap-mandatory lg:pr-2 flex flex-col gap-12 lg:gap-0"
          >
            <div className="shrink-0 lg:min-h-[calc(100vh-2rem)] lg:snap-start flex flex-col justify-between gap-3">
            {/* Top Row: Headline Card + Visual Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-7 bg-[#FFFFFF] border border-[#142C45]/10 rounded-xl p-5 sm:p-6 flex flex-col justify-center">
                <h2 className="gsap-about-stagger font-serif text-2xl sm:text-3xl text-[#142C45] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] mb-4">
                  Wedding Storytelling Reimagined
                </h2>
                <p className="text-sm sm:text-base text-[#142C45]/70 leading-relaxed">
                  Where timeless Karnataka traditions meet cinematic visual craft. We preserve sacred rituals and unscripted emotion that outlive trends.
                </p>
              </div>
              <div className="md:col-span-5 relative rounded-xl overflow-hidden border border-[#142C45]/10 bg-[#FFFFFF] min-h-[210px]">
                <img
                  src={assetUrl('/portfolio/0I0A3419.webp')}
                  alt="Sushma Digital Studio wedding ceremony"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle Row: 3-Column Trust & Milestone Strip */}
            <div className="gsap-about-milestones grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="gsap-about-milestone bg-[#FFFFFF] border border-[#142C45]/10 rounded-xl p-5 text-center">
                <p className="text-[11px] tracking-[0.25em] text-[#142C45]/60 mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
                <p className="font-serif text-base font-extrabold uppercase tracking-wide text-[#142C45]">Clients Say</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#142C45]/55 mt-1">1,500+ Celebrations</p>
              </div>
              <div className="gsap-about-milestone bg-[#FFFFFF] border border-[#142C45]/10 rounded-xl p-5 text-center">
                <p className="text-[11px] tracking-[0.25em] text-[#142C45]/60 mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
                <p className="font-serif text-base font-extrabold uppercase tracking-wide text-[#142C45]">State Honor</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#142C45]/55 mt-1">Karnataka Chayarathna</p>
              </div>
              <div className="gsap-about-milestone bg-[#FFFFFF] border border-[#142C45]/10 rounded-xl p-5 text-center">
                <p className="text-[11px] tracking-[0.25em] text-[#142C45]/60 mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
                <p className="font-serif text-base font-extrabold uppercase tracking-wide text-[#142C45]">Our Studio</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#142C45]/55 mt-1">Est. 2005 Bangalore</p>
              </div>
            </div>

            {/* Bottom Row: Visual Card + Our Story Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1">
              <div className="md:col-span-5 relative rounded-xl overflow-hidden border border-[#142C45]/10 bg-[#FFFFFF] min-h-[180px]">
                <img
                  src={assetUrl('/portfolio/0I0A4123.webp')}
                  alt="Sushma Digital Studio candid portraiture"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-7 bg-[#FFFFFF] border border-[#142C45]/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#142C45] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] mb-4">
                    Our Story
                  </h2>
                  <p className="text-sm sm:text-base text-[#142C45]/70 leading-relaxed mb-6">
                    Born in Bangalore in 2005 at RPC Layout, Vijayanagar, Sushma Digital Studio is led by State Honor awardee Prabhu. From intimate pre-wedding portraits to 4K aerial cinematography and multi-camera live broadcasts, every assignment is crafted with patience and respect for tradition.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2.5 bg-[#D92F26] hover:bg-[#c02820] text-white text-[11px] uppercase tracking-[0.18em] font-semibold px-6 py-3 rounded-md transition-colors"
                  >
                    Enquire for Dates <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2.5 border border-white/20 hover:border-white text-[#142C45] text-[11px] uppercase tracking-[0.18em] font-semibold px-6 py-3 rounded-md transition-colors"
                  >
                    View Portfolio
                  </Link>
                </div>
              </div>
            </div>
            </div>

      {/* 2. REACT PAGEFLIP HARDCOVER AWARDS BOOK */}
      <div className="shrink-0 lg:min-h-[calc(100vh-2rem)] lg:snap-start py-10 sm:py-12 lg:py-6 flex flex-col justify-center bg-[#FFFFFF] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
          <div className="text-center mb-5 sm:mb-6 lg:mb-4 max-w-xl">
            <span className="text-[#258FEA] text-xs uppercase tracking-[0.25em] font-semibold block mb-1.5">
              Recognition Archive
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-4xl text-[#142C45] font-normal">
              Awards &amp; Certifications
            </h2>
          </div>

          {/* Physical 3D Interactive Book (auto-turns like a video, pauses on hover, click to turn) */}
          <div
            className="w-full flex justify-center"
            style={{ perspective: '2200px' }}
            onMouseEnter={() => setIsBookPaused(true)}
            onMouseLeave={() => setIsBookPaused(false)}
          >
            <div
              className="relative w-full max-w-[360px] lg:max-w-[420px] h-[420px] sm:h-[460px] lg:h-[min(500px,calc(100vh-10rem))] bg-[#0D2137] border-r-[8px] border-b-[6px] border-[#DDD6C7] shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Visible hardcover spine */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-4 z-50 bg-gradient-to-r from-[#07111C] via-[#1C3B5E] to-[#0B1929] shadow-[2px_0_8px_rgba(0,0,0,0.45)]"
              />

              {/* Back Hardcover (base layer) */}
              <div
                onClick={() => setBookSpread(0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setBookSpread(0)}
                aria-label="Return to front cover"
                className="absolute inset-0 bg-[#0D2137] p-8 flex flex-col items-center justify-center text-center border border-[#C8A96A]/35 cursor-pointer"
                style={{ zIndex: 0 }}
              >
                <span className="font-serif text-2xl text-white/95">Sushma Digital Studio</span>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A] mt-2">
                  Vijayanagar &bull; Bangalore &bull; Est. 2005
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/50 mt-8">
                  Click to Close Book
                </span>
              </div>

              {/* 4 Award Pages (physically turn in 3D) */}
              {AWARDS.map((award, idx) => {
                const sheetIndex = idx + 1; // 1..4
                const isTurned = bookSpread > sheetIndex;
                return (
                  <div
                    key={award.title}
                    onClick={() => setBookSpread(isTurned ? sheetIndex : sheetIndex + 1)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && setBookSpread(isTurned ? sheetIndex : sheetIndex + 1)
                    }
                    aria-label={`Turn page: ${award.title}`}
                    className="absolute inset-0 bg-[#FAF8F5] p-6 sm:p-8 pl-8 sm:pl-10 flex flex-col justify-between text-[#142C45] shadow-[inset_12px_0_24px_-12px_rgba(20,44,69,0.22)] cursor-pointer transition-transform duration-700 ease-in-out"
                    style={{
                      zIndex: isTurned ? sheetIndex : 10 - sheetIndex,
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAwardLightboxIdx(idx);
                      }}
                      className="flex-1 min-h-0 w-full flex items-center justify-center focus:outline-none group"
                      aria-label={`Inspect ${award.title} certificate`}
                    >
                      <img
                        src={award.img}
                        alt={award.title}
                        className="max-w-full max-h-full object-contain shadow-md group-hover:scale-[1.015] transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                    <div className="pt-3 mt-3 border-t border-[#E2E6EC]">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#258FEA] font-semibold">
                        {award.issuer}
                      </p>
                      <h4 className="font-serif text-base sm:text-lg font-normal leading-snug mt-0.5">
                        {award.title}
                      </h4>
                      <p className="text-xs text-[#475569] leading-relaxed mt-1 line-clamp-2">
                        {award.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Front Hardcover (sheet 0) */}
              <div
                onClick={() => setBookSpread(bookSpread === 0 ? 1 : 0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setBookSpread(bookSpread === 0 ? 1 : 0)}
                aria-label="Open Awards & Honors book"
                className="absolute inset-0 bg-[#0D2137] p-8 sm:p-10 pl-10 sm:pl-12 flex flex-col justify-between border border-[#C8A96A]/35 shadow-[inset_18px_0_32px_-12px_rgba(0,0,0,0.85)] cursor-pointer transition-transform duration-700 ease-in-out"
                style={{
                  zIndex: bookSpread > 0 ? 0 : 20,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  transform: bookSpread > 0 ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                }}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#C8A96A]">
                  <span>Sushma Digital Studio</span>
                  <span>Est. 2005</span>
                </div>
                <div className="my-auto flex flex-col items-center text-center">
                  <div className="w-36 h-44 sm:w-44 sm:h-56 overflow-hidden border border-[#C8A96A]/55 shadow-xl mb-5 bg-[#081523]">
                    <img
                      src={founderImg}
                      alt="Prabhu, Founder of Sushma Digital Studio"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal tracking-wide">
                    Awards &amp; Honors
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]/90 mt-1.5">
                    Prabhu &bull; Karnataka Chayarathna
                  </p>
                </div>
                <div className="text-center text-[10px] uppercase tracking-[0.24em] text-white/55">
                  Click Cover to Open &rarr;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. DIGNITARIES & PUBLIC FIGURES — DUAL 35MM FILM-REEL EXHIBITION */}
      <div className="shrink-0 lg:min-h-[calc(100vh-2rem)] lg:snap-start py-10 sm:py-12 lg:py-6 flex flex-col justify-center bg-[#FFFFFF] text-[#142C45] border-t border-[#142C45]/10 overflow-hidden">
        <div className="w-full px-4 lg:px-0">
          <div className="gsap-commission-plate mb-5 sm:mb-6 lg:mb-4 w-full">
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-1.5">
              Archival Commissions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-4xl text-[#142C45] font-normal mb-2">
              Trusted by Dignitaries &amp; Cultural Icons
            </h2>
            <p className="text-[#142C45]/70 text-sm sm:text-base leading-relaxed">
              Selected moments from state ceremonies, public addresses, and distinguished gatherings documented by Prabhu.
            </p>
          </div>
        </div>

        {/* Desktop: Dual Opposite-Direction 35mm Film Reels */}
        <div className="gsap-reels-stage hidden lg:block relative py-1 space-y-2">
          {/* Reel 1: Upper strip moves right-to-left */}
          <div className="bg-[#0B1726] py-2 border-y border-[#1E3552]">
            <div className="film-sprockets mb-2" />
            <div className="gsap-reel-1 flex gap-4 w-max px-4">
              {LEADERS_GALLERY.slice(0, 7).map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className="group relative w-[200px] shrink-0 bg-[#FFFFFF] p-1.5 border border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#258FEA]"
                  aria-label={`View archival photograph ${i + 1}`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#08111C]">
                    <img
                      src={src}
                      alt={`Archival event photograph ${i + 1}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-white/45">
                    <span>35MM &bull; {String(i + 1).padStart(2, '0')}A</span>
                    <span>SUSHMA ARCHIVE</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reel 2: Lower strip moves left-to-right */}
          <div className="bg-[#0B1726] py-2 border-y border-[#1E3552]">
            <div className="film-sprockets mt-2 mb-2" />
            <div className="gsap-reel-2 flex gap-4 w-max px-4">
              {LEADERS_GALLERY.slice(7).map((src, i) => {
                const idx = i + 7;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative w-[200px] shrink-0 bg-[#FFFFFF] p-1.5 border border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#258FEA]"
                    aria-label={`View archival photograph ${idx + 1}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#08111C]">
                      <img
                        src={src}
                        alt={`Archival event photograph ${idx + 1}`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-white/45">
                      <span>35MM &bull; {String(idx + 1).padStart(2, '0')}A</span>
                      <span>SUSHMA ARCHIVE</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="film-sprockets mt-3" />
          </div>
        </div>

        {/* Mobile & Tablet: Natural vertical stacked sequence */}
        <div className="lg:hidden max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {LEADERS_GALLERY.map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="gsap-commission-plate aspect-[4/5] overflow-hidden bg-white focus:outline-none"
              aria-label={`View archival photograph ${idx + 1}`}
            >
              <img
                src={src}
                alt={`Archival event photograph ${idx + 1}`}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      </div>
          </div>
        </div>
      </section>

      <FAQSection
        subtitle="Studio Heritage"
        title="About Sushma Digital Studio FAQ"
        description="Common questions regarding our studio legacy, equipment, and booking process."
        items={[
          {
            q: 'Where is Sushma Digital Studio located?',
            a: 'Our studio is located in RPC Layout, Vijayanagar, Bangalore, and we travel across Karnataka and India for weddings and major productions.',
          },
          {
            q: 'Does Prabhu personally lead wedding and event coverage?',
            a: 'Yes. Prabhu personally leads key wedding and VIP assignments alongside our trained in-house photography, cinematography, and live-mixing crew.',
          },
        ]}
      />

      <AnimatePresence>
        {awardLightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 select-none"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close certificate lightbox"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
              <img
                src={AWARDS[awardLightboxIdx].img}
                alt={AWARDS[awardLightboxIdx].title}
                className="max-h-[82vh] max-w-[90vw] object-contain"
              />
              <p className="mt-3 font-serif text-sm text-white/90">
                {AWARDS[awardLightboxIdx].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 select-none"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 text-white/80 hover:text-white p-2"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
            <img
              src={LEADERS_GALLERY[lightboxIdx]}
              alt={`Archival event photograph ${lightboxIdx + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 text-white/80 hover:text-white p-2"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </PageTransition>
  );
}
