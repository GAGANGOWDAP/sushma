import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { PageTransition } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { assetUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  id: number;
  number: string;
  title: string;
  category: string;
  desc: string;
  img: string;
  highlights: string[];
  deliverables: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    number: '01',
    title: 'Pre-Wedding Photography & Videography',
    category: 'Wedding & Couples',
    desc: 'Cinematic pre-wedding shoot with creative concept direction, romantic location coverage, and HD video highlights.',
    img: assetUrl('/portfolio/KRJ05992.webp'),
    highlights: [
      'Custom concept & location scouting across Bangalore and destination venues',
      'Full-frame prime optics with natural and sculpted studio lighting',
      'Edited high-resolution stills plus a cinematic pre-wedding highlight film',
    ],
    deliverables: 'Curated online gallery + 4K/HD save-the-date highlight reel',
  },
  {
    id: 2,
    number: '02',
    title: 'Photography, Videography & Candid Photography',
    category: 'Wedding & Events',
    desc: 'Complete event coverage combining traditional photography, 4K cinematic videography, and soulful candid moment captures.',
    img: assetUrl('/portfolio/0I0A3419.webp'),
    highlights: [
      'Dedicated traditional, candid, and 4K cinema crew led by Prabhu',
      'Multi-day coverage for Muhurtham, Reception, Sangeet, and Haldi rituals',
      'Color-graded master stills and handcrafted archival wedding albums',
    ],
    deliverables: 'Unwatermarked master gallery, 4K wedding film & archival album',
  },
  {
    id: 3,
    number: '03',
    title: 'Baby Photo Shoot & Portfolios',
    category: 'Newborn & Fashion',
    desc: 'Creative baby photography, milestone portraiture, modelling portfolio creation, and custom studio lookbooks.',
    img: assetUrl('/portfolio/KRJ06075.webp'),
    highlights: [
      'Safe, temperature-controlled studio environment for newborns & toddlers',
      'Editorial lighting and wardrobe styling for fashion & modelling portfolios',
      'Clean, timeless retouching preserving natural skin tones',
    ],
    deliverables: 'Print-ready high-resolution portraits & digital lookbook',
  },
  {
    id: 4,
    number: '04',
    title: 'Matrimony Photography',
    category: 'Portraiture',
    desc: 'High-end matrimony portraits and profile photography tailored to highlight personality and elegance.',
    img: assetUrl('/portfolio/0I0A3726-Edit.webp'),
    highlights: [
      'Flattering studio and outdoor portrait sessions with guided posing',
      'Multiple outfit and backdrop variations in a relaxed session',
      'Same-week delivery of refined, natural-looking profile photographs',
    ],
    deliverables: 'Curated set of retouched high-resolution digital portraits',
  },
  {
    id: 5,
    number: '05',
    title: 'Webcast Live Streaming',
    category: 'Live Broadcast',
    desc: 'High-definition online live streaming for weddings, corporate events, and grand functions accessible worldwide.',
    img: assetUrl('/portfolio/0I0A3445.webp'),
    highlights: [
      'Private or public HD live stream links shareable across YouTube & custom portals',
      'Redundant internet bonding for uninterrupted ceremony broadcasting',
      'Instant cloud recording available for family members across time zones',
    ],
    deliverables: 'Live broadcast link + full recorded ceremony archive',
  },
  {
    id: 6,
    number: '06',
    title: 'HD Live Video Mixing',
    category: 'Broadcast & Production',
    desc: 'Multi-camera live video mixing setup with real-time switching, titling, and broadcast-grade production control.',
    img: assetUrl('/portfolio/0I0A3971.webp'),
    highlights: [
      'Multi-camera SDI/HDMI switching desk with live lower-third graphics',
      'Direct feed integration for venue projectors and LED walls',
      'Experienced broadcast director coordinating camera angles in real time',
    ],
    deliverables: 'Live mixed program feed + master multi-cam recording',
  },
  {
    id: 7,
    number: '07',
    title: '360 Degree VR Videos',
    category: 'Immersive Media',
    desc: 'Cutting-edge 360-degree virtual reality video recording providing an immersive 3D event experience.',
    img: assetUrl('/portfolio/KRJ06695.webp'),
    highlights: [
      'High-resolution 360-degree spherical capture of mandap & stage ceremonies',
      'Compatible with VR headsets, mobile gyroscopes, and 360° web players',
      'Spatial audio integration for true-to-life event immersion',
    ],
    deliverables: 'Stitched 360° VR master video ready for headset & mobile playback',
  },
  {
    id: 8,
    number: '08',
    title: 'LED Wall Live Display',
    category: 'Event Technology',
    desc: 'High-resolution indoor and outdoor LED screen setup for live event projection and dynamic video displays.',
    img: assetUrl('/portfolio/KRJ08037.webp'),
    highlights: [
      'Bright, high-refresh-rate P2/P3 LED panels for indoor & outdoor venues',
      'Seamless live camera feed, pre-wedding film, and motion backdrop playback',
      'On-site technical crew handling rigging, calibration, and live operation',
    ],
    deliverables: 'Turnkey LED wall installation & live technical operation',
  },
  {
    id: 9,
    number: '09',
    title: 'Drone Camera Aerial Videography',
    category: 'Aerial Footage',
    desc: 'Licensed 4K drone aerial photography and cinematic video sweeps for outdoor venues, grand weddings & events.',
    img: assetUrl('/portfolio/KRJ08273.webp'),
    highlights: [
      'DGCA-compliant, licensed drone pilots for safe venue operations',
      'Stabilized 4K aerial establishing shots and grand baraat/procession sweeps',
      'Color-matched seamlessly with ground cinema cameras',
    ],
    deliverables: '4K aerial video clips & high-resolution overhead stills',
  },
];

