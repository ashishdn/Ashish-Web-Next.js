'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code,
  Figma,
  Layers,
  Layout,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Zap,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import Section from '../ui/Section';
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

export default function Services() {
  const { services } = servicesData;
  const [openId, setOpenId] = useState(services[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="services"
      number="03"
      eyebrow="Services & solutions"
      title="What I can build for you."
      intro="WordPress and Elementor development, reference-design recreation, redesigns and custom web solutions for businesses in the USA, UK and worldwide."
      aside={
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-1 hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
        >
          Not sure what you need? Let&apos;s talk
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      }
    >
      <Reveal>
        <ul className="border-t border-[var(--border-subtle)]">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Code;
            const isOpen = openId === service.id;
            const panelId = `service-panel-${service.id}`;
            return (
              <li
                key={service.id}
                className={`relative border-b border-[var(--border-subtle)] transition-colors duration-300 ${
                  isOpen ? 'bg-gradient-to-r from-[var(--accent-primary-soft)] to-transparent' : ''
                }`}
              >
                <span
                  className={`absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    className="group w-full flex items-center gap-4 sm:gap-6 py-6 pl-4 sm:pl-6 pr-2 text-left cursor-pointer"
                  >
                    <span
                      className={`font-mono text-xs w-6 shrink-0 transition-colors ${
                        isOpen ? 'text-[var(--accent-secondary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]'
                      }`}
                    >
                      {service.id}
                    </span>
                    <span
                      className={`font-display font-semibold text-lg sm:text-2xl leading-tight flex-1 hover-slide-child ${
                        isOpen
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="hidden md:inline font-mono text-[10px] px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] whitespace-nowrap">
                      {service.badge}
                    </span>
                    <span
                      className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                          : 'border-[var(--border-default)] text-[var(--text-secondary)] group-hover:border-[var(--border-accent)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-label={service.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-8 pl-4 sm:pl-16 pr-4 sm:pr-6">
                        <div className="md:col-span-3">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="w-11 h-11 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-accent)]">
                              <Icon className="w-5 h-5" />
                            </span>
                            <span className="md:hidden font-mono text-[10px] px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]">
                              {service.badge}
                            </span>
                          </div>
                          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{service.description}</p>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {service.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <a
                            href="#contact"
                            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] px-5 py-2.5 text-[13px] font-semibold hover:bg-white transition-colors"
                          >
                            Discuss this service
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </div>
                        <div className="md:col-span-2">
                          <span className="block font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] mb-3">
                            What you get
                          </span>
                          <ul className="space-y-2.5">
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
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
