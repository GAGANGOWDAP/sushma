import React, { useState, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gsap-blog-hero-stagger', {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
        });

        const featuredImg = document.querySelector('.gsap-blog-featured-img');
        if (featuredImg) {
          gsap.fromTo(
            featuredImg,
            { scale: 1.04, opacity: 0, clipPath: 'inset(5% 0% 5% 0%)' },
            {
              scale: 1,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'all',
            }
          );
        }

        gsap.utils.toArray<HTMLElement>('.gsap-blog-card').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'all',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      });
    },
    { scope: containerRef, dependencies: [activeCategory] }
  );

  const featured = BLOG_POSTS.find((p) => p.featured);
  const filteredPosts = BLOG_POSTS
    .filter((p) => !p.featured)
    .filter((p) => activeCategory === 'All' || p.category === activeCategory);

  return (
    <PageTransition>
      <div ref={containerRef}>
      <SEO
        title="Photography Journal & Insights"
        description="Read wedding photography tips, Bangalore photoshoot location guides, ritual timeline advice, and lighting insights from 21+ years of professional photography on the Sushma Digital Studio Journal."
        canonical="https://sushmadigitalstudio.com/blog"
      />

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#FFFFFF] text-[#142C45] border-b border-[#142C45]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="gsap-blog-hero-stagger text-[#142C45]/70">
            <Breadcrumbs />
          </div>
          <span className="gsap-blog-hero-stagger text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
            The Journal
          </span>
          <h1 className="gsap-blog-hero-stagger font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
            Photography Journal &amp; Wedding Guides
          </h1>
          <p className="gsap-blog-hero-stagger text-[#142C45]/70 text-base sm:text-lg max-w-2xl leading-relaxed">
            Perspectives on photographic lighting, wedding heritage, video engineering, and visual storytelling from 21+ years in the field.
          </p>

          {/* Minimal Underline Category Filter */}
          <div className="flex flex-wrap gap-6 mt-10 pt-6 border-t border-[#142C45]/10">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs uppercase tracking-[0.2em] font-semibold pb-2 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#D92F26] border-[#D92F26]'
                      : 'text-[#142C45]/55 border-transparent hover:text-[#142C45]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Lead Story */}
      {featured && (activeCategory === 'All' || featured.category === activeCategory) && (
        <section className="py-14 sm:py-20 bg-[#F5F6F8] border-b border-[#E2E6EC]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <Link href={`/blog/${featured.id}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="gsap-blog-featured-img lg:col-span-7 aspect-[16/10] overflow-hidden bg-white">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  fetchPriority="high"
                  decoding="sync"
                />
              </div>
                <div className="lg:col-span-5">
                  <span className="text-[#D92F26] text-xs uppercase tracking-[0.22em] font-semibold block mb-3">
                    Featured Essay &bull; {featured.category}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#142C45] font-normal leading-snug mb-4 group-hover:text-[#D92F26] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[#475569] text-base leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#64748B] pt-4 border-t border-[#E2E6EC]">
                    <span>{featured.date} &bull; {featured.readTime}</span>
                    <span className="text-[#142C45] font-semibold inline-flex items-center gap-1.5 group-hover:text-[#D92F26] transition-colors">
                      Read Essay <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
          </div>
        </section>
      )}

      {/* Editorial Article Grid: Varied proportions */}
      <section className="py-12 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-10 items-start">
            {filteredPosts.map((post, idx) => {
              const layouts = [
                { span: 'md:col-span-7', aspect: 'aspect-[16/10]' },
                { span: 'md:col-span-5', aspect: 'aspect-[4/5]' },
                { span: 'md:col-span-4', aspect: 'aspect-[4/3]' },
                { span: 'md:col-span-4', aspect: 'aspect-[3/4]' },
                { span: 'md:col-span-4', aspect: 'aspect-[16/10]' },
              ];
              const layout = layouts[idx % layouts.length];

              return (
                <div key={post.id} className={`gsap-blog-card ${layout.span}`}>
                  <Link href={`/blog/${post.id}`} className="group block border-b border-[#E2E6EC] pb-7 h-full flex flex-col justify-between">
                    <div>
                      <div className={`${layout.aspect} overflow-hidden bg-[#F5F6F8] mb-4`}>
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <span className="text-[#D92F26] text-[11px] uppercase tracking-[0.2em] font-semibold block mb-2">
                        {post.category}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#142C45] font-normal leading-snug mb-2.5 group-hover:text-[#D92F26] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#64748B]">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FAQSection
        subtitle="Editorial Archive"
        title="Journal & Wedding Planning FAQ"
        description="Practical advice for couples preparing their ceremony timelines and photography."
        items={[
          {
            q: 'Can we request a custom pre-wedding location consultation?',
            a: 'Yes. Prabhu and our team help couples select heritage, architectural, or natural-light locations across Bangalore and Karnataka.',
          },
          {
            q: 'How early should we plan our wedding photography timeline?',
            a: 'We recommend sharing your auspicious muhurtha timings at least 2–3 weeks before the ceremony so we can plan lighting and multi-camera positioning.',
          },
        ]}
      />
      </div>
    </PageTransition>
  );
}
