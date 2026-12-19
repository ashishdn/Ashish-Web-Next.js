'use client';

import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

const ease = [0.16, 1, 0.3, 1];

/**
 * CSS entrance animation (see .hero-in in globals.css). It plays as soon as the HTML
 * paints, so the hero never waits for JavaScript to load before becoming visible.
 */
const heroIn = (y, duration, delay = 0, scale = false) => ({
  '--hero-y': `${y}px`,
  '--hero-scale': scale ? 0.985 : 1,
  '--hero-dur': `${duration}s`,
  '--hero-delay': `${delay}s`,
});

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

const BUILD_STEPS = ['Compiling theme…', 'Optimizing images…', 'Build ready ✓'];

/** Terminal chip that loops through a short "build" so the card feels alive. */
function BuildTerminal() {
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => setTick((s) => (s + 1) % BUILD_STEPS.length), 1800);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const step = reduceMotion ? BUILD_STEPS.length - 1 : tick;
  const done = step === BUILD_STEPS.length - 1;

  return (
    <div className="w-[190px] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)] overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--border-subtle)]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        <span className="ml-auto font-mono text-[9px] text-[var(--text-muted)]">terminal</span>
      </div>
      <div className="px-3 py-2.5 font-mono text-[10.5px] leading-[1.7]">
        <div className="text-[var(--text-muted)]">
          <span className="text-[var(--accent-secondary)]">$</span> npm run build
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className={done ? 'text-[#7ee7d8]' : 'text-[#c4b8ff]'}
          >
            {BUILD_STEPS[step]}
          </motion.div>
        </AnimatePresence>
        <div className="mt-1.5 h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
          <motion.div
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
            animate={{ scaleX: (step + 1) / BUILD_STEPS.length }}
            transition={{ duration: 0.5, ease }}
          />
        </div>
      </div>
    </div>
  );
}

/** Lighthouse-style performance ring. */
function ScoreRing() {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)]">
      <span className="relative w-11 h-11">
        <svg viewBox="0 0 40 40" className="w-11 h-11 -rotate-90" aria-hidden="true">
          <circle cx="20" cy="20" r={radius} fill="none" stroke="var(--border-subtle)" strokeWidth="3.5" />
          <motion.circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke="#28c840"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * 0.01 }}
            transition={{ duration: 1.6, delay: 0.8, ease }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[12px] font-bold text-[#5ee07a]">99</span>
      </span>
      <span className="text-[11px] leading-tight text-[var(--text-secondary)]">
        PageSpeed
        <br />
        <span className="text-[var(--text-primary)] font-semibold">Performance</span>
      </span>
    </div>
  );
}

