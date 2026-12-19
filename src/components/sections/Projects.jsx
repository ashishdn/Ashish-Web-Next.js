import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProjects } from '@/lib/mongodb';
import { toCardProject } from '@/lib/project-card';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import ProjectsCarousel from './ProjectsCarousel';

export default async function Projects() {
  const projects = (await getProjects({ publishedOnly: true, featuredOnly: true })).map(toCardProject);

  return (
    <Section
      id="projects"
      number="04"
      eyebrow="Selected work"
      title="Live projects & case studies."
      intro="WordPress, Elementor and Shopify builds for real businesses — marketplaces, wellness studios, e-commerce stores and more."
      layout="stacked"
      className="overflow-hidden"
      actions={
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-5 py-3 text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-card)] transition-colors"
        >
          View all projects
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      }
    >
      <Reveal delay={0.1}>
        <ProjectsCarousel projects={projects} />
      </Reveal>
    </Section>
  );
}
