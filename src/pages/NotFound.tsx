import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { assetUrl } from '@/lib/utils';

export default function NotFound() {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-[#142C45] text-white overflow-hidden">
      <SEO
        title="Page Not Found (404)"
        description="The requested page could not be found. Return to Sushma Digital Studio homepage."
        noIndex
      />
      <img
        src={assetUrl('/portfolio/0I0A3419.webp')}
        alt="Sushma Digital Studio wedding photography"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
        decoding="async"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-32">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: '404 Error' }]} />
        </div>
        <span className="text-[#D92F26] text-xs uppercase tracking-[0.28em] font-semibold block mb-4">
          Error 404
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-white font-normal leading-[1.1] mb-6">
          Frame Not Found.
        </h1>
        <p className="text-white/80 text-base sm:text-lg max-w-xl mb-10 leading-relaxed">
          The photograph or page you were seeking has moved or does not exist in our studio archive.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors"
          >
            Return to Studio Home <ArrowRight size={15} />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 border border-white/40 hover:border-white text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors"
          >
            Explore Portfolio
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 border border-white/40 hover:border-white text-white text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