/** Portrait card with gently floating chips around the photo. */
function PortraitCard() {
  // CSS float vars (see .float-chip in globals.css); runs on the GPU for a jitter-free bob.
  const float = (distance, duration, delay = 0) => ({
    '--float-y': `-${distance}px`,
    '--float-duration': `${duration}s`,
    '--float-delay': `${delay}s`,
  });

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      {/* Ambient glow that melts into the page background */}
      <div
        className="absolute -inset-x-12 -inset-y-14 -z-10 pointer-events-none bg-[radial-gradient(55%_50%_at_50%_50%,rgba(113,91,255,0.38)_0%,rgba(41,220,199,0.10)_50%,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Spinning gradient ring behind the frame */}
        <div className="absolute -inset-[2px] rounded-[30px] overflow-hidden" aria-hidden="true">
          <div className="absolute inset-[-60%] animate-[spin_9s_linear_infinite] motion-reduce:animate-none bg-[conic-gradient(from_0deg,var(--accent-primary),var(--accent-secondary),transparent_35%,transparent_65%,var(--accent-primary))]" />
        </div>

        {/* Photo */}
        <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-[var(--bg-card)] shadow-[0_30px_80px_-30px_rgba(5,8,20,0.95)]">
          <img
            src="/assets/images/ashish-portrait.webp"
            alt="Ashish Kumar Deb Nath, WordPress and Next.js developer, at his desk"
            width={900}
            height={750}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[48%_30%] scale-[1.04]"
          />
          {/* Tint so the photo's warm tones sit in the site's navy/violet palette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080c18] via-[#080c18]/10 to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 mix-blend-soft-light bg-[linear-gradient(135deg,rgba(113,91,255,0.35),transparent_45%,rgba(41,220,199,0.25))]" aria-hidden="true" />
          {/* Subtle grid lines, like a design canvas */}
          <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:32px_32px]" aria-hidden="true" />

          {/* Name plate */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b1122]/70 backdrop-blur-md px-4 py-3">
            <div className="min-w-0">
              <p className="font-display font-semibold text-[15px] text-white truncate">Ashish Kumar Deb Nath</p>
              <p className="font-mono text-[10.5px] text-[var(--text-muted)] truncate">WordPress · Elementor · Next.js</p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[10px] text-[var(--accent-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
              Online
            </span>
          </div>
        </div>

        {/* Floating chips */}
        <div className="float-chip absolute -left-6 sm:-left-14 top-[14%] hidden sm:block" style={float(6, 6)}>
          <BuildTerminal />
        </div>

        <div
          className="float-chip absolute -right-3 sm:-right-8 -top-4 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary)] px-4 py-2 font-mono text-[11px] font-semibold text-white shadow-[0_12px_30px_-12px_var(--accent-primary)]"
          style={float(5, 5.2, 0.6)}
        >
          <span className="opacity-80">&lt;/&gt;</span> Custom Websites
        </div>

        <div className="float-chip absolute -right-4 sm:-right-12 top-[48%] hidden sm:block" style={float(6, 6.5, 1.1)}>
          <ScoreRing />
        </div>

        <div
          className="float-chip absolute -left-4 sm:-left-10 bottom-[22%] hidden sm:flex items-center gap-2 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)]"
          style={float(5, 5.8, 0.3)}
        >
          <span className="w-8 h-8 rounded-xl bg-[var(--accent-secondary-soft)] border border-[var(--border-teal)] flex items-center justify-center font-mono text-[11px] font-bold text-[var(--accent-secondary)]">
            {siteConfig.stats[1]?.value}
          </span>
          <span className="text-[12px] leading-tight text-[var(--text-secondary)]">
            Projects
            <br />
            <span className="text-[var(--text-primary)] font-semibold">delivered</span>
          </span>
        </div>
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
            <div
              style={heroIn(10, 1.0, 0)}
              className="hero-in flex flex-wrap items-center gap-x-4 gap-y-2 mb-8"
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
            </div>

            <p
              style={heroIn(10, 1.0, 0.08)}
              className="hero-in font-mono text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[var(--text-muted)] mb-4"
            >
              Ashish Kumar — Web Developer
            </p>

            <h1
              style={heroIn(14, 1.2, 0.16)}
              className="hero-in font-display font-bold text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]"
            >
              <span className="sr-only">
                Ashish Kumar — WordPress, Elementor, WooCommerce and Next.js developer.
              </span>
              <span aria-hidden="true">
                Premium <RotatingWord words={hero.rotatingWords} />
                <br />
                websites, built to <span className="italic font-bold text-[var(--text-secondary)]">perform.</span>
              </span>
            </h1>

            <p
              style={heroIn(12, 1.1, 0.3)}
              className="hero-in mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              I design and develop custom WordPress & Elementor websites, WooCommerce stores and modern
              Next.js builds for businesses in the USA, UK and worldwide — fast, pixel-perfect and easy to manage.
            </p>

            <div
              style={heroIn(12, 1.1, 0.42)}
              className="hero-in mt-10 flex flex-wrap items-center gap-3"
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
            </div>
          </div>

          {/* Right */}
          <div
            className="hero-in lg:col-span-5"
            style={heroIn(18, 1.3, 0.24, true)}
          >
            <PortraitCard />
          </div>
        </div>

        {/* Stats strip */}
        <dl
          style={heroIn(12, 1.1, 0.55)}
          className="hero-in mt-20 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border-subtle)] border-y border-[var(--border-subtle)]"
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
        </dl>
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
