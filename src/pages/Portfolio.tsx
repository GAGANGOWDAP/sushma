import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_IMAGES } from '@/data/portfolio';
import { assetUrl } from '@/lib/utils';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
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
      <SEO
        title="Photography Portfolio | Sushma Digital Studio Bangalore"
        description="Explore curated wedding, pre-wedding, portrait, candid, and event photography by Prabhu and Sushma Digital Studio in Bangalore."
        canonical="https://sushmadigitalstudio.com/portfolio"
      />

      {/* 1. HERO: Full-viewport photographic hero */}
      <section className="relative h-[100dvh] min-h-[580px] w-full overflow-hidden bg-[#142C45] flex items-end">
        <img
          src={assetUrl('/portfolio/0I0A3419.webp')}
          alt="Sushma Digital Studio fine-art wedding photography"
          className="absolute inset-0 w-full h-full object-cover object-[center_18%] lg:object-center"
          fetchPriority="high"
          decoding="sync"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.25) 0%, rgba(20,44,69,0.18) 45%, rgba(20,44,69,0.88) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-10 pb-10 sm:pb-16 pt-24">
          <FadeIn>
            <div className="mb-3 text-white/80">
              <Breadcrumbs />
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.08] max-w-md sm:max-w-2xl mb-3 sm:mb-4">
              Stories Worth Remembering.
            </h1>
            <p className="text-white/80 text-xs sm:text-base max-w-sm sm:max-w-xl leading-relaxed mb-6">
              Two decades of weddings, sacred rituals, and editorial portraiture across Bangalore and Karnataka.
            </p>
            <a
              href="#portfolio-gallery"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-white border-b border-white/40 pb-1.5 hover:border-white transition-colors"
            >
              Explore Stories <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* 2. CATEGORY NAVIGATION */}
      <section id="portfolio-gallery" className="bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <nav aria-label="Portfolio categories" className="flex flex-wrap gap-6 sm:gap-10 py-6">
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
                  className={`text-xs uppercase tracking-[0.22em] font-semibold pb-2 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#D92F26] border-[#D92F26]'
                      : 'text-[#64748B] border-transparent hover:text-[#142C45]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 3. MAIN PORTFOLIO GALLERY: Height-balanced natural-proportion masonry */}
      <section className="py-10 sm:py-14 bg-[#FFFFFF]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-10">
          {(() => {
            const weightForShape = (shape?: string) =>
              shape === 'tall' ? 1.25 : shape === 'wide' ? 0.65 : 1.0;

            const renderCard = (item: (typeof filteredImages)[number], idx: number) => (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group block w-full text-left focus:outline-none"
                  aria-label={`View ${item.title}`}
                >
                  <div className="w-full overflow-hidden bg-[#F5F6F8]">
                    <img
                      src={assetUrl(item.src)}
                      alt={item.title}
                      className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-700"
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-4 border-b border-[#E2E6EC] pb-2">
                    <h2 className="font-serif text-base sm:text-lg text-[#142C45] font-normal group-hover:text-[#D92F26] transition-colors">
                      {item.title}
                    </h2>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#64748B] shrink-0">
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
      </section>

      {/* 4. CLOSING SECTION */}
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
          </FadeIn>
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
              className="absolute top-5 right-5 z-20 text-white/80 hover:text-white p-2"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 z-20 text-white/80 hover:text-white p-2"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <div className="flex flex-col items-center max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage.src}
                  src={assetUrl(activeImage.src)}
                  alt={activeImage.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="max-h-[80vh] max-w-[90vw] object-contain"
                  decoding="async"
                />
              </AnimatePresence>
              <div className="mt-3 flex items-center gap-4 text-white/90 text-sm sm:text-base">
                <span className="font-editorial-italic">{activeImage.title}</span>
                <span className="text-white/50">
                  {selectedIndex + 1} / {filteredImages.length}
                </span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 z-20 text-white/80 hover:text-white p-2"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
