'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { siteConfig } from '@/data/site';
import MobileMenu from './MobileMenu';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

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
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1080px] flex items-center justify-between gap-3 rounded-full border pl-2 pr-2 py-2 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ${
            isScrolled
              ? 'bg-[var(--bg-primary)]/80 border-[var(--border-default)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)]'
              : 'bg-[var(--bg-primary)]/40 border-[var(--border-subtle)]'
          }`}
        >
          {/* Brand */}
          <Link href="/" className="group flex items-center pl-4 pr-2 py-1.5" aria-label={`${siteConfig.brand} home`}>
            <span className="font-display font-bold text-[17px] tracking-tight text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--text-accent)]">
              {siteConfig.brand}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center" aria-label="Primary">
            {siteConfig.navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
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
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={isHome ? '#contact' : '/#contact'}
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] pl-4 pr-3 py-2 text-[13px] font-semibold transition-colors hover:bg-white"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              Let&apos;s talk
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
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
