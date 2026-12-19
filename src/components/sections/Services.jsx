'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code,
  Figma,
  Layers,
  Layout,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Zap,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { SectionTitle } from '../ui/Section';
import Reveal from '../ui/Reveal';

const iconMap = {
  code: Code,
  layout: Layout,
  'shopping-cart': ShoppingCart,
  figma: Figma,
  layers: Layers,
  sparkles: Sparkles,
  zap: Zap,
  'shield-check': ShieldCheck,
};

// Keep in sync with the `pin` custom variant in globals.css.
const PIN_QUERY = '(min-width: 1024px) and (min-height: 680px)';
// Page scroll (as a share of the screen height) that moves the stack on by one card.
const STEP_VH = 0.7;
// Share of each step spent sliding; the rest is a short pause so every card can be read.
const SLIDE_SHARE = 0.75;

// Same look as the site's main call-to-action ("Start a project" in the hero).
const CTA_CLASSES =
  'inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] pl-6 pr-5 py-3.5 text-sm font-semibold text-white cursor-pointer shadow-[0_16px_40px_-12px_var(--accent-primary)] transition-[background-color,box-shadow,transform] duration-300 ease-out hover:bg-[var(--accent-primary-hover)] hover:shadow-[0_20px_50px_-12px_var(--accent-primary)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]';

const pad = (n) => String(n).padStart(2, '0');
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Services.
 * - Desktop (`pin`): the section pins to the screen, the heading stays on the left, and as the page
 *   scrolls each card slides up from below and settles on top of the previous one (which eases back
 *   into a stack). After the last card the page continues to the next section. Driven by the
 *   normal (Lenis) page scroll, so it has the same smoothness as the rest of the site.
 * - Mobile & tablet: the cards stack vertically and slide in from the side as they appear.
 */
