import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageTransition } from '@/components/ui/motion';
import { assetUrl } from '@/lib/utils';

const categories = ['Booking & Reservations', 'Style & Equipment', 'Albums & Delivery'];

const faqs = [
  {
    category: 'Booking & Reservations',
    items: [
      {
        q: 'How far in advance should we reserve our wedding date?',
        a: 'For weddings and large celebrations in Bangalore and across Karnataka, we recommend reserving 6 to 12 months in advance as prime muhurtham and weekend dates are booked very early. For portrait, baby shoots, and commercial assignments, 2 to 4 weeks notice is generally sufficient.',
      },
      {
        q: 'Do you travel for destination weddings across India?',
        a: 'Yes, absolutely. Prabhu and the Sushma Digital Studio crew frequently travel for destination weddings throughout Karnataka, South India, and pan-India venues. Travel and accommodation arrangements are coordinated transparently at actuals.',
      },
      {
        q: 'What is required to confirm and lock our booking?',
        a: 'An advance booking retainer and confirmation agreement lock in your date exclusively on our calendar. The remainder is scheduled around pre-event milestones and final delivery.',
      },
    ],
  },
  {
    category: 'Photography Style & Equipment',
    items: [
      {
        q: 'How would you describe your photographic style?',
        a: 'Our signature style combines emotional candid storytelling with regal editorial portraiture. With over two decades of heritage, we understand traditional rituals deeply while employing modern cinematic color-grading, prime optics, and dramatic lighting.',
      },
      {
        q: 'Do you offer 4K Drone, Live Webcasting & LED wall setups?',
        a: 'Yes. We provide complete in-house production including licensed 4K aerial drone cinematography, multi-camera HD live video mixing, worldwide webcast streaming, and indoor/outdoor LED wall displays.',
      },
    ],
  },
  {
    category: 'Albums & Delivery',
    items: [
      {
        q: 'How long does it take to receive our final photographs and albums?',
        a: 'Curated highlight previews are shared within days of your celebration. Complete color-graded digital master galleries and handcrafted archival albums are delivered within 3 to 5 weeks.',
      },
      {
        q: 'Are our digital photographs delivered without watermarks?',
        a: 'Yes. All master client deliverables are provided unwatermarked in full resolution with personal print and reproduction rights.',
      },
    ],
  },
];

export default function FAQ() {
  const [filter, setFilter] = useState('Booking & Reservations');
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filteredSections = faqs.filter((section) => {
    if (filter === 'Style & Equipment') return section.category.includes('Style');
    return section.category === filter;
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.flatMap((section) =>
      section.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      }))
    ),
  };

  return (
    <PageTransition>
      <SEO
        title="Frequently Asked Questions | Sushma Digital Studio"
        description="Answers to common questions about wedding photography bookings, destination travel, 4K drone & live streaming, and archival album delivery at Sushma Digital Studio Bangalore."
        canonical="https://gagangowdap.github.io/sushma/faq"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-[88px] md:pt-4 p-3 sm:p-4 bg-[#FFFFFF] text-[#142C45] border-b border-[#142C45]/10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
          {/* Left Sticky Photographic Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] relative rounded-2xl overflow-hidden bg-[#142C45] border border-[#142C45]/10 flex flex-col justify-end min-h-[54vh]">
            <img
              src={assetUrl('/faq-hero.jpg')}
              alt="Sushma Digital Studio FAQ & Studio Guide"
              className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
              fetchPriority="high"
              decoding="sync"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,44,69,0.22) 0%, rgba(20,44,69,0.12) 45%, rgba(20,44,69,0.84) 100%)',
              }}
            />
            <div className="relative z-10 p-6 sm:p-8">
              <h1 className="font-serif heading-grunge text-[clamp(3rem,6.5vw,5rem)] text-white font-extrabold uppercase leading-[0.88] tracking-[-0.03em]">
                FAQ
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/80 mt-2">
                Studio Guide &bull; Bangalore
              </p>
            </div>
          </div>

          {/* Right Independently Scrolling Editorial FAQ Directory */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#142C45]/10 rounded-2xl p-5 sm:p-10 md:p-12">
            {/* Category Filter Pills */}
            <nav aria-label="FAQ categories" className="flex flex-nowrap sm:flex-wrap overflow-x-auto justify-start gap-2 sm:gap-2.5 pb-4 sm:pb-8 mb-5 sm:mb-8 border-b border-[#142C45]/10">
              {categories.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`min-h-[44px] shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-md border text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D92F26] text-white border-[#D92F26]'
                        : 'bg-[#142C45]/[0.03] text-[#142C45]/75 border-[#142C45]/15 hover:text-[#142C45] hover:border-[#142C45]/30'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </nav>

            {/* Dotted-Rule Editorial FAQ Sections */}
            <div className="space-y-12">
              {filteredSections.map((section) => (
                <div key={section.category}>
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.01em] text-[#142C45] mb-6">
                    {section.category}
                  </h2>
                  <div className="space-y-5">
                    {section.items.map((item) => {
                      const isOpen = openQuestion === item.q;
                      return (
                        <article key={item.q} className="group">
                          <button
                            type="button"
                            onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                            aria-expanded={isOpen}
                            className="w-full min-h-[44px] text-left flex items-center gap-3 sm:gap-4 py-2.5 cursor-pointer"
                          >
                            <h3 className="font-sans text-sm sm:text-base font-medium uppercase tracking-[0.05em] sm:tracking-[0.06em] text-[#142C45] group-hover:text-[#D92F26] transition-colors flex-1 sm:flex-none sm:max-w-[75%]">
                              {item.q}
                            </h3>
                            <span className="hidden sm:block flex-1 border-b border-dotted border-[#142C45]/25" />
                            <ChevronDown
                              size={16}
                              className={`text-[#142C45]/60 group-hover:text-[#D92F26] shrink-0 transition-transform duration-300 ${
                                isOpen ? 'rotate-180 text-[#D92F26]' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <p className="text-[#142C45]/70 text-xs sm:text-sm leading-relaxed max-w-2xl pt-2 pb-3">
                              {item.a}
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-[#142C45]/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#142C45]/60">
                Still have questions about your celebration?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#D92F26] hover:bg-[#c02820] text-white text-[11px] uppercase tracking-[0.18em] font-semibold px-6 py-3 rounded-md transition-colors"
              >
                Contact Us <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
