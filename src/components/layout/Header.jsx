'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { siteConfig } from '@/data/site';
import MobileMenu from './MobileMenu';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // On other pages, Link navigates home client-side instead of reloading the site.
  const PageLink = isHome ? 'a' : Link;

  // Logo click on the home page: jump straight back to the hero.
  // From any other page, the link navigates home and Next.js opens it at the top.
  const goToTop = (event) => {
    if (!isHome) return;
    event.preventDefault();
    if (window.location.hash) window.history.replaceState(null, '', '/');
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 0.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section that occupies the middle of the viewport.
  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return undefined;
    }
    const ids = siteConfig.navigation.map((item) => item.href.replace('#', ''));
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActiveSection('');
    };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [isHome]);

  return (
    <>
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1080px] flex items-center justify-between gap-3 rounded-full border pl-2 pr-2 py-2 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ${
            isScrolled
              ? 'bg-[var(--bg-primary)]/80 border-[var(--border-default)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)]'
              : 'bg-[var(--bg-primary)]/40 border-[var(--border-subtle)]'
          }`}
        >
          {/* Brand */}
          <Link href="/" onClick={goToTop} className="flex items-center gap-2 pl-4 pr-2 py-1.5" aria-label={`${siteConfig.brand} home`}>
            <span className="font-display font-bold text-[17px] tracking-tight text-[var(--accent-secondary)]" aria-hidden="true">
              &lt;AW&gt;
            </span>
            <span className="font-display font-bold text-[17px] tracking-tight text-[var(--text-primary)]">
              {siteConfig.brand}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center" aria-label="Primary">
            {siteConfig.navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <PageLink
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  className={`relative px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[var(--bg-card)] border border-[var(--border-default)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </PageLink>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <PageLink
              href={isHome ? '#contact' : '/#contact'}
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] pl-4 pr-3 py-2 text-[13px] font-semibold transition-colors hover:bg-white"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              Let&apos;s talk
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </PageLink>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full border border-[var(--border-default)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navigation={siteConfig.navigation}
        activeSection={activeSection}
        isHome={isHome}
      />
    </>
  );
}
