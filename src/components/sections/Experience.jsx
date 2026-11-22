import React from 'react';
import { Check, MapPin } from 'lucide-react';
import { experienceData } from '@/data/experience';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

export default function Experience() {
  const { experience } = experienceData;

  return (
    <Section
      id="experience"
      number="05"
      eyebrow="Career"
      title="Where I've been building."
      intro="Web development across custom WordPress builds, Elementor Pro, WooCommerce and modern frontend projects."
    >
      <Reveal>
        <ol className="relative border-l border-[var(--border-subtle)] ml-2">
          <li className="relative pl-8 sm:pl-12">
            <span className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-[var(--accent-secondary)] ring-4 ring-[var(--accent-secondary-soft)]" />

            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                {experience.period}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">{experience.type}</span>
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
              {experience.role}
            </h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">{experience.company}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[var(--text-accent)]" />
                {experience.location}
              </span>
            </p>

            <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {experience.description}
            </p>

            <span className="mt-8 block font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
              {experience.outcomesLabel}
            </span>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-px rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {experience.outcomes.map((outcome) => (
                <li key={outcome} className="group bg-[var(--bg-primary)] hover:bg-[var(--bg-card)] transition-colors duration-500 p-5 flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--accent-primary-soft)] border border-[var(--border-accent)] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[var(--text-accent)]" />
                  </span>
                  <span className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{outcome}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </li>
        </ol>
      </Reveal>
    </Section>
  );
}
