import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { assetUrl } from '@/lib/utils';

const categories = ['All', 'Weddings', 'Portraits', 'Live Broadcast', 'Event Tech', 'Aerial Drones'];

const services = [
  {
    id: 1,
    number: '01',
    title: 'Pre-Wedding Photography & Videography',
    category: 'Wedding & Couples',
    desc: 'Cinematic pre-wedding shoot with creative concept direction, romantic location coverage, and HD video highlights.',
    img: assetUrl('/portfolio/KRJ05992.webp'),
    aspect: 'aspect-[16/9]',
    span: 'lg:col-span-8',
  },
  {
    id: 2,
    number: '02',
    title: 'Photography, Videography & Candid Photography',
    category: 'Wedding & Events',
    desc: 'Complete event coverage combining traditional photography, 4K cinematic videography, and soulful candid moment captures.',
    img: assetUrl('/portfolio/0I0A3419.webp'),
    aspect: 'aspect-[4/5]',
    span: 'lg:col-span-6',
  },
  {
    id: 3,
    number: '03',
    title: 'Baby Photo Shoot & Portfolios',
    category: 'Newborn & Fashion',
    desc: 'Creative baby photography, milestone portraiture, modelling portfolio creation, and custom studio lookbooks.',
    img: assetUrl('/portfolio/KRJ06075.webp'),
    aspect: 'aspect-[4/3]',
    span: 'lg:col-span-7',
  },
  {
    id: 4,
    number: '04',
    title: 'Matrimony Photography',
    category: 'Portraiture',
    desc: 'High-end matrimony portraits and profile photography tailored to highlight personality and elegance.',
    img: assetUrl('/portfolio/0I0A3726-Edit.webp'),
    aspect: 'aspect-[4/5]',
    span: 'lg:col-span-5',
  },
  {
    id: 5,
    number: '05',
    title: 'Webcast Live Streaming',
    category: 'Live Broadcast',
    desc: 'High-definition online live streaming for weddings, corporate events, and grand functions accessible worldwide.',
    img: assetUrl('/portfolio/0I0A3445.webp'),
    aspect: 'aspect-[16/10]',
    span: 'lg:col-span-8',
  },
  {
    id: 6,
    number: '06',
    title: 'HD Live Video Mixing',
    category: 'Broadcast & Production',
    desc: 'Multi-camera live video mixing setup with real-time switching, titling, and broadcast-grade production control.',
    img: assetUrl('/portfolio/0I0A3971.webp'),
    aspect: 'aspect-[4/3]',
    span: 'lg:col-span-6',
  },
  {
    id: 7,
    number: '07',
    title: '360 Degree VR Videos',
    category: 'Immersive Media',
    desc: 'Cutting-edge 360-degree virtual reality video recording providing an immersive 3D event experience.',
    img: assetUrl('/portfolio/KRJ06695.webp'),
    aspect: 'aspect-[4/5]',
    span: 'lg:col-span-5',
  },
  {
    id: 8,
    number: '08',
    title: 'LED Wall Live Display',
    category: 'Event Technology',
    desc: 'High-resolution indoor and outdoor LED screen setup for live event projection and dynamic video displays.',
    img: assetUrl('/portfolio/KRJ08037.webp'),
    aspect: 'aspect-[16/10]',
    span: 'lg:col-span-7',
  },
  {
    id: 9,
    number: '09',
    title: 'Drone Camera Aerial Videography',
    category: 'Aerial Footage',
    desc: 'Licensed 4K drone aerial photography and cinematic video sweeps for outdoor venues, grand weddings & events.',
    img: assetUrl('/portfolio/KRJ08273.webp'),
    aspect: 'aspect-[16/9]',
    span: 'lg:col-span-8',
  },
];

