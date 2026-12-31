import React from 'react';
import { assetUrl } from '@/lib/utils';

/**
 * Renders the pen-and-ink photography sketch border around the centered
 * Sushma logo on the pure-white opening intro curtain.
 * - Desktop/tablet (sm+): full landscape poster composition.
 * - Mobile (<sm): top and bottom illustration bands framing a clear central logo zone.
 */
export const IntroSketchBorder: React.FC = () => {
  return (
    <div
      className="pointer-events-none select-none fixed inset-0 overflow-hidden bg-[#FFFFFF]"
      aria-hidden="true"
    >
      {/* Desktop (lg+): landscape composition */}
      <div className="hidden lg:flex w-full h-full items-center justify-center">
        <img
          src={assetUrl('/intro-sketch-bg.jpg')}
          alt=""
          className="gsap-intro-sketch w-full h-full object-contain opacity-95 mix-blend-multiply"
          fetchPriority="high"
          decoding="sync"
        />
      </div>

      {/* Tablet (sm to lg): dedicated tablet sketch composition */}
      <div className="hidden sm:flex lg:hidden w-full h-full items-center justify-center">
        <img
          src={assetUrl('/intro-sketch-tablet.jpg')}
          alt=""
          className="gsap-intro-sketch w-full h-full object-contain opacity-95 mix-blend-multiply"
          fetchPriority="high"
          decoding="sync"
        />
      </div>

      {/* Mobile (<640px): dedicated portrait sketch composition */}
      <div className="flex sm:hidden w-full h-full items-center justify-center">
        <img
          src={assetUrl('/intro-sketch-mobile.jpg')}
          alt=""
          className="gsap-intro-sketch w-full h-full object-contain opacity-95 mix-blend-multiply"
          fetchPriority="high"
          decoding="sync"
        />
      </div>
    </div>
  );
};
