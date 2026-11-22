'use client';

import React from 'react';
import { Clock, Code, Layout, MessageSquare, Shield, Zap } from 'lucide-react';
import { whyMeData } from '@/data/experience';
import { trackSpotlight } from '@/lib/utils';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const iconMap = {
  layout: Layout,
  zap: Zap,
  code: Code,
  shield: Shield,
  'message-square': MessageSquare,
  clock: Clock,
};

export default function WhyMe() {
  const { cards } = whyMeData;

  return (
    <Section
      id="why-me"
      number="06"
      eyebrow="Why work with me"
      title="Quality you can feel in every detail."
      intro="Thoughtful development, clear communication and practical support for your next website project."
      layout="stacked"
    >
      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-[28px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
          {cards.map((card, index) => {
            const Icon = iconMap[card.icon] || Code;
            return (
              <div
                key={card.id}
                onPointerMove={trackSpotlight}
                className="spotlight group bg-[var(--bg-primary)] p-7 sm:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="w-12 h-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-accent)] transition-colors duration-300 group-hover:bg-[var(--accent-primary)] group-hover:text-white group-hover:border-[var(--accent-primary)]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-display font-bold text-4xl text-outline">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="hover-slide-child font-display font-bold text-xl text-[var(--text-primary)] leading-snug">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] flex-1">{card.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-[var(--accent-secondary)]">
                  <span className="w-4 h-px bg-[var(--accent-secondary)]" />
                  {card.guarantee}
                </span>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
