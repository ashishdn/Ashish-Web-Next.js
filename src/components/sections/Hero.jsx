'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

const ease = [0.16, 1, 0.3, 1];

function RotatingWord({ words }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(timer);
  }, [reduceMotion, words.length]);

  return (
    <span className="relative inline-grid align-bottom overflow-hidden pb-[0.08em]">
      {/* Reserve width of the longest word so the line never jumps */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {words.reduce((a, b) => (b.length > a.length ? b : a), '')}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 text-gradient"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function CodeCard() {
  const reduceMotion = useReducedMotion();

  const k = 'text-[#c4b8ff]'; // keys
  const s = 'text-[#7ee7d8]'; // strings
  const p = 'text-[var(--text-muted)]'; // punctuation

  const lines = [
    <><span className="text-[#ff8fb1]">const</span> <span className="text-white">developer</span> <span className={p}>=</span> <span className={p}>{'{'}</span></>,
    <>&nbsp;&nbsp;<span className={k}>name</span><span className={p}>:</span> <span className={s}>&apos;Ashish Kumar Deb Nath&apos;</span><span className={p}>,</span></>,
    <>&nbsp;&nbsp;<span className={k}>role</span><span className={p}>:</span> <span className={s}>&apos;WordPress &amp; Elementor Expert&apos;</span><span className={p}>,</span></>,
    <>&nbsp;&nbsp;<span className={k}>stack</span><span className={p}>: [</span><span className={s}>&apos;WP&apos;</span><span className={p}>,</span> <span className={s}>&apos;WooCommerce&apos;</span><span className={p}>,</span> <span className={s}>&apos;Next.js&apos;</span><span className={p}>],</span></>,
    <>&nbsp;&nbsp;<span className={k}>basedIn</span><span className={p}>:</span> <span className={s}>&apos;Dhaka, Bangladesh&apos;</span><span className={p}>,</span></>,
    <>&nbsp;&nbsp;<span className={k}>clients</span><span className={p}>: [</span><span className={s}>&apos;US&apos;</span><span className={p}>,</span> <span className={s}>&apos;UK&apos;</span><span className={p}>,</span> <span className={s}>&apos;EU&apos;</span><span className={p}>,</span> <span className={s}>&apos;AU&apos;</span><span className={p}>],</span></>,
    <>&nbsp;&nbsp;<span className={k}>available</span><span className={p}>:</span> <span className="text-[#ffcf7a]">true</span><span className={p}>,</span></>,
    <><span className={p}>{'};'}</span><span className="caret inline-block w-[7px] h-[15px] ml-1 align-middle bg-[var(--accent-secondary)]" /></>,
  ];

  return (
    <div className="relative">
      {/* Soft ambient glow that melts into the background (no hard shadow edge) */}
      <div
        className="absolute -inset-x-10 -inset-y-12 -z-10 pointer-events-none opacity-70 bg-[radial-gradient(60%_55%_at_50%_55%,rgba(113,91,255,0.28)_0%,rgba(41,220,199,0.08)_45%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="relative rounded-3xl gradient-border bg-[var(--bg-card)] shadow-[0_24px_60px_-28px_rgba(5,8,20,0.9)]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">developer.js</span>
          <span className="w-12" />
        </div>
        <pre className="px-5 py-5 font-mono text-[12px] sm:text-[13px] leading-[1.9] overflow-x-auto no-scrollbar">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="w-6 shrink-0 select-none text-right pr-4 text-[var(--border-default)]">{i + 1}</span>
              <code className="whitespace-pre">{line}</code>
            </div>
          ))}
        </pre>
      </div>

      {/* Floating chips */}
      <div className="absolute -left-4 sm:-left-8 -bottom-12 hidden sm:flex items-center gap-2 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]">
        <span className="w-8 h-8 rounded-xl bg-[var(--accent-secondary-soft)] border border-[var(--border-teal)] flex items-center justify-center font-mono text-[11px] font-bold text-[var(--accent-secondary)]">
          {siteConfig.stats[1]?.value}
        </span>
        <span className="text-[12px] leading-tight text-[var(--text-secondary)]">
          Projects
          <br />
          <span className="text-[var(--text-primary)] font-semibold">delivered</span>
        </span>
      </div>
      <div className="absolute -right-3 -top-5 hidden sm:block rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary)] px-4 py-2 font-mono text-[11px] font-semibold text-white shadow-[0_12px_30px_-12px_var(--accent-primary)]">
        Elementor Pro ✦
      </div>
    </div>
  );
}

export default function Hero() {
  const { hero, stats } = siteConfig;
  const marqueeItems = [
    ...hero.technologies,
    'PHP',
    'JetEngine',
    'ACF',
    'Shopify',
    'Tailwind CSS',
    'Figma',
    'REST APIs',
    'Core Web Vitals',
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40 grain">
      {/* Ambient background */}
      <div className="absolute inset-0 grid-fade pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-40 pointer-events-none bg-[radial-gradient(closest-side,rgba(113,91,255,0.9)_0%,rgba(113,91,255,0.35)_45%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none bg-[radial-gradient(closest-side,rgba(41,220,199,0.9)_0%,rgba(41,220,199,0.3)_45%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left */}
          <div className="lg:col-span-7 min-w-0 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] px-3 py-1.5 font-mono text-[11px] text-[var(--accent-secondary)]">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-70 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
                </span>
                Available for new projects
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5" />
                Dhaka, BD · Working worldwide
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="font-mono text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[var(--text-muted)] mb-4"
            >
              Ashish Kumar — Web Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="font-display font-bold text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]"
            >
              <span className="sr-only">
                Ashish Kumar — WordPress, Elementor, WooCommerce and Next.js developer.
              </span>
              <span aria-hidden="true">
                Premium <RotatingWord words={hero.rotatingWords} />
                <br />
                websites, built to <span className="italic font-bold text-[var(--text-secondary)]">perform.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease }}
              className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              I design and develop custom WordPress & Elementor websites, WooCommerce stores and modern
              Next.js builds for businesses in the USA, UK and worldwide — fast, pixel-perfect and easy to manage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] pl-6 pr-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_var(--accent-primary)] transition-[background-color,box-shadow] duration-300 hover:bg-[var(--accent-primary-hover)] hover:shadow-[0_20px_50px_-12px_var(--accent-primary)]"
              >
                Start a project
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-card)]/50 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                View my work
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex w-12 h-12 items-center justify-center rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] transition-colors hover:border-[var(--accent-secondary)]"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <CodeCard />
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="mt-20 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="group bg-[var(--bg-primary)] hover:bg-[var(--bg-card)] transition-colors duration-500 py-7 px-4 sm:px-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
                {stat.value.replace(/[^0-9]/g, '')}
                <span className="text-gradient">{stat.value.replace(/[0-9]/g, '')}</span>
              </dd>
              <dd className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{stat.label}</dd>
              <dd className="text-xs text-[var(--text-muted)]">{stat.description}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Tech marquee */}
      <div className="marquee relative py-8 fade-x overflow-hidden" aria-label="Technologies I work with">
        <div className="marquee-track flex w-max gap-10">
          {[...marqueeItems, ...marqueeItems].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              aria-hidden={i >= marqueeItems.length}
              className="flex items-center gap-10 font-display font-bold text-xl sm:text-2xl text-[var(--text-muted)]/70 whitespace-nowrap"
            >
              {tech}
              <span className="text-[var(--accent-primary)] text-base">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
