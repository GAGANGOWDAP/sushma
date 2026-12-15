import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { assetUrl } from '@/lib/utils';

const GALLERY_IMAGES = [
  { id: 1, aspect: 'aspect-[3/4]', span: 'md:col-span-5', src: '/portfolio/0I0A3419.webp', title: 'Royal Wedding Moments' },
  { id: 2, aspect: 'aspect-[16/10]', span: 'md:col-span-7', src: '/portfolio/0I0A3445.webp', title: 'Grand Mandap Ceremony' },
  { id: 3, aspect: 'aspect-square', span: 'md:col-span-4', src: '/portfolio/0I0A3726-Edit.webp', title: 'Bridal Portraiture' },
  { id: 4, aspect: 'aspect-[3/4]', span: 'md:col-span-4', src: '/portfolio/0I0A3732.webp', title: 'Festive Rituals' },
  { id: 5, aspect: 'aspect-[16/10]', span: 'md:col-span-4', src: '/portfolio/0I0A3971.webp', title: 'Emotional Nuptials' },
  { id: 6, aspect: 'aspect-[16/10]', span: 'md:col-span-7', src: '/portfolio/0I0A4123.webp', title: 'Traditional Ceremony' },
  { id: 7, aspect: 'aspect-[3/4]', span: 'md:col-span-5', src: '/portfolio/KRJ05992.webp', title: 'Pre-Wedding Stories' },
  { id: 8, aspect: 'aspect-square', span: 'md:col-span-4', src: '/portfolio/KRJ06075.webp', title: 'Joyful Celebrations' },
  { id: 9, aspect: 'aspect-square', span: 'md:col-span-4', src: '/portfolio/KRJ06111.webp', title: 'Couple Close-Up' },
  { id: 10, aspect: 'aspect-[3/4]', span: 'md:col-span-4', src: '/portfolio/KRJ06695.webp', title: 'Heritage Mandap Photos' },
  { id: 11, aspect: 'aspect-[16/10]', span: 'md:col-span-7', src: '/portfolio/KRJ08037.webp', title: 'Evening Reception' },
  { id: 12, aspect: 'aspect-[3/4]', span: 'md:col-span-5', src: '/portfolio/KRJ08273.webp', title: 'Outdoor Couple Session' },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_IMAGES.length));
  }, []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
  }, []);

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

  const activeImage = selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <PageTransition>
      <SEO
        title="Visual Gallery & Moments"
        description="Browse the high-resolution photo gallery of Sushma Digital Studio showcasing 21+ years of authentic wedding celebrations, cultural rituals, bridal portraits, and prestige ceremonies in Bangalore by Prabhu."
        canonical="https://sushmadigitalstudio.com/gallery"
      />

      {/* Editorial Archive Header */}
      <section className="pt-28 sm:pt-36 pb-10 sm:pb-14 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-10">
          <FadeIn>
            <Breadcrumbs />
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              Visual Archive
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-3xl mb-4">
              Visual Showcase &amp; Photography Gallery
            </h1>
            <p className="text-[#475569] text-sm sm:text-base max-w-xl leading-relaxed">
              An archive of captured emotion, sacred tradition, and cinematic light by Sushma Digital Studio.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Varied-Proportion Photographic Archive */}
      <section className="py-10 sm:py-16 bg-[#FFFFFF]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-10">
          <h2 className="sr-only">High-Resolution Wedding &amp; Ritual Photographs</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-7 lg:gap-x-8 items-end">
            {GALLERY_IMAGES.map((img, i) => (
              <div key={img.id} className={img.span}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  className="group block w-full text-left focus:outline-none"
                  aria-label={`View ${img.title}`}
                >
                  <div className={`${img.aspect} w-full overflow-hidden bg-[#F5F6F8]`}>
                    <img
                      src={assetUrl(img.src)}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                      loading={i < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority={i < 2 ? 'high' : 'auto'}
                    />
                  </div>
                  <p className="mt-2.5 text-xs uppercase tracking-[0.18em] text-[#64748B] group-hover:text-[#142C45] transition-colors">
                    {img.title}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery FAQ */}
      <FAQSection
        subtitle="Visual Gallery & Prints"
        title="Gallery & Print Preservation FAQ"
        description="Insights regarding authentic ceremony moments, museum-grade prints, unwatermarked master files, and archival storage."
        items={[
          {
            q: 'Are the captures shown in this gallery from authentic client events?',
            a: 'Yes. Every photograph in our gallery represents real Bangalore weddings, cultural milestones, modelling sessions, and VIP ceremonies documented by Prabhu and our studio crew over 21+ years.',
          },
          {
            q: 'Can we order museum-grade archival albums from our gallery photos?',
            a: 'Yes. We specialize in handcrafted Italian and archival fine-art lay-flat albums printed with pigment-based archival inks designed to last over a century without fading.',
          },
          {
            q: 'Are client downloads watermarked in any way?',
            a: 'Never. All master client deliverable files are delivered completely unwatermarked with full personal print and reproduction rights.',
          },
          {
            q: 'How long are our event photographs backed up by the studio?',
            a: 'We maintain redundant multi-drive cloud and offline cold-storage backups of your master event captures for a minimum of 5 years following your event.',
          },
        ]}
      />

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
              className="absolute top-5 right-5 z-20 text-white/80 hover:text-white p-2.5"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 z-20 text-white/80 hover:text-white p-2.5"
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
                  {selectedIndex + 1} / {GALLERY_IMAGES.length}
                </span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 z-20 text-white/80 hover:text-white p-2.5"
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
