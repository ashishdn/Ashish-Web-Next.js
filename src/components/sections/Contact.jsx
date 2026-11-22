'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';
import Reveal from '../ui/Reveal';

function useDhakaTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Dhaka',
      }).format(new Date());
    setTime(format());
    const timer = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const dhakaTime = useDhakaTime();
  const linkedin = siteConfig.socials.find((s) => s.icon === 'linkedin');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const rowClass =
    'group flex items-center justify-between gap-4 py-5 border-b border-[var(--border-subtle)] transition-colors';

  return (
    <section id="contact" className="relative py-20 md:py-28 border-t border-[var(--border-subtle)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="relative rounded-[36px] gradient-border bg-[var(--bg-card)]/60 overflow-hidden grain">
            <div
              className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-30 pointer-events-none bg-[radial-gradient(closest-side,rgba(113,91,255,0.9)_0%,rgba(113,91,255,0.35)_45%,transparent_100%)]"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-40 right-0 w-[460px] h-[460px] rounded-full opacity-20 pointer-events-none bg-[radial-gradient(closest-side,rgba(41,220,199,0.9)_0%,rgba(41,220,199,0.3)_45%,transparent_100%)]"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 p-7 sm:p-12 lg:p-16">
              {/* Pitch */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-6">
                  <span className="text-[var(--accent-secondary)] font-semibold">07</span>
                  <span className="h-px w-10 bg-[var(--border-default)]" aria-hidden="true" />
                  <span>Contact</span>
                </div>
                <h2 className="font-display font-bold text-[clamp(2.3rem,4.4vw,4rem)] leading-[0.98] tracking-tight text-[var(--text-primary)]">
                  Have a project
                  <br />
                  in mind? <span className="text-gradient">Let&apos;s talk.</span>
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                  A new WordPress website, an Elementor redesign, a WooCommerce store or a custom feature for your
                  existing platform — tell me about it and I&apos;ll reply with a clear plan, timeline and quote.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] pl-6 pr-5 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
                  >
                    Send an email
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Channels */}
              <div className="lg:col-span-5 lg:pl-6 lg:border-l border-[var(--border-subtle)]">
                <div className={`${rowClass} pt-0`}>
                  <div className="min-w-0">
                    <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-1">
                      <Mail className="w-3.5 h-3.5" /> Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="block truncate text-[15px] sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  <div>
                    <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-1">
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp / Call
                    </span>
                    <span className="text-[15px] sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                      {siteConfig.phone}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] transition-all group-hover:text-[var(--accent-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {linkedin && (
                  <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                    <div>
                      <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-1">
                        <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                      </span>
                      <span className="text-[15px] sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                        Connect professionally
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] transition-all group-hover:text-[var(--text-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                <div className={`${rowClass} border-b-0`}>
                  <div>
                    <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-1">
                      <MapPin className="w-3.5 h-3.5" /> Based in
                    </span>
                    <span className="text-[15px] sm:text-base font-semibold text-[var(--text-primary)]">
                      {siteConfig.location}
                    </span>
                    <span className="block text-xs text-[var(--text-muted)] mt-0.5">
                      Working with US, UK, EU &amp; AU time zones
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Clock className="w-3.5 h-3.5" /> Local
                    </span>
                    <span className="font-display font-bold text-2xl tabular-nums text-[var(--text-primary)]" suppressHydrationWarning>
                      {dhakaTime || '--:--'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
