import { twMerge } from 'tailwind-merge';

import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Normalizes asset URLs to respect Vite's base path for GitHub Pages and subpath deployments.
 */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${cleanPath}`;
}

/**
 * Generates a responsive srcSet for /portfolio/*.webp images using the 640w and full-size variants.
 */
export function portfolioSrcSet(path: string): string {
  const full = assetUrl(path);
  const w640 = assetUrl(path.replace(/\.webp$/i, '-640w.webp'));
  return `${w640} 640w, ${full} 1280w`;
}
