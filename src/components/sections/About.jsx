import React from 'react';
import { Layout, MapPin, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { aboutData } from '@/data/experience';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const iconMap = {
  layout: Layout,
  zap: Zap,
  'shield-check': ShieldCheck,
  'message-circle': MessageCircle,
};

export default function About() {
  const { philosophy, profile, features } = aboutData;

  return (
    <Section
      id="about"
      number="01"
      eyebrow="About"
      title="Behind the code."
      intro="I build practical web experiences that pair considered visual design with dependable development."
      aside={
        <div className="flex flex-wrap gap-2">
          {philosophy.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      }
    >
      <Reveal>
        <p className="font-display font-bold text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.25] tracking-tight text-[var(--text-primary)] [text-wrap:pretty]">
          {philosophy.heading}{' '}
          <span className="text-[var(--text-muted)]">
            Thoughtful design, reliable functionality and strong performance — in every build.
          </span>
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          <p>{philosophy.paragraph1}</p>
          <p>{philosophy.paragraph2}</p>
        </div>
      </Reveal>

      {/* Profile strip */}
      <Reveal delay={0.15}>
        <div className="mt-14 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 sm:p-7 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] flex items-center justify-center font-display font-bold text-lg text-white">
                  {profile.avatarText}
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-[3px] border-[var(--bg-card)]" />
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[var(--text-primary)]">{profile.name}</p>
                <p className="text-sm text-[var(--text-secondary)]">{profile.role}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <MapPin className="w-3.5 h-3.5" />
                  {profile.location} · {profile.coverage.value}
                </p>
              </div>
            </div>
            <span className="self-start sm:self-center font-mono text-[11px] px-3 py-1.5 rounded-full bg-[var(--accent-secondary-soft)] border border-[var(--border-teal)] text-[var(--accent-secondary)]">
              Open to new work
            </span>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-subtle)]">
            {profile.details.map((item) => (
              <div key={item.label} className="bg-[var(--bg-card)] p-5">
                <dt className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-1.5">
                  {item.label}
                </dt>
                <dd className="text-[13px] font-medium leading-snug text-[var(--text-primary)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      {/* Principles */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
        {features.map((feature, index) => {
          const Icon = iconMap[feature.icon] || Layout;
          return (
            <Reveal key={feature.id} delay={0.05 * index}>
              <div className="group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-primary-soft)] flex items-center justify-center text-[var(--text-accent)] transition-colors group-hover:bg-[var(--accent-primary)] group-hover:text-white">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <h3 className="hover-slide-child font-display font-bold text-lg text-[var(--text-primary)] leading-snug group-hover:text-[var(--text-accent)]">{feature.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{feature.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
