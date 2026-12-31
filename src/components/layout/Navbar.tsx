import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { assetUrl } from '@/lib/utils';

export const Navbar = () => {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return location !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = location === '/' && !isScrolled && !mobileMenuOpen;
  const useLightText = isTransparent;

  useEffect(() => {
    setMobileMenuOpen(false);
    if (location !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHeroRevealed(true);
      return;
    }
    const onHeroReveal = (e: Event) => {
      const detail = (e as CustomEvent<{ visible: boolean }>).detail;
      setHeroRevealed(Boolean(detail?.visible));
    };
    window.addEventListener('sushma:hero-reveal', onHeroReveal);
    return () => window.removeEventListener('sushma:hero-reveal', onHeroReveal);
  }, [location]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Scroll progress bar in Signature Red */}
      <motion.div
        className={`fixed top-0 left-0 right-0 h-[2px] bg-[#D92F26] origin-left z-50 pointer-events-none transition-opacity duration-300 ${
          location === '/' && !heroRevealed ? 'opacity-0 invisible' : 'opacity-100 visible'
        }`}
        style={{ scaleX }}
      />

      <header
        className={`fixed top-3 left-3 right-3 sm:right-auto sm:top-7 sm:left-7 z-40 transition-all duration-500 ${
          location === '/' && !heroRevealed
            ? 'opacity-0 pointer-events-none invisible'
            : 'opacity-100 pointer-events-auto visible'
        }`}
      >
        <div className="relative w-full sm:w-auto min-h-[68px] sm:min-h-0 inline-flex items-center justify-between sm:justify-start gap-2 sm:gap-4 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#142C45]/15 rounded-lg px-2.5 py-2 shadow-2xl">
          {/* Menu Toggle */}
          <button
            type="button"
            className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center rounded-md border border-[#142C45]/15 bg-white/[0.03] text-[#142C45] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            data-testid="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Brand */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:static sm:translate-x-0 sm:translate-y-0 flex items-center gap-2 cursor-pointer min-w-0"
          >
            <img
              src={assetUrl('/logo.png')}
              alt="Sushma Digital Studio"
              className="h-[50px] sm:h-6 w-auto object-contain shrink-0"
            />
            <span className="hidden sm:inline font-serif text-sm font-extrabold tracking-[0.06em] uppercase text-[#142C45] group-hover:text-white transition-colors truncate">
              Sushma Digital Studio
            </span>
          </Link>

          {/* Contact Us CTA */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center min-h-[44px] sm:min-h-0 px-3 sm:px-3.5 py-2 rounded-md border border-[#142C45]/15 bg-white/[0.03] hover:bg-[#D92F26] hover:border-[#D92F26] text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] font-medium text-[#142C45] hover:text-white transition-colors whitespace-nowrap shrink-0"
            data-testid="nav-book-button"
          >
            Contact Us
          </Link>
        </div>
      </header>

      {/* Immersive Editorial Menu Overlay */}
      <div
        className={`fixed inset-0 z-[70] transition-all duration-500 ease-out ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        {/* Subtle dark backdrop */}
        <div
          className="absolute inset-0 bg-[#FFFFFF]/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div className="relative z-10 h-full w-full p-3 sm:p-5 flex items-stretch justify-between gap-4 pointer-events-none">
          {/* Left Floating Navigation Panel */}
          <div className="pointer-events-auto w-full sm:w-[320px] md:w-[360px] bg-[#FFFFFF]/95 backdrop-blur-xl border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-md border border-[#142C45]/15 bg-white/[0.03] text-[#142C45]/80 hover:text-[#142C45] hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#142C45]/45 font-medium">
                Menu
              </span>
            </div>

            <nav className="flex flex-col gap-5 sm:gap-6 my-auto py-8">
              {navLinks.map((link) => {
                const isActive = location === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-sans text-xl sm:text-2xl uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#D92F26] font-semibold' : 'text-[#142C45]/85 hover:text-[#142C45] font-normal'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-md text-[11px] uppercase tracking-[0.2em] font-semibold bg-[#D92F26] hover:bg-[#c02820] text-[#142C45] transition-colors"
                data-testid="nav-mobile-book"
              >
                Contact Us
              </Link>
              <p className="text-[10px] text-[#142C45]/45 uppercase tracking-[0.2em] text-center">
                Bangalore &bull; Est. 2005
              </p>
            </div>
          </div>

          {/* Right Stacked Visual Preview Cards (Desktop) */}
          <div className="hidden lg:flex flex-col gap-3 w-[320px] xl:w-[360px] pointer-events-auto">
            {[
              { label: 'About', path: '/about', img: '/portfolio/0I0A3419.webp' },
              { label: 'Services', path: '/services', img: '/portfolio/0I0A4123.webp' },
              { label: 'Portfolio', path: '/portfolio', img: '/portfolio/0I0A3445.webp' },
            ].map((card) => (
              <Link
                key={card.path}
                href={card.path}
                onClick={() => setMobileMenuOpen(false)}
                className="group relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#FFFFFF] shadow-xl"
              >
                <img
                  src={assetUrl(card.img)}
                  alt={card.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,44,69,0.05) 35%, rgba(20,44,69,0.78) 100%)',
                  }}
                />
                <div className="absolute bottom-0 right-0 bg-[#FFFFFF] rounded-tl-2xl pl-4 pr-3 pt-2.5 pb-2 flex items-center gap-2.5 text-[#142C45] text-xs font-medium tracking-wide">
                  <span>{card.label}</span>
                  <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-[11px] group-hover:bg-[#FFFFFF] group-hover:text-[#142C45] transition-colors">
                    &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
