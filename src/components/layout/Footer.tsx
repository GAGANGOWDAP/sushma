import React, { useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SOCIAL_LINKS } from '@/constants/social';
import { assetUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const Footer = () => {
  const [location] = useLocation();
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gsap-footer-reveal', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            once: true,
          },
        });

        const cameraEl = footerRef.current?.querySelector<HTMLElement>('.gsap-footer-camera');
        if (cameraEl) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              end: 'bottom bottom',
              scrub: 0.8,
            },
          });
          tl.to(cameraEl, { rotation: -6, y: -3, duration: 0.25, ease: 'sine.inOut' })
            .to(cameraEl, { rotation: 5, y: 2, duration: 0.25, ease: 'sine.inOut' })
            .to(cameraEl, { rotation: -3, y: -4, duration: 0.25, ease: 'power1.inOut' })
            .to(cameraEl, { rotation: 0, y: 0, duration: 0.25, ease: 'power2.out' });
        }
      });
    },
    { scope: footerRef }
  );

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="bg-[#FFFFFF] text-[#142C45] border-t border-[#142C45]/10">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 md:px-12 pt-12 sm:pt-16 pb-8">

        {/* Middle Asymmetric Studio & Navigation */}
        <div className="gsap-footer-reveal py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-b border-[#142C45]/15">
          {/* Studio Identity & Verified Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" onClick={handleLogoClick} className="inline-flex items-center gap-3.5">
              <img
                src={assetUrl('/logo.png')}
                alt="Sushma Digital Studio"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-bold tracking-wide text-[#142C45]">
                  Sushma
                </span>
                <span className="text-[#D92F26] text-[10px] font-bold tracking-[0.22em] uppercase">
                  Digital Studio
                </span>
              </div>
            </Link>

            <div className="space-y-2 text-sm text-[#142C45]/75 leading-relaxed">
              <p>RPC Layout, Vijayanagar, Bangalore, Karnataka</p>
              <p>
                <a
                  href="mailto:sushmadigitalstudio@gmail.com"
                  className="hover:text-[#142C45] transition-colors"
                >
                  sushmadigitalstudio@gmail.com
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.18em] font-semibold text-[#142C45]/80">
              <a
                href={SOCIAL_LINKS.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#142C45] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#142C45] transition-colors"
              >
                Facebook
              </a>
              <a
                href={SOCIAL_LINKS.WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#142C45] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation & Disciplines */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-8 lg:pl-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#142C45]/50 font-semibold mb-4">
                Exhibition
              </p>
              <ul className="space-y-2.5 text-sm text-[#142C45]/80">
                <li><Link href="/" className="hover:text-[#142C45] transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#142C45] transition-colors">About Studio</Link></li>
                <li><Link href="/portfolio" className="hover:text-[#142C45] transition-colors">Portfolio</Link></li>
                <li><Link href="/gallery" className="hover:text-[#142C45] transition-colors">Gallery</Link></li>
                <li><Link href="/blog" className="hover:text-[#142C45] transition-colors">Journal</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#142C45]/50 font-semibold mb-4">
                Services &amp; Studio
              </p>
              <ul className="space-y-2.5 text-sm text-[#142C45]/80">
                <li><Link href="/services" className="hover:text-[#142C45] transition-colors">All Services</Link></li>
                <li><Link href="/pricing" className="hover:text-[#142C45] transition-colors">Collections</Link></li>
                <li><Link href="/testimonials" className="hover:text-[#142C45] transition-colors">Client Stories</Link></li>
                <li><Link href="/faq" className="hover:text-[#142C45] transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-[#142C45] transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#142C45]/55">
          <p>&copy; {new Date().getFullYear()} Sushma Digital Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#142C45] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#142C45] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
