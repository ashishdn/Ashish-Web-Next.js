'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { trackSpotlight } from '@/lib/utils';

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

export default function WorkCard({ project, index = 0, className = '' }) {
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

  return (
    <article
      onPointerMove={trackSpotlight}
      className={`spotlight hover-lift group relative flex flex-col h-full rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 overflow-hidden hover:border-[var(--border-accent)] hover:shadow-[0_30px_60px_-30px_rgba(113,91,255,0.35)] ${className}`}
    >
      {/* Visual */}
      <div className="relative m-2 rounded-[22px] overflow-hidden aspect-[16/10] bg-[var(--bg-tertiary)]">
        <div
          className="absolute inset-0 opacity-90 transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] will-change-transform [backface-visibility:hidden]"
          style={{
            background: `radial-gradient(120% 90% at 0% 0%, ${from}55 0%, transparent 55%), radial-gradient(100% 90% at 100% 100%, ${to}55 0%, transparent 55%), linear-gradient(135deg, #111b2e, #0b1222)`,
          }}
        />
        <div className="absolute inset-0 grid-fade opacity-60" />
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
        {/* Monogram */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display font-bold text-[clamp(3.5rem,8vw,5.5rem)] tracking-[-0.06em] text-white/90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
          >
            {initials}
          </span>
        </div>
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
  );
}
