'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CARD_IMAGE, cloudinaryImage, cloudinarySrcSet } from '@/lib/cloudinary-url';

// Distinct, deterministic gradient per project so cards feel individual without screenshots.
const palettes = [
  ['#715bff', '#29dcc7'],
  ['#ff7a8a', '#715bff'],
  ['#29dcc7', '#3b82f6'],
  ['#f2be62', '#ff7a8a'],
  ['#8b5cf6', '#ec4899'],
  ['#22d3ee', '#715bff'],
];

function hostOf(project) {
  if (project.demoDomain) return project.demoDomain;
  if (!project.siteUrl) return '';
  return project.siteUrl.replace(/^https?:\/\//i, '').split('/')[0];
}

// `priority`: card is visible on first paint, so its screenshot loads immediately instead of lazily.
export default function WorkCard({ project, index = 0, className = '', priority = false }) {
  const [from, to] = palettes[index % palettes.length];
  const host = hostOf(project);
  const isLive = Boolean(project.siteUrl);
  const initials = (project.client || project.title)
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  // Hover smoothness (see .work-card* in globals.css):
  // - the outer div owns :hover and never moves, so a cursor near the bottom edge can't flicker it;
  // - the card lifts and its shadow fades in on separate GPU layers (no per-frame repaint);
  // - the screenshot overhangs its rounded frame by a pixel, so its edges never shimmer while moving.
  return (
    <div className={`group relative h-full ${className}`}>
    <span className="work-card-shadow" aria-hidden="true" />
    <article
      className="work-card relative flex flex-col h-full rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 overflow-hidden group-hover:border-[var(--border-accent)]"
    >
      {/* Visual */}
      <div className="work-card-media relative m-2 rounded-[22px] overflow-hidden aspect-[16/10] bg-[var(--bg-tertiary)]">
        {/* One GPU layer holds the backdrop, the screenshot and its shading, and overhangs the rounded
            frame by 2px: the frame's edge always cuts through the same (shaded) pixels, so no bright
            sliver of the screenshot can flicker along the bottom edge. */}
        <div className="work-card-zoom absolute -inset-[2px]">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background: `radial-gradient(120% 90% at 0% 0%, ${from}55 0%, transparent 55%), radial-gradient(100% 90% at 100% 100%, ${to}55 0%, transparent 55%), linear-gradient(135deg, #111b2e, #0b1222)`,
            }}
          />
          {project.image ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cloudinaryImage(project.image, `${CARD_IMAGE},w_800`)}
                srcSet={cloudinarySrcSet(project.image, CARD_IMAGE, [400, 560, 800, 1120])}
                sizes="(min-width: 1400px) 430px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 640px) calc((100vw - 80px) / 2), 86vw"
                alt={project.imageAlt || `${project.title} website`}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : 'auto'}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              {/* Keeps the browser bar and the labels readable on light screenshots */}
              {/* Edges fade into the card colour, so a bright screenshot never leaves a light hairline
                  along the frame that could shimmer while the card moves. */}
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b1222]/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b1222] via-[#0b1222]/55 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 grid-fade opacity-60" />
          )}
        </div>
        {/* Browser bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center gap-2 rounded-full bg-black/45 border border-white/10 px-3 py-1.5">
          <span className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/30" />
          </span>
          <span className="flex-1 truncate text-center font-mono text-[10px] text-white/70">{host}</span>
          {isLive && (
            <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
        </div>
        {/* Monogram, when there is no image */}
        {!project.image && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-display font-bold text-[clamp(3.5rem,8vw,5.5rem)] tracking-[-0.06em] text-white/90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            >
              {initials}
            </span>
          </div>
        )}
        <span className="absolute bottom-3 left-4 right-12 truncate font-mono text-[10px] uppercase tracking-wider text-white/60">
          {project.category}
        </span>
        <span className="absolute bottom-3 right-4 font-mono text-[10px] text-white/60">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 px-5 sm:px-6 pt-4 pb-5">
        <h3 className="font-display font-bold text-xl leading-snug text-[var(--text-primary)] line-clamp-2">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(project.technologies || []).slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
            Read case study
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          {isLive && (
            <a
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.client || project.title} live website`}
              className="relative z-10 inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
            >
              Visit site
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
    </div>
  );
}
