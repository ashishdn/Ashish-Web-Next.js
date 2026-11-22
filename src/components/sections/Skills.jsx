'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Code2, Globe } from 'lucide-react';
import { skillsData } from '@/data/skills';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const icons = { 'wordpress-cms': Globe, 'frontend-modern-web': Code2 };

const levelTone = (level) => {
  const value = level.toLowerCase();
  if (value.includes('master') || value.includes('expert')) {
    return 'text-[var(--accent-secondary)] border-[var(--border-teal)] bg-[var(--accent-secondary-soft)]';
  }
  if (value.includes('advanced')) {
    return 'text-[var(--text-accent)] border-[var(--border-accent)] bg-[var(--accent-primary-soft)]';
  }
  return 'text-[var(--text-secondary)] border-[var(--border-default)] bg-[var(--bg-tertiary)]';
};

export default function Skills() {
  const { categories } = skillsData;
  const [activeId, setActiveId] = useState(categories[0].id);
  const reduceMotion = useReducedMotion();
  const active = categories.find((c) => c.id === activeId) || categories[0];

  return (
    <Section
      id="skills"
      number="02"
      eyebrow="Technical capabilities"
      title="The toolkit."
      intro="WordPress, Elementor Pro, WooCommerce and modern frontend development — with practical API and AI integrations."
    >
      <Reveal>
        {/* Segmented control */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="inline-flex flex-wrap gap-1 p-1 rounded-2xl sm:rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/60"
        >
          {categories.map((category) => {
            const Icon = icons[category.id] || Code2;
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`skills-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls="skills-panel"
                onClick={() => setActiveId(category.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <Icon className="relative w-4 h-4" />
                <span className="relative">{category.title}</span>
                <span className={`relative font-mono text-[10px] ${isActive ? 'text-white/70' : 'text-[var(--text-muted)]'}`}>
                  {category.skills.length}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div id="skills-panel" role="tabpanel" aria-labelledby={`skills-tab-${active.id}`} className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm text-[var(--text-muted)] mb-5">{active.introduction}</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {active.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group bg-[var(--bg-primary)] hover:bg-[var(--bg-card)] transition-colors duration-500 p-5 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="hover-slide-child font-semibold text-[15px] text-[var(--text-primary)] leading-snug">{skill.name}</span>
                    <span
                      className={`shrink-0 font-mono text-[10px] px-2 py-0.5 rounded-full border whitespace-nowrap ${levelTone(skill.level)}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <span className="text-[13px] leading-relaxed text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] transition-colors">
                    {skill.description}
                  </span>
                </li>
              ))}
              {active.skills.length % 2 === 1 && (
                <li className="hidden md:block bg-[var(--bg-primary)]" aria-hidden="true" />
              )}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
