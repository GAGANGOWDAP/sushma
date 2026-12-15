import React from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants/social';
import { assetUrl } from '@/lib/utils';

export const Footer = () => {
  const [location] = useLocation();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#142C45] text-white border-t border-white/10">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 pt-12 sm:pt-16 pb-8">
        {/* Top Editorial Closing Statement */}
        <div className="pb-10 sm:pb-12 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <p className="font-editorial-italic text-xl sm:text-2xl text-white/75 mb-2">
              Every frame is an heirloom.
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal leading-[1.12]">
              Moments Worth Keeping. Stories Worth Remembering.
            </h2>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-3 bg-[#D92F26] hover:bg-[#c02820] text-white text-xs uppercase tracking-[0.2em] font-semibold px-7 py-4 transition-colors self-start lg:self-auto shrink-0"
          >
            Enquire for Dates <ArrowRight size={14} />
          </Link>
        </div>

        {/* Middle Asymmetric Studio & Navigation */}
        <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-b border-white/15">
          {/* Studio Identity & Verified Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" onClick={handleLogoClick} className="inline-flex items-center gap-3.5">
              <img
                src={assetUrl('/logo.png')}
                alt="Sushma Digital Studio"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-bold tracking-wide text-white">
                  Sushma
                </span>
                <span className="text-[#D92F26] text-[10px] font-bold tracking-[0.22em] uppercase">
                  Digital Studio
                </span>
              </div>
            </Link>

            <div className="space-y-2 text-sm text-white/75 leading-relaxed">
              <p>RPC Layout, Vijayanagar, Bangalore, Karnataka</p>
              <p>
                <a
                  href="mailto:sushmadigitalstudio@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  sushmadigitalstudio@gmail.com
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.18em] font-semibold text-white/80">
              <a
                href={SOCIAL_LINKS.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={SOCIAL_LINKS.YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
              <a
                href={SOCIAL_LINKS.WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation & Disciplines */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-8 lg:pl-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-semibold mb-4">
                Exhibition
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Studio</Link></li>
                <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Journal</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-semibold mb-4">
                Services &amp; Studio
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li><Link href="/services" className="hover:text-white transition-colors">All Services</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Collections</Link></li>
                <li><Link href="/testimonials" className="hover:text-white transition-colors">Client Stories</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {new Date().getFullYear()} Sushma Digital Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
