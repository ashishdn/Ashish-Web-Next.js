'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

const HEADER_OFFSET = -96;

/**
 * Inertia-based smooth scrolling for the whole site (Lenis).
 * Disabled for users who prefer reduced motion. Handles in-page anchor links
 * with an offset so section headings never hide under the floating header.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      autoRaf: true,
      anchors: { offset: HEADER_OFFSET },
    });
    window.__lenis = lenis;
    document.documentElement.classList.add('lenis-active');

    // Same-page links written as "/#section" (used by header/footer) also scroll smoothly.
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="/#"]');
      if (!link || window.location.pathname !== '/') return;
      const target = document.querySelector(link.getAttribute('href').slice(1));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: HEADER_OFFSET });
    };
    document.addEventListener('click', onClick);

    // Smoothly land on a section when arriving from another page (e.g. /projects -> /#contact).
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) requestAnimationFrame(() => lenis.scrollTo(target, { offset: HEADER_OFFSET, immediate: true }));
    }

    return () => {
      document.removeEventListener('click', onClick);
      document.documentElement.classList.remove('lenis-active');
      lenis.destroy();
      delete window.__lenis;
    };
  }, [pathname]);

  return null;
}