export default function Services() {
  const { services } = servicesData;
  const total = services.length;
  const count = total + 1; // services + closing "Have a project in mind?" card

  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const stepRef = useRef(0);

  const pinned = useMotionValue(0);
  const [pinDistance, setPinDistance] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] });

  // 0 → count-1: which card is on top. Each step slides first, then holds briefly.
  const stack = useTransform([scrollYProgress, pinned], ([progress, on]) => {
    if (!on) return 0;
    const raw = progress * (count - 1);
    const whole = Math.floor(raw);
    return Math.min(count - 1, whole + Math.min((raw - whole) / SLIDE_SHARE, 1));
  });

  const updateActive = useCallback(() => {
    setActive(Math.min(Math.round(stack.get()), total - 1));
  }, [stack, total]);
  useMotionValueEvent(stack, 'change', updateActive);

  // Pin length = one screen + one step per card; re-measured on resize and breakpoint change.
  useEffect(() => {
    const media = window.matchMedia(PIN_QUERY);
    const measure = () => {
      const on = media.matches;
      stepRef.current = Math.round(window.innerHeight * STEP_VH);
      pinned.set(on ? 1 : 0);
      setPinDistance(on ? stepRef.current * (count - 1) : 0);
      trackRef.current?.classList.toggle('is-ready', on);
      updateActive();
    };
    measure();
    window.addEventListener('resize', measure);
    media.addEventListener('change', measure);
    return () => {
      window.removeEventListener('resize', measure);
      media.removeEventListener('change', measure);
    };
  }, [count, pinned, updateActive]);

  // Mobile/tablet: slide each card in from the side as it scrolls into view. Cards already on
  // screen are shown straight away, and without JavaScript every card is simply visible.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const cards = Array.from(track.querySelectorAll('.svc-card'));
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) card.classList.add('is-in');
    });
    track.classList.add('svc-animate');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    cards.forEach((card) => {
      if (!card.classList.contains('is-in')) observer.observe(card);
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard users tabbing into a card that isn't on top yet: scroll the page to that card.
  const onFocusCapture = (event) => {
    if (!pinned.get()) return;
    const card = event.target.closest?.('[data-index]');
    if (!card) return;
    const index = Number(card.dataset.index);
    if (Math.round(stack.get()) === index) return;
    const start = pinRef.current.getBoundingClientRect().top + window.scrollY;
    const top = start + index * stepRef.current;
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative border-t border-[var(--border-subtle)]">
      <div
        ref={pinRef}
        className="relative pin:h-[calc(100vh_+_var(--pin-distance,0px))]"
        style={{ '--pin-distance': `${pinDistance}px` }}
      >
        <div className="py-20 md:py-28 pin:py-0 pin:sticky pin:top-0 pin:h-screen pin:flex pin:flex-col pin:justify-center pin:pt-20 pin:pb-6 pin:overflow-clip">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 pin:items-center">
            <Reveal className="lg:col-span-5 xl:col-span-4">
              <header className="lg:sticky lg:top-32 pin:static">
                <span
                  className="hidden lg:block font-display font-bold text-[clamp(80px,8vw,116px)] leading-none text-outline select-none mb-4 -ml-1"
                  aria-hidden="true"
                >
                  03
                </span>
                <SectionTitle
                  number="03"
                  eyebrow="Services & solutions"
                  title="What I can build for you."
                  intro="WordPress and Elementor development, reference-design recreation, redesigns and custom web solutions for businesses in the USA, UK and worldwide."
                />
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-1 hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
                  >
                    Not sure what you need? Let&apos;s talk
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Pinned-mode progress: which service is on top */}
                <div className="hidden pin:block mt-12 max-w-xs" aria-hidden="true">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      <span className="text-[var(--text-primary)]">{pad(active + 1)}</span> / {pad(total)}
                    </span>
                    <div className="relative flex-1 h-[2px] rounded-full bg-[var(--border-subtle)] overflow-hidden">
                      <motion.span
                        className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                        style={{ scaleX: scrollYProgress }}
                      />
                    </div>
                  </div>
                  <div className="relative mt-3 h-5 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={active}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 truncate text-[13px] text-[var(--text-secondary)]"
                      >
                        {services[active].title}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </header>
            </Reveal>

            <div className="lg:col-span-7 xl:col-span-8 min-w-0" onFocusCapture={onFocusCapture}>
              <Reveal delay={0.1}>
                <ul
                  ref={trackRef}
                  aria-label="Services"
                  className="svc-stack relative flex flex-col gap-5 pin:grid pin:gap-0 pin:mt-6"
                >
                  {services.map((service, index) => (
                    <StackItem key={service.id} index={index} stack={stack} pinned={pinned}>
                      <ServiceCard service={service} />
                    </StackItem>
                  ))}
                  <StackItem index={total} stack={stack} pinned={pinned}>
                    <EndCard />
                  </StackItem>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One card in the desktop stack. `t` = how far the stack has moved past this card:
 *   t < 0   the card waits below the screen and slides up as t approaches 0;
 *   t = 0   it sits on top;
 *   t > 0   later cards cover it: it eases back (up, smaller, darker), like a deck.
 * On mobile `stack` stays 0 for every card, so these are all identity transforms.
 */
function StackItem({ index, stack, pinned, children }) {
  const below = () => (typeof window === 'undefined' ? 900 : window.innerHeight * 0.85);
  const y = useTransform([stack, pinned], ([s, on]) => {
    if (!on) return 0;
    const t = s - index;
    if (t <= -1) return below();
    if (t < 0) return -t * below();
    return -Math.min(t, 3) * 18;
  });
  const scale = useTransform(stack, (s) => 1 - clamp(s - index, 0, 3) * 0.045);
  const shade = useTransform(stack, (s) => clamp(s - index, 0, 1) * 0.5);
  const visibility = useTransform(stack, (s) => (s - index > 3.2 ? 'hidden' : 'visible'));

  // Before JavaScript runs nothing is offset, so on mobile the list renders normally.
  const pinnedStyle = { y, scale, visibility };

  return (
    // In the desktop stack every <li> covers the same grid cell, so the empty boxes of the cards still
    // waiting below would sit on top of the visible card and swallow its clicks and hovers. The <li>
    // ignores the pointer; only the (moving) card itself receives it.
    <li data-index={index} data-card className="svc-card flex pin:[grid-area:1/1] pin:pointer-events-none" style={{ zIndex: index + 1, '--svc-delay': `${(index % 2) * 0.06}s` }}>
      <motion.div className="relative flex w-full origin-top pointer-events-auto pin:will-change-transform" style={pinnedStyle}>
        {children}
        <motion.span
          className="pointer-events-none absolute inset-0 rounded-3xl bg-[var(--bg-primary)]"
          style={{ opacity: shade }}
          aria-hidden="true"
        />
      </motion.div>
    </li>
  );
}

function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || Code;

  return (
    <article className="@container group relative flex flex-col w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-secondary)] p-6 sm:p-7 xl:p-8 shadow-[0_-24px_48px_-28px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-[var(--border-accent)]">
      {/* Hover glow + accent line */}
      <span
        className="pointer-events-none absolute -top-24 -right-16 w-64 h-64 rounded-full bg-[var(--accent-primary-glow)] blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-[var(--accent-primary-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-accent)] transition-colors duration-500 group-hover:border-[var(--border-accent)] group-hover:text-[var(--text-primary)]">
            <Icon className="w-5 h-5" />
          </span>
          <span className="font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] whitespace-nowrap">
            {service.badge}
          </span>
        </div>
        <span className="font-display font-bold text-5xl leading-none text-outline select-none" aria-hidden="true">
          {service.id}
        </span>
      </div>

      <h3 className="relative mt-6 font-display font-semibold text-xl @[30rem]:text-[25px] leading-tight text-[var(--text-primary)] [text-wrap:balance]">
        {service.title}
      </h3>
      <p className="relative mt-3 text-[14px] @[30rem]:text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
        {service.description}
      </p>

      <div className="relative mt-6 pt-5 border-t border-[var(--border-subtle)]">
        <span className="block font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-3">
          What you get
        </span>
        <ul className="grid gap-y-2.5 gap-x-5 @[30rem]:grid-cols-2">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-[var(--text-secondary)]">
              <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--accent-secondary-soft)] border border-[var(--border-teal)] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-[var(--accent-secondary)]" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-6 flex flex-col items-start gap-5 @[30rem]:flex-row @[30rem]:items-end @[30rem]:justify-between @[30rem]:gap-4">
        <div className="flex flex-wrap gap-1.5 min-w-0 @[30rem]:flex-1">
          {service.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href="#contact"
          className={`group/cta shrink-0 ${CTA_CLASSES}`}
        >
          Discuss this service
          <span className="sr-only">: {service.title}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}

function EndCard() {
  return (
    <div className="@container relative flex flex-col justify-between pin:justify-center w-full overflow-hidden rounded-3xl border border-[var(--border-default)] p-6 sm:p-7 xl:p-10 bg-[var(--bg-secondary)] bg-[radial-gradient(120%_80%_at_100%_0%,var(--accent-primary-soft),transparent_60%)] shadow-[0_-24px_48px_-28px_rgba(0,0,0,0.9)]">
      <span
        className="hidden pin:block pointer-events-none absolute -right-6 -bottom-10 font-display font-bold text-[220px] leading-none text-outline select-none opacity-60"
        aria-hidden="true"
      >
        →
      </span>
      <div className="relative">
        <span className="block font-mono text-[10px] tracking-wider uppercase text-[var(--accent-secondary)]">
          Next step
        </span>
        <p className="mt-4 font-display font-semibold text-2xl pin:text-[34px] leading-tight text-[var(--text-primary)] [text-wrap:balance]">
          Have a project in mind?
        </p>
        <p className="mt-3 max-w-md text-[14px] pin:text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Tell me what you&apos;re building and I&apos;ll suggest the right approach, timeline and budget.
        </p>
      </div>
      <a
        href="#contact"
        className={`group relative mt-8 w-fit ${CTA_CLASSES}`}
      >
        Start a project
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}