function getInitialServiceId(): number | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('service');
  if (!param) return null;
  const parsed = Number(param);
  return services.some((s) => s.id === parsed) ? parsed : null;
}

export default function Services() {
  const [selectedId, setSelectedId] = useState<number | null>(getInitialServiceId);
  const containerRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const selectedService = services.find((s) => s.id === selectedId) ?? null;
  const activeLeftService = selectedService ?? services[0];

  useEffect(() => {
    const onPopState = () => {
      setSelectedId(getInitialServiceId());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openServiceDetail = (id: number) => {
    setSelectedId(id);
    const url = new URL(window.location.href);
    url.searchParams.set('service', String(id));
    window.history.pushState({ serviceId: id }, '', url.toString());
    rightPanelRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToServices = () => {
    setSelectedId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('service');
    window.history.pushState({}, '', url.toString());
    rightPanelRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.gsap-services-hero-img',
          { scale: 1.04 },
          { scale: 1, duration: 1.1, ease: 'power2.out', clearProps: 'transform' }
        );

        gsap.fromTo(
          '.gsap-services-hero-stagger',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <PageTransition>
      <div ref={containerRef}>
        <SEO
          title="Photography, 4K Cinema, Drone & Live Production Services | Bangalore"
          description="Explore Sushma Digital Studio services in Bangalore: Pre-Wedding, Candid Photography, Baby Shoots, Matrimony Portraits, Webcast Live Streaming, HD Video Mixing, 360 VR, LED Wall & 4K Drone."
          canonical="https://sushmadigitalstudio.com/services"
        />

        {/* 1. SPLIT-SCREEN SERVICES EXPERIENCE */}
        <section className="pt-[88px] md:pt-4 p-3 sm:p-4 bg-[#FFFFFF] text-[#142C45] border-b border-[#142C45]/10">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
            {/* LEFT PANEL: Sticky Service Photograph + Category/Title Overlay */}
            <div className="lg:col-span-5 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] relative rounded-2xl overflow-hidden bg-[#0E2034] border border-[#142C45]/10 min-h-[44vh] sm:min-h-[58vh]">
              <img
                key={activeLeftService.img}
                src={activeLeftService.img}
                alt={activeLeftService.title}
                className="gsap-services-hero-img w-full h-full object-cover object-center transition-opacity duration-500"
                fetchPriority="high"
                decoding="sync"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,44,69,0.16) 0%, rgba(20,44,69,0.12) 45%, rgba(20,44,69,0.86) 100%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#FFFFFF]/80 font-semibold mb-2">
                  {activeLeftService.number} &bull; {activeLeftService.category}
                </span>
                <h1 className="gsap-services-hero-stagger font-serif heading-grunge text-[clamp(1.35rem,2.4vw,2.25rem)] text-white font-extrabold uppercase leading-[1.05] tracking-[-0.02em] break-words">
                  {selectedService ? selectedService.title : 'SERVICES'}
                </h1>
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/75 mt-2">
                  Sushma Digital Studio &bull; Bangalore
                </p>
              </div>
            </div>

            {/* RIGHT PANEL: Independently Scrollable List or Detail View */}
            <div
              ref={rightPanelRef}
              className="lg:col-span-7 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto lg:scroll-smooth lg:pr-2"
            >
              <div className="bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-5 sm:p-8 lg:p-10 min-h-full">
                {selectedService ? (
                  /* DETAIL VIEW INSIDE RIGHT PANEL */
                  <div className="space-y-6">
                    <button
                      type="button"
                      onClick={backToServices}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#142C45]/75 hover:text-[#D92F26] transition-colors cursor-pointer min-h-[44px]"
                    >
                      <ArrowLeft size={14} /> Back to Services
                    </button>

                    <div className="border-b border-[#142C45]/10 pb-6">
                      <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#D92F26] block mb-2">
                        {selectedService.number} &bull; {selectedService.category}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#142C45] leading-[1.08]">
                        {selectedService.title}
                      </h2>
                    </div>

                    <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#142C45]/10 bg-[#F8FAFC]">
                      <img
                        src={selectedService.img}
                        alt={selectedService.title}
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                        decoding="async"
                      />
                    </div>

                    <p className="text-sm sm:text-base text-[#142C45]/75 leading-relaxed">
                      {selectedService.desc}
                    </p>

                    <div className="bg-[#F8FAFC] border border-[#142C45]/10 rounded-xl p-5 sm:p-6 space-y-3">
                      <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#142C45]">
                        What&rsquo;s Included
                      </h3>
                      <ul className="space-y-2.5">
                        {selectedService.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-[#142C45]/75">
                            <Check size={15} className="text-[#D92F26] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-3 border-t border-[#142C45]/10 text-xs uppercase tracking-[0.14em] text-[#142C45]/65">
                        Deliverables: <span className="text-[#142C45] font-medium">{selectedService.deliverables}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href="/book"
                        className="inline-flex items-center gap-2.5 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 rounded-md transition-colors"
                      >
                        Enquire for Dates <ArrowRight size={14} />
                      </Link>
                      <button
                        type="button"
                        onClick={backToServices}
                        className="inline-flex items-center gap-2 border border-[#142C45]/20 hover:border-[#142C45] text-[#142C45] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer"
                      >
                        All 9 Services
                      </button>
                    </div>
                  </div>
                ) : (
                  /* ALL 9 SERVICES LIST VIEW */
                  <div>
                    <div className="border-b border-[#142C45]/10 pb-6 mb-8">
                      <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mb-2">
                        Studio Disciplines
                      </span>
                      <h2 className="font-serif text-xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#142C45] leading-[1.12]">
                        Photography &amp; Production Services
                      </h2>
                    </div>

                    <div className="divide-y divide-[#142C45]/10">
                      {services.map((svc) => (
                        <article key={svc.id} className="py-5 sm:py-6 first:pt-0 last:pb-0 group">
                          <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-3 mb-2">
                            <div className="flex items-baseline gap-3 min-w-0">
                              <span className="font-mono text-xs font-semibold text-[#D92F26] shrink-0">
                                {svc.number}
                              </span>
                              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#142C45] leading-snug">
                                {svc.title}
                              </h3>
                            </div>
                            <span className="text-[10px] uppercase tracking-[0.18em] text-[#142C45]/50 shrink-0">
                              {svc.category}
                            </span>
                          </div>

                          <p className="text-[#142C45]/70 text-xs sm:text-sm leading-relaxed mb-4 max-w-2xl">
                            {svc.desc}
                          </p>

                          <div className="flex flex-wrap items-center gap-5">
                            <button
                              type="button"
                              onClick={() => openServiceDetail(svc.id)}
                              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#142C45] hover:text-[#D92F26] transition-colors cursor-pointer min-h-[44px] sm:min-h-[36px]"
                            >
                              Explore <ArrowRight size={12} />
                            </button>
                            <Link
                              href="/book"
                              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D92F26] hover:text-[#142C45] transition-colors min-h-[44px] sm:min-h-[36px]"
                            >
                              Enquire <ArrowRight size={12} />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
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
      </div>
    </PageTransition>
  );
}
