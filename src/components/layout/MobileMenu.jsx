'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, X } from 'lucide-react';
import { siteConfig } from '@/data/site';

const socialIcons = { linkedin: Linkedin, github: Github };

export default function MobileMenu({ isOpen, onClose, navigation, activeSection, isHome }) {
  // On other pages, Link navigates home client-side instead of reloading the site.
  const PageLink = isHome ? 'a' : Link;

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] lg:hidden bg-[var(--bg-primary)]/95 backdrop-blur-md grain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="relative h-full flex flex-col px-6 pt-6 pb-8 overflow-y-auto" data-lenis-prevent>
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg text-[var(--text-primary)]">{siteConfig.brand}</span>
              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-12 flex-1" aria-label="Mobile">
              <ul className="space-y-1">
                {navigation.map((item, index) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + index * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <PageLink
                        href={isHome ? item.href : `/${item.href}`}
                        onClick={onClose}
                        className="group flex items-baseline gap-4 py-3 border-b border-[var(--border-subtle)]"
                      >
                        <span className="font-mono text-xs text-[var(--accent-secondary)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-display font-bold text-4xl tracking-tight transition-colors ${
                            isActive ? 'text-gradient' : 'text-[var(--text-primary)] group-hover:text-[var(--text-accent)]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </PageLink>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-10 space-y-5">
              <PageLink
                href={isHome ? '#contact' : '/#contact'}
                onClick={onClose}
                className="flex items-center justify-between w-full rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] px-6 py-4 font-semibold"
              >
                Start a project
                <ArrowUpRight className="w-5 h-5" />
              </PageLink>
              <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 hover:text-[var(--text-primary)]">
                  <Mail className="w-4 h-4" />
                  {siteConfig.email}
                </a>
                <div className="flex items-center gap-2">
                  {siteConfig.socials.map((social) => {
                    const Icon = socialIcons[social.icon] || Mail;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="w-10 h-10 rounded-full border border-[var(--border-default)] flex items-center justify-center hover:text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
