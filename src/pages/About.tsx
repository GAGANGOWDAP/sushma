import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'wouter';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';

import founderImg from '@assets/founder-portrait.jpg';
import awardChhayaRatna from '@assets/award-chhaya-ratna.jpg';
import awardKarnatakaChayarathna from '@assets/award-karnataka-chayarathna-2022.jpg';
import awardNationalCertificate from '@assets/award-ncvt-national-certificate.jpg';
import awardChhayaShreeCert from '@assets/award-chhaya-shree-certificate.jpg';

import leader1 from '@assets/leader-1.jpg';
import leader2 from '@assets/leader-2.jpg';
import leader3 from '@assets/leader-3.jpg';
import leader4 from '@assets/leader-4.jpg';
import leader5 from '@assets/leader-5.jpg';
import leader6 from '@assets/leader-6.jpg';
import leader7 from '@assets/leader-7.jpg';
import leader8 from '@assets/leader-8.jpg';
import leader9 from '@assets/leader-9.jpg';
import leader10 from '@assets/leader-10.jpg';
import leader11 from '@assets/leader-11.jpg';
import leader12 from '@assets/leader-12.jpg';
import leader13 from '@assets/leader-13.jpg';
import leader14 from '@assets/leader-14.jpg';
import leader15 from '@assets/leader-15.jpg';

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
      <SEO
        title="About Prabhu & Sushma Digital Studio | 21+ Years in Bangalore"
        description="Meet Prabhu, State Honor Karnataka Chayarathna awardee and founder of Sushma Digital Studio in Vijayanagar, Bangalore. Discover our 21+ year photography journey, national certifications, and heritage."
        canonical="https://sushmadigitalstudio.com/about"
      />

      {/* 1. EDITORIAL HEADER & FOUNDER INTRODUCTION */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="mb-10">
            <Breadcrumbs />
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              The Studio &amp; Founder
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl">
              Two Decades of Preserving Karnataka&rsquo;s Sacred Celebrations.
            </h1>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden bg-[#F5F6F8]">
                <img
                  src={founderImg}
                  alt="Prabhu, Founder of Sushma Digital Studio"
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                  decoding="sync"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#64748B] mt-4">
                Prabhu &mdash; Founder &amp; Principal Photographer
              </p>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-7 lg:pt-4">
              <p className="font-serif text-xl sm:text-2xl text-[#142C45] leading-relaxed mb-6">
                Established in 2005 in RPC Layout, Vijayanagar, Bangalore, Sushma Digital Studio was built on a quiet conviction: that a photograph should outlive trends and speak to future generations.
              </p>
              <div className="space-y-5 text-[#475569] text-base leading-relaxed">
                <p>
                  Led by State Honor &ldquo;Karnataka Chayarathna&rdquo; awardee Prabhu, our studio has documented more than 1,500 weddings, cultural milestones, and high-profile public ceremonies across Karnataka.
                </p>
                <p>
                  From intimate pre-wedding portraits to multi-camera HD live broadcasting, LED wall productions, and 4K aerial cinematography, every assignment is approached with patience, technical precision, and deep respect for tradition.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#E2E6EC]">
                <div>
                  <p className="font-serif text-3xl text-[#142C45]">2005</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">Founded in Bangalore</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#142C45]">1,500+</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">Events Documented</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#D92F26]">4</p>
                  <p className="text-xs uppercase tracking-wider text-[#64748B] mt-1">State &amp; National Honors</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors"
                >
                  Enquire for Dates <ArrowRight size={15} />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-3 border border-[#E2E6EC] hover:border-[#142C45] text-[#142C45] text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors"
                >
                  View Portfolio
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. GENUINE AWARDS & RECOGNITION ARCHIVE */}
      <section className="py-16 sm:py-24 bg-[#142C45] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="mb-12 sm:mb-16 max-w-2xl">
            <span className="text-[#258FEA] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
              Recognition Archive
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal">
              Awards &amp; Certifications
            </h2>
          </FadeIn>

          {/* Featured Dominant Certificate */}
          <FadeIn className="border-t border-white/15 pt-10 pb-14 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setAwardLightboxIdx(0)}
                  className="w-full border border-white/15 bg-[#0E2034] p-5 sm:p-8 overflow-hidden block group focus:outline-none"
                  aria-label={`View ${AWARDS[0].title} certificate`}
                >
                  <img
                    src={AWARDS[0].img}
                    alt={AWARDS[0].title}
                    className="w-full h-auto max-h-[420px] object-contain mx-auto group-hover:scale-[1.015] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>
              <div className="lg:col-span-5 lg:pl-2">
                <p className="text-[#258FEA] text-xs uppercase tracking-[0.22em] font-medium mb-3">
                  {AWARDS[0].issuer}
                </p>
                <h3 className="font-serif text-2xl sm:text-4xl text-white font-normal leading-snug mb-4">
                  {AWARDS[0].title}
                </h3>
                <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                  {AWARDS[0].desc}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Gallery-Wall Composition for Remaining 3 Certificates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
            {AWARDS.slice(1).map((award, idx) => (
              <FadeIn key={award.title} delay={idx * 0.08}>
                <div className="border-t border-white/15 pt-6">
                  <button
                    type="button"
                    onClick={() => setAwardLightboxIdx(idx + 1)}
                    className="w-full border border-white/10 bg-[#0E2034] p-4 mb-5 overflow-hidden block group focus:outline-none"
                    aria-label={`View ${award.title} certificate`}
                  >
                    <img
                      src={award.img}
                      alt={award.title}
                      className="w-full h-auto max-h-[260px] object-contain mx-auto group-hover:scale-[1.015] transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <p className="text-[#258FEA] text-[11px] uppercase tracking-[0.18em] font-medium mb-1.5">
                    {award.issuer}
                  </p>
                  <h3 className="font-serif text-xl text-white font-normal mb-2">
                    {award.title}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    {award.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIGNITARIES & PUBLIC FIGURES */}
      <section className="py-16 sm:py-24 bg-[#F5F6F8] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="mb-12 max-w-2xl">
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-3">
              Archival Commissions
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#142C45] font-normal mb-4">
              Trusted by Dignitaries &amp; Cultural Icons
            </h2>
            <p className="text-[#475569] text-base leading-relaxed">
              Selected moments from state ceremonies, public addresses, and distinguished gatherings documented by Prabhu.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {LEADERS_GALLERY.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="aspect-[4/5] overflow-hidden bg-white group focus:outline-none"
                aria-label={`View archival photograph ${idx + 1}`}
              >
                <img
                  src={src}
                  alt={`Archival event photograph ${idx + 1}`}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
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
    </PageTransition>
  );
}
