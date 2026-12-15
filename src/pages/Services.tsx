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
  },
  {
    id: 2,
    number: '02',
    title: 'Photography, Videography & Candid Photography',
    category: 'Wedding & Events',
    desc: 'Complete event coverage combining traditional photography, 4K cinematic videography, and soulful candid moment captures.',
    img: assetUrl('/portfolio/0I0A3419.webp'),
  },
  {
    id: 3,
    number: '03',
    title: 'Baby Photo Shoot & Portfolios',
    category: 'Newborn & Fashion',
    desc: 'Creative baby photography, milestone portraiture, modelling portfolio creation, and custom studio lookbooks.',
    img: assetUrl('/portfolio/KRJ06075.webp'),
  },
  {
    id: 4,
    number: '04',
    title: 'Matrimony Photography',
    category: 'Portraiture',
    desc: 'High-end matrimony portraits and profile photography tailored to highlight personality and elegance.',
    img: assetUrl('/portfolio/0I0A3726-Edit.webp'),
  },
  {
    id: 5,
    number: '05',
    title: 'Webcast Live Streaming',
    category: 'Live Broadcast',
    desc: 'High-definition online live streaming for weddings, corporate events, and grand functions accessible worldwide.',
    img: assetUrl('/portfolio/0I0A3445.webp'),
  },
  {
    id: 6,
    number: '06',
    title: 'HD Live Video Mixing',
    category: 'Broadcast & Production',
    desc: 'Multi-camera live video mixing setup with real-time switching, titling, and broadcast-grade production control.',
    img: assetUrl('/portfolio/0I0A3971.webp'),
  },
  {
    id: 7,
    number: '07',
    title: '360 Degree VR Videos',
    category: 'Immersive Media',
    desc: 'Cutting-edge 360-degree virtual reality video recording providing an immersive 3D event experience.',
    img: assetUrl('/portfolio/KRJ06695.webp'),
  },
  {
    id: 8,
    number: '08',
    title: 'LED Wall Live Display',
    category: 'Event Technology',
    desc: 'High-resolution indoor and outdoor LED screen setup for live event projection and dynamic video displays.',
    img: assetUrl('/portfolio/KRJ08037.webp'),
  },
  {
    id: 9,
    number: '09',
    title: 'Drone Camera Aerial Videography',
    category: 'Aerial Footage',
    desc: 'Licensed 4K drone aerial photography and cinematic video sweeps for outdoor venues, grand weddings & events.',
    img: assetUrl('/portfolio/KRJ08273.webp'),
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
        canonical="https://sushmadigitalstudio.com/services"
      />

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <Breadcrumbs />
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              Craft &amp; Production
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
              Photography, Cinema &amp; Live Broadcast Services
            </h1>
            <p className="text-[#475569] text-base sm:text-lg max-w-2xl leading-relaxed">
              Over two decades of experience combining heirloom wedding portraiture with broadcast-grade multi-camera production.
            </p>
          </FadeIn>

          {/* Minimal Editorial Filter Bar */}
          <div className="flex flex-wrap gap-6 mt-10 pt-6 border-t border-[#E2E6EC]">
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
          </div>
        </div>
      </section>

      {/* Alternating Editorial Service Rows */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 divide-y divide-[#E2E6EC]">
          {filteredServices.map((svc, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <FadeIn key={svc.id} delay={0.05}>
                <article className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-[#F5F6F8]">
                      <img
                        src={svc.img}
                        alt={svc.title}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-serif text-sm text-[#D92F26]">{svc.number}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#64748B]">
                        {svc.category}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-4xl text-[#142C45] font-normal leading-snug mb-4">
                      {svc.title}
                    </h2>
                    <p className="text-[#475569] text-base leading-relaxed mb-8 max-w-xl">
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
