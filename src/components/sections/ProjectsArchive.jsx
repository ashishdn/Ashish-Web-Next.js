'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, X } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import WorkCard from '../ui/WorkCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

/**
 * Every project has its own specific category, so the filter groups them into a few
 * broad industries instead. Rules are checked in order; the first match wins.
 */
const INDUSTRY_RULES = [
  ['Automotive', /automotive|car\b|vehicle/i],
  ['Health & Care', /health|wellness|care\b|senior|medical|clinic/i],
  ['E-commerce & Retail', /e-?commerce|shop|store|fashion|retail|wholesale|trading|products|marketplace/i],
  ['Real Estate & Construction', /real estate|construction|property|roofing|renovation|engineering|architect/i],
  ['Hospitality & Travel', /restaurant|catering|food|travel|visa|hotel|tourism/i],
  ['Business & Legal', /legal|law|translation|compliance|certification|corporate|funding|financ|acquisition|procurement|sourcing|business|consult/i],
];
const OTHER_INDUSTRY = 'Other';

const PLATFORMS = [
  ['WordPress', /wordpress|elementor|woocommerce|jetengine/i],
  ['Shopify', /shopify/i],
  ['Next.js', /next\.?js|react/i],
  // Shown only when at least one project uses them.
  ['Framer', /framer/i],
  ['Webflow', /webflow/i],
  ['Wix', /\bwix\b/i],
];

function industryOf(project) {
  const text = project.category || '';
  return INDUSTRY_RULES.find(([, rule]) => rule.test(text))?.[0] || OTHER_INDUSTRY;
}

function platformOf(project) {
  const text = (project.technologies || []).join(' ');
  return PLATFORMS.find(([, rule]) => rule.test(text))?.[0] || null;
}

function FilterPill({ active, onClick, label, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
        active
          ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
      }`}
    >
      {label}
      <span
        className={`font-mono text-[10px] rounded-full px-1.5 py-0.5 ${
          active ? 'bg-[var(--bg-primary)]/10 text-[var(--bg-primary)]' : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export default function ProjectsArchive({ projects }) {
  const [industry, setIndustry] = useState('All');
  const [platform, setPlatform] = useState('All');
  const [query, setQuery] = useState('');

  const enriched = useMemo(
    () => projects.map((project) => ({ project, industry: industryOf(project), platform: platformOf(project) })),
    [projects]
  );

  // Industry tabs with projects, largest first; "Other" always last.
  const industries = useMemo(() => {
    const counts = new Map();
    enriched.forEach(({ industry: name }) => counts.set(name, (counts.get(name) || 0) + 1));
    return [...counts]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => (a.name === OTHER_INDUSTRY) - (b.name === OTHER_INDUSTRY) || b.count - a.count);
  }, [enriched]);

  const platforms = useMemo(
    () => PLATFORMS.map(([name]) => name).filter((name) => enriched.some((item) => item.platform === name)),
    [enriched]
  );

  const search = query.trim().toLowerCase();
  const visibleProjects = enriched
    .filter((item) => industry === 'All' || item.industry === industry)
    .filter((item) => platform === 'All' || item.platform === platform)
    .filter(({ project }) => {
      if (!search) return true;
      return [project.title, project.client, project.category, project.description, ...(project.technologies || [])]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(search));
    })
    .map(({ project }) => project);

  const hasFilters = industry !== 'All' || platform !== 'All' || search;
  const resetFilters = () => {
    setIndustry('All');
    setPlatform('All');
    setQuery('');
  };

  return (
    <div className="pt-32 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-secondary)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Portfolio</span>
          </Link>
        </div>

        <SectionHeading
          as="h1"
          eyebrow="PORTFOLIO ARCHIVE"
          heading="All Production Projects"
          subtitle="Case studies for live WordPress, Elementor and Shopify websites — from equipment marketplaces and wellness studios to e-commerce stores and corporate sites."
        />

        {/* Filter toolbar */}
        <div className="mb-10 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 p-2">
          {/* Industry tabs: one row, scrolls sideways on small screens */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="group" aria-label="Filter by industry">
            <FilterPill active={industry === 'All'} onClick={() => setIndustry('All')} label="All work" count={projects.length} />
            {industries.map(({ name, count }) => (
              <FilterPill key={name} active={industry === name} onClick={() => setIndustry(name)} label={name} count={count} />
            ))}
          </div>

          <div className="mt-2 flex flex-col gap-3 border-t border-[var(--border-subtle)] px-2 pt-3 pb-1 sm:flex-row sm:items-center sm:justify-between">
            {/* Platform */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="Filter by platform">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)] mr-1">Built with</span>
              {['All', ...platforms].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setPlatform(name)}
                  aria-pressed={platform === name}
                  className={`shrink-0 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors duration-200 cursor-pointer ${
                    platform === name
                      ? 'border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            {/* Search */}
            <label className="relative flex items-center sm:w-64">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-3.5 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects…"
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 pl-10 pr-4 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-[var(--border-accent)]"
              />
            </label>
          </div>
        </div>

        {/* Result summary */}
        <div className="mb-6 flex items-center justify-between gap-4 px-1">
          <p className="text-sm text-[var(--text-muted)]" aria-live="polite">
            Showing <span className="font-semibold text-[var(--text-primary)]">{visibleProjects.length}</span> of {projects.length} projects
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {visibleProjects.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-20">
            {visibleProjects.map((project, index) => (
              <WorkCard key={project.id} project={project} index={index} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="mb-20 rounded-3xl border border-dashed border-[var(--border-default)] p-10 text-center">
            <p className="text-[var(--text-secondary)]">
              {projects.length ? 'No projects match these filters.' : 'No published projects yet.'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-full border border-[var(--border-default)] px-4 py-2 text-[13px] text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
              >
                Show all projects
              </button>
            )}
          </div>
        )}

        <div className="card-base p-8 sm:p-12 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl text-center max-w-2xl mx-auto shadow-2xs">
          <Badge variant="accent" size="sm" className="mb-3">
            HAVE A SIMILAR PROJECT?
          </Badge>
          <h3 className="text-2xl sm:text-3xl font-bold font-display text-[var(--text-primary)] mb-3">
            Let's discuss your next web build.
          </h3>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
            Get a tailored architecture roadmap, timeline estimate, and pricing within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href="/#contact" variant="primary" size="md">
              Start Project Discussion
            </Button>
            <Button href="https://wa.me/8801316692616" variant="whatsapp" size="md">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
