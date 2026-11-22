'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '@/data/site';

const socialIconMap = {
  linkedin: Linkedin,
  github: Github,
};

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-7">
            <p className="font-display font-bold text-2xl text-[var(--text-primary)]">{siteConfig.brand}</p>
            <p className="mt-2 text-sm font-medium text-[var(--text-accent)]">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">{siteConfig.footerDescription}</p>
          </div>

          <div className="md:col-span-5 md:text-right">
            <p className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-4">Connect</p>
            <div className="flex items-center md:justify-end gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = socialIconMap[social.icon] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="hover-lift w-11 h-11 rounded-full border border-[var(--border-default)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-block text-sm text-[var(--text-secondary)] underline decoration-[var(--border-default)] underline-offset-4 hover:text-[var(--text-primary)] hover:decoration-[var(--accent-secondary)] transition-colors break-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        {/* Oversized wordmark — SVG text always fits the container width exactly */}
        <div aria-hidden="true" className="select-none pointer-events-none pb-6">
          <svg viewBox="0 0 1000 140" className="block w-full h-auto" role="presentation">
            <defs>
              <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6a58f0" />
                <stop offset="55%" stopColor="#3b3a8f" />
                <stop offset="100%" stopColor="#162036" />
              </linearGradient>
            </defs>
            <text
              x="500"
              y="118"
              textAnchor="middle"
              textLength="990"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-wordmark)"
              className="font-display"
              style={{ fontSize: 150, fontWeight: 700, letterSpacing: '-0.02em' }}
            >
              {siteConfig.brand}
            </text>
          </svg>
        </div>

        <div className="relative pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[var(--text-muted)] text-center sm:text-left">{siteConfig.copyright}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Back to top
            <span className="w-8 h-8 rounded-full border border-[var(--border-default)] flex items-center justify-center group-hover:border-[var(--border-accent)]">
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