export default function Services() {
  const [filter, setFilter] = useState('All');

  const filteredServices = services.filter((svc) => {
    if (filter === 'All') return true;
    if (filter === 'Weddings') return svc.category.includes('Wedding');
    if (filter === 'Portraits') return svc.category.includes('Fashion') || svc.category.includes('Portraiture');
    if (filter === 'Live Broadcast') return svc.category.includes('Broadcast');
    if (filter === 'Event Tech') return svc.category.includes('Technology') || svc.category.includes('Immersive');
    if (filter === 'Aerial Drones') return svc.category.includes('Aerial');
    return true;
  });

  return (
    <PageTransition>
      <SEO
        title="Photography, Videography & Live Broadcast Services"
        description="Explore Sushma Digital Studio's 9 specialized services in Bangalore: Pre-Wedding, Candid Wedding Photography, 4K Drone Cinematography, HD Live Video Mixing, Webcasting, and LED Wall Displays."
        canonical="https://gagangowdap.github.io/sushma/services"
      />

      {/* 1. OPENING PHOTOGRAPHIC COMPOSITION */}
      <section className="relative h-[64vh] min-h-[420px] w-full overflow-hidden bg-[#142C45] flex items-end">
        <img
          src={assetUrl('/portfolio/0I0A3419.webp')}
          alt="Sushma Digital Studio wedding and event photography"
          className="absolute inset-0 w-full h-full object-cover object-[center_25%] opacity-45"
          fetchPriority="high"
          decoding="sync"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,69,0.3) 0%, rgba(20,44,69,0.88) 100%)',
          }}
        />
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 pb-12 sm:pb-16 pt-28">
          <FadeIn>
            <div className="mb-4 text-white/80">
              <Breadcrumbs />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.08] max-w-3xl mb-4">
              The Art of Our Services
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-xl leading-relaxed">
              Nine specialized disciplines uniting heirloom portraiture with broadcast-grade event production.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12">
          <nav aria-label="Service categories" className="flex flex-wrap gap-6 sm:gap-8 py-5">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`text-xs uppercase tracking-[0.2em] font-semibold pb-2 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#D92F26] border-[#D92F26]'
                      : 'text-[#64748B] border-transparent hover:text-[#142C45]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 2. NINE SERVICE STORIES: Varied asymmetric compositions */}
      <section className="py-10 sm:py-16 bg-[#FFFFFF]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 divide-y divide-[#E2E6EC]">
          {filteredServices.map((svc, idx) => {
            const isReversed = idx % 2 === 1;
            const textSpan =
              svc.span === 'lg:col-span-8'
                ? 'lg:col-span-4'
                : svc.span === 'lg:col-span-7'
                ? 'lg:col-span-5'
                : svc.span === 'lg:col-span-5'
                ? 'lg:col-span-7'
                : 'lg:col-span-6';

            return (
              <FadeIn key={svc.id} delay={0.04}>
                <article className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className={`${svc.span} ${isReversed ? 'lg:order-2' : ''}`}>
                    <img
                      src={svc.img}
                      alt={svc.title}
                      className="w-auto max-w-full max-h-[440px] mx-auto block"
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>

                  <div className={`${textSpan} ${isReversed ? 'lg:order-1' : ''}`}>
                    <span className="font-serif text-4xl sm:text-5xl text-[#D92F26]/85 block mb-4">
                      {svc.number}
                    </span>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#64748B] mb-2">
                      {svc.category}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142C45] font-normal leading-snug mb-4">
                      {svc.title}
                    </h2>
                    <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-7">
                      {svc.desc}
                    </p>
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors border-b border-[#142C45]/30 pb-1"
                    >
                      Enquire About This Service <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <FAQSection
        subtitle="Service Specifications"
        title="Photography & Production FAQ"
        description="Details on equipment, turnaround times, and custom multi-day event packages."
        items={[
          {
            q: 'Can we combine multiple services into one custom wedding package?',
            a: 'Yes. Most of our wedding clients combine traditional & candid photography, 4K cinema, drone coverage, and LED wall live displays into a single tailored package.',
          },
          {
            q: 'Do you provide live webcasting for guests who cannot attend in person?',
            a: 'Yes. Our HD webcast live streaming team broadcasts your ceremony in real time with multi-camera switching so family worldwide can join seamlessly.',
          },
        ]}
      />
    </PageTransition>
  );
}
