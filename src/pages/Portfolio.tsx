import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition } from '@/components/ui/motion';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_IMAGES } from '@/data/portfolio';
import { assetUrl, portfolioSrcSet } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroImgs = gsap.utils.toArray<HTMLElement>('.gsap-portfolio-hero-img');
        if (heroImgs.length > 0) {
          gsap.fromTo(
            heroImgs,
            { scale: 1.04 },
            { scale: 1, duration: 1.05, ease: 'power2.out', clearProps: 'transform' }
          );
        }

        const heroStaggers = gsap.utils.toArray<HTMLElement>('.gsap-portfolio-hero-stagger');
        if (heroStaggers.length > 0) {
          gsap.from(heroStaggers, {
            y: 14,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'all',
          });
        }

        const panelScroller =
          window.innerWidth >= 1024 && rightPanelRef.current ? rightPanelRef.current : undefined;

        gsap.utils.toArray<HTMLElement>('.gsap-portfolio-item').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 22, opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' },
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'all',
              scrollTrigger: {
                trigger: el,
                scroller: panelScroller,
                start: 'top 86%',
                once: true,
              },
            }
          );

          const img = el.querySelector('img');
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.04 },
              {
                scale: 1,
                duration: 0.9,
                ease: 'power2.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: el,
                  scroller: panelScroller,
                  start: 'top 86%',
                  once: true,
                },
              }
            );
          }
        });
      });

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.gsap-portfolio-parallax').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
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
    },
    { scope: containerRef, dependencies: [activeCategory] }
  );

  const filteredImages = PORTFOLIO_IMAGES.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredImages.length));
  }, [filteredImages.length]);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevOverscroll = document.body.style.overscrollBehavior;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overscrollBehavior = prevOverscroll;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handleClose, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  const activeImage = selectedIndex !== null ? filteredImages[selectedIndex] : null;

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="Photography Portfolio | Sushma Digital Studio Bangalore"
        description="Explore curated wedding, pre-wedding, portrait, candid, and event photography by Prabhu and Sushma Digital Studio in Bangalore."
        canonical="https://sushmadigitalstudio.com/portfolio"
      />

      {/* 1. UNIFIED STICKY SPLIT-SCREEN PORTFOLIO */}
      <section id="portfolio-gallery" className="pt-[88px] md:pt-4 p-3 sm:p-4 bg-[#FFFFFF] text-[#142C45] border-b border-[#142C45]/10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
          {/* LEFT PANEL: Sticky 3-column continuously upward-scrolling photographic grid */}
          <div className="gsap-portfolio-hero-img lg:col-span-5 lg:sticky lg:top-4 relative h-[40vh] sm:h-[60vh] lg:h-[calc(100vh-2rem)] rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#142C45]/10">
            <div className="animate-marquee-up grid grid-cols-3 gap-2 p-2">
              {[...PORTFOLIO_IMAGES.slice(0, 9), ...PORTFOLIO_IMAGES.slice(0, 9)].map((item, i) => (
                <div
                  key={`${item.id}-${i}`}
                  className="aspect-[3/4] overflow-hidden rounded-lg bg-[#F8FAFC]"
                >
                  <img
                    src={assetUrl(item.src)}
                    alt={item.title}
                    className="w-full h-full object-cover object-[18%_20%]"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,44,69,0.28) 0%, transparent 18%, transparent 82%, rgba(20,44,69,0.45) 100%)',
              }}
            />
          </div>

          {/* RIGHT PANEL: Independently Vertically Scrollable Heading, Filters & Complete Gallery */}
          <div
            ref={rightPanelRef}
            className="lg:col-span-7 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto lg:scroll-smooth lg:pr-2"
          >
            <div className="bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-5 sm:p-8 lg:p-10">
              <div className="border-b border-[#142C45]/10 pb-5 sm:pb-6 mb-6 sm:mb-8">
                <h1 className="gsap-portfolio-hero-stagger font-serif heading-grunge text-[1.75rem] sm:text-[clamp(2rem,4.5vw,3.5rem)] text-[#D92F26] font-extrabold uppercase leading-[1.02] sm:leading-[0.94] tracking-[-0.03em] mb-3 sm:mb-4">
                  SUSHMA PORTFOLIO
                </h1>
                <p className="gsap-portfolio-hero-stagger text-[#142C45]/70 text-sm sm:text-base max-w-2xl leading-relaxed mb-5 sm:mb-6">
                  Two decades of weddings, sacred rituals, and editorial portraiture across Bangalore and Karnataka—crafted to outlive trends and speak to future generations.
                </p>
                <nav aria-label="Portfolio categories" className="flex flex-nowrap sm:flex-wrap overflow-x-auto gap-4 sm:gap-7 pb-1">
                  {PORTFOLIO_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setActiveCategory(category);
                          setSelectedIndex(null);
                        }}
                        className={`min-h-[44px] sm:min-h-0 flex items-center shrink-0 whitespace-nowrap text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] font-semibold pb-1.5 border-b-2 transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[#D92F26] border-[#D92F26]'
                            : 'text-[#142C45]/60 border-transparent hover:text-[#142C45]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </nav>
              </div>
          {(() => {
            const weightForShape = (shape?: string) =>
              shape === 'tall' ? 1.25 : shape === 'wide' ? 0.65 : 1.0;

            const renderCard = (item: (typeof filteredImages)[number], idx: number) => (
              <div key={item.id} className="gsap-portfolio-item">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group block w-full text-left focus:outline-none"
                  aria-label={`View ${item.title}`}
                >
                  <div className="w-full overflow-hidden bg-[#F8FAFC]">
                    <img
                      src={assetUrl(item.src)}
                      srcSet={portfolioSrcSet(item.src)}
                      sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw"
                      alt={item.title}
                      className={`${
                        idx % 3 === 0 ? 'gsap-portfolio-parallax ' : ''
                      }w-full h-auto block group-hover:scale-[1.02] transition-transform duration-700`}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-[#142C45]/10 pb-2.5">
                    <h2 className="font-serif text-base sm:text-lg text-[#142C45] font-normal group-hover:text-[#D92F26] transition-colors">
                      {item.title}
                    </h2>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#142C45]/55 shrink-0">
                      {item.category}
                    </span>
                  </div>
                </button>
              </div>
            );

            // 2 balanced columns for tablet (md)
            const mdCols: { item: (typeof filteredImages)[number]; idx: number }[][] = [[], []];
            const mdHeights = [0, 0];
            filteredImages.forEach((item, idx) => {
              const target = mdHeights[0] <= mdHeights[1] ? 0 : 1;
              mdCols[target].push({ item, idx });
              mdHeights[target] += weightForShape(item.shape);
            });

            // 3 balanced columns for desktop (lg)
            const lgCols: { item: (typeof filteredImages)[number]; idx: number }[][] = [[], [], []];
            const lgHeights = [0, 0, 0];
            filteredImages.forEach((item, idx) => {
              const minIdx = lgHeights[0] <= lgHeights[1] && lgHeights[0] <= lgHeights[2]
                ? 0
                : lgHeights[1] <= lgHeights[2]
                ? 1
                : 2;
              lgCols[minIdx].push({ item, idx });
              lgHeights[minIdx] += weightForShape(item.shape);
            });

            return (
              <>
                {/* Mobile (360px–767px): single column */}
                <div className="flex flex-col gap-8 md:hidden">
                  {filteredImages.map((item, idx) => renderCard(item, idx))}
                </div>
                {/* Tablet (768px–1023px): 2 balanced columns */}
                <div className="hidden md:grid lg:hidden md:grid-cols-2 gap-7 items-start">
                  {mdCols.map((col, cIdx) => (
                    <div key={cIdx} className="flex flex-col gap-8">
                      {col.map(({ item, idx }) => renderCard(item, idx))}
                    </div>
                  ))}
                </div>
                {/* Desktop (1024px+): 3 balanced columns */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-8 items-start">
                  {lgCols.map((col, cIdx) => (
                    <div key={cIdx} className="flex flex-col gap-8">
                      {col.map(({ item, idx }) => renderCard(item, idx))}
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLOSING SECTION */}
      <section className="relative py-28 sm:py-36 bg-[#142C45] text-white overflow-hidden">
        <img
          src={assetUrl('/portfolio/KRJ08273.webp')}
          alt="Outdoor couple session by Sushma Digital Studio"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#142C45]/55 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.15] mb-6">
            Let&rsquo;s Create Something Meaningful.
          </h2>
          <p className="text-white/80 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Share your celebration dates with Prabhu and our studio team in Bangalore.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-8 py-4 transition-colors"
          >
            Enquire Now <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImage && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 select-none"
            onClick={handleClose}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 z-20 text-white/80 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/15 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 z-20 text-white/80 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/15 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={26} />
            </button>

            <div className="flex flex-col items-center max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage.src}
                  src={assetUrl(activeImage.src)}
                  alt={activeImage.title}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-[78vh] max-w-[90vw] object-contain"
                  decoding="async"
                />
              </AnimatePresence>
              <div className="mt-4 w-full flex flex-wrap items-baseline justify-between gap-4 border-t border-white/15 pt-3 text-white/90">
                <div>
                  <span className="font-editorial-italic text-lg sm:text-xl text-white">
                    {activeImage.title}
                  </span>
                  <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-white/55">
                    {activeImage.category}
                  </span>
                </div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-white/55">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredImages.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 z-20 text-white/80 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/15 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </PageTransition>
  );
}
