import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const categories = ['All', 'Booking & Reservations', 'Style & Equipment', 'Albums & Delivery'];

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
  const [filter, setFilter] = useState('All');

  const filteredSections = faqs.filter((section) => {
    if (filter === 'All') return true;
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

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <Breadcrumbs />
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              Studio Guide
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
              Frequently Asked Questions
            </h1>
            <p className="text-[#475569] text-base sm:text-lg max-w-2xl leading-relaxed">
              Everything you need to know about reserving dates, our photographic approach, and heirloom album delivery.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 12-Column Editorial Index + Accordion */}
      <section className="py-14 sm:py-24 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#64748B] font-semibold">
                Topics
              </p>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {categories.map((cat) => {
                  const isActive = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      className={`text-left text-sm py-1.5 border-l-2 pl-4 transition-colors ${
                        isActive
                          ? 'border-[#D92F26] text-[#142C45] font-semibold'
                          : 'border-[#E2E6EC] text-[#64748B] hover:text-[#142C45]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-[#E2E6EC]">
                <p className="text-sm text-[#475569] mb-4">
                  Have a specific question about your celebration?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#D92F26] hover:text-[#142C45] transition-colors"
                >
                  Contact Studio <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-12">
            {filteredSections.map((section) => (
              <div key={section.category}>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#142C45] font-normal pb-4 border-b border-[#E2E6EC] mb-4">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="w-full divide-y divide-[#E2E6EC]">
                  {section.items.map((item, idx) => (
                    <AccordionItem key={item.q} value={`${section.category}-${idx}`} className="border-none py-2">
                      <AccordionTrigger className="text-left font-serif text-lg text-[#142C45] hover:text-[#D92F26] hover:no-underline py-4">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[#475569] text-sm sm:text-base leading-relaxed pb-5">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
