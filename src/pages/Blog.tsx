import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageTransition, FadeIn } from '@/components/ui/motion';
import { FAQSection } from '@/components/common/FAQSection';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const featured = BLOG_POSTS.find((p) => p.featured);
  const filteredPosts = BLOG_POSTS
    .filter((p) => !p.featured)
    .filter((p) => activeCategory === 'All' || p.category === activeCategory);

  return (
    <PageTransition>
      <SEO
        title="Photography Journal & Insights"
        description="Read wedding photography tips, Bangalore photoshoot location guides, ritual timeline advice, and lighting insights from 21+ years of professional photography on the Sushma Digital Studio Journal."
        canonical="https://sushmadigitalstudio.com/blog"
      />

      {/* Editorial Header */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#FFFFFF] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <Breadcrumbs />
            <span className="text-[#D92F26] text-xs uppercase tracking-[0.25em] font-semibold block mt-6 mb-3">
              The Journal
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#142C45] font-normal leading-[1.1] max-w-4xl mb-5">
              Photography Journal &amp; Wedding Guides
            </h1>
            <p className="text-[#475569] text-base sm:text-lg max-w-2xl leading-relaxed">
              Perspectives on photographic lighting, wedding heritage, video engineering, and visual storytelling from 21+ years in the field.
            </p>
          </FadeIn>

          {/* Minimal Underline Category Filter */}
          <div className="flex flex-wrap gap-6 mt-10 pt-6 border-t border-[#E2E6EC]">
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

      {/* Featured Lead Story */}
      {featured && (activeCategory === 'All' || featured.category === activeCategory) && (
        <section className="py-14 sm:py-20 bg-[#F5F6F8] border-b border-[#E2E6EC]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeIn>
              <Link href={`/blog/${featured.id}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-white">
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
            </FadeIn>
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
                <FadeIn key={post.id} delay={idx * 0.05} className={layout.span}>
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
                </FadeIn>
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
    </PageTransition>
  );
}
