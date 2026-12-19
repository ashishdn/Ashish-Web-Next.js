import React from 'react';
import { cn } from '@/lib/utils';
import Reveal from './Reveal';

/** Eyebrow + heading + intro shared by every homepage section. */
export function SectionTitle({ number, eyebrow, title, intro, layout = 'split' }) {
  return (
    <>
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-5">
        <span className="text-[var(--accent-secondary)] font-semibold">{number}</span>
        <span className="h-px w-10 bg-[var(--border-default)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          'font-display font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] [text-wrap:balance] break-words',
          layout === 'split'
            ? 'text-[clamp(1.85rem,6vw,2.6rem)] lg:text-[clamp(1.9rem,2.9vw,2.85rem)]'
            : 'text-[clamp(1.85rem,6vw,3.2rem)]'
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-[15px] md:text-base leading-relaxed text-[var(--text-secondary)] max-w-md">
          {intro}
        </p>
      )}
    </>
  );
}

/**
 * Editorial section shell used across the homepage.
 * - layout="split": sticky numbered heading on the left, content on the right (desktop).
 * - layout="stacked": heading row on top (with optional `actions`), full-width content below.
 */
export default function Section({
  id,
  number,
  eyebrow,
  title,
  intro,
  aside,
  actions,
  layout = 'split',
  className = '',
  children,
}) {
  const heading = <SectionTitle number={number} eyebrow={eyebrow} title={title} intro={intro} layout={layout} />;

  return (
    <section
      id={id}
      className={cn('relative py-20 md:py-28 border-t border-[var(--border-subtle)]', className)}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 relative">
        {layout === 'split' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16">
            <Reveal className="lg:col-span-4">
              <header className="lg:sticky lg:top-32">
                <span
                  className="hidden lg:block font-display font-bold text-[clamp(80px,8vw,116px)] leading-none text-outline select-none mb-4 -ml-1"
                  aria-hidden="true"
                >
                  {number}
                </span>
                {heading}
                {aside && <div className="mt-8">{aside}</div>}
              </header>
            </Reveal>
            <div className="lg:col-span-8 min-w-0">{children}</div>
          </div>
        ) : (
          <>
            <Reveal>
              <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
                <div className="max-w-2xl">{heading}</div>
                {actions && <div className="shrink-0">{actions}</div>}
              </header>
            </Reveal>
            {children}
          </>
        )}
      </div>
    </section>
  );
}
