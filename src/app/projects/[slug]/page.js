import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { getProjectBySlug, getProjects } from '@/lib/mongodb';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { pageMetadata } from '@/lib/seo';
import { DETAIL_IMAGE, OG_IMAGE, cloudinaryImage, cloudinarySrcSet } from '@/lib/cloudinary-url';

export const revalidate = 3600;

// Pre-render every published project at build time so opening one is instant.
export async function generateStaticParams() {
  const projects = await getProjects({ publishedOnly: true });
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);

  if (!project) {
    return { title: 'Project Not Found — ASHISHWEB' };
  }

  return pageMetadata({
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.description,
    path: `/projects/${project.slug}`,
    image: project.image
      ? { url: cloudinaryImage(project.image, OG_IMAGE), alt: project.imageAlt || project.title }
      : undefined,
  });
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const projects = await getProjects({ publishedOnly: true });
  const project = projects.find((item) => item.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  // Find next project
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;
  const caseStudy = project.caseStudy || {};
  const metaItems = [
    { label: 'CLIENT', value: project.client },
    { label: 'TIMELINE', value: project.duration },
    { label: 'YEAR', value: project.year },
    { label: 'ROLE', value: project.role },
  ].filter((item) => item.value);
  const caseStudySections = [
    { title: 'Project Overview', body: caseStudy.summary },
    { title: 'The Challenge', body: caseStudy.challenge },
    { title: 'The Solution', body: caseStudy.solution },
  ].filter((section) => section.body);

  return (
    <article className="pt-28 pb-12 md:pt-36 md:pb-20 bg-gradient-to-b from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-secondary)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/#home" className="hover:text-[var(--text-accent)] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link href="/projects" className="hover:text-[var(--text-accent)] transition-colors">
            Projects
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[var(--text-primary)] font-medium truncate max-w-xs">
            {project.title}
          </span>
        </nav>

        {/* Header Hero Area */}
        <div className="card-base p-7 sm:p-12 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs mb-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <Badge variant="accent" size="md">
                {project.category}
              </Badge>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
                <Globe className="w-3.5 h-3.5 text-[var(--text-accent)]" />
                <span>{project.demoDomain || project.siteUrl?.replace(/^https?:\/\//i, '').split('/')[0]}</span>
              </div>
            </div>

            <h1 className="text-[clamp(1.6rem,6.2vw,3rem)] font-bold font-display text-[var(--text-primary)] tracking-tight leading-[1.12] mb-5 [text-wrap:balance] [overflow-wrap:normal]">
              {project.title}
            </h1>

            <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            {/* Project Metadata Strip */}
            {metaItems.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--border-subtle)]">
                {metaItems.map((item) => (
                  <div key={item.label}>
                    <span className="block font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                      {item.label}
                    </span>
                    <span className="font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Project screenshot */}
        {project.image && (
          <figure className="card-base p-2 sm:p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs mb-10 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cloudinaryImage(project.image, `${DETAIL_IMAGE},w_1400`)}
              srcSet={cloudinarySrcSet(project.image, DETAIL_IMAGE, [640, 1000, 1400, 2000])}
              sizes="(min-width: 1400px) 1340px, 100vw"
              alt={project.imageAlt || `${project.title} website`}
              width={1440}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="block w-full h-auto rounded-[20px]"
            />
          </figure>
        )}

        {/* Verified Impact Metrics */}
        {project.metrics?.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="card-base p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs text-center"
              >
                <span className="block font-display font-bold text-2xl sm:text-3xl text-[var(--text-accent)] mb-1">
                  {metric.value}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Case Study Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Case Study Body (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {caseStudySections.map((section) => (
              <div
                key={section.title}
                className="card-base p-7 sm:p-9 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs"
              >
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] mb-4">
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}

            {/* Key Features & Deliverables */}
            {caseStudy.features?.length > 0 && (
            <div className="card-base p-7 sm:p-9 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] mb-4">
                Key Features Delivered
              </h2>
              <ul className="space-y-3">
                {caseStudy.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[var(--text-accent)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            )}
          </div>

          {/* Sidebar Tech & Actions (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Tech Stack */}
            <div className="card-base p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase mb-4">
                TECHNOLOGY STACK
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Live website link */}
            <div className="card-base p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase mb-4">
                LIVE WEBSITE
              </h3>
              {project.siteUrl ? (
                <>
                  <div className="rounded-xl p-4 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] mb-4 text-center">
                    <span className="block font-mono text-xs text-[var(--text-accent)] font-semibold break-all">
                      {project.demoDomain || project.siteUrl.replace(/^https?:\/\//i, '').split('/')[0]}
                    </span>
                  </div>
                  <Button href={project.siteUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="md" className="w-full text-xs">
                    Visit Website
                  </Button>
                </>
              ) : (
                <p className="text-sm text-[var(--text-muted)]">Live website link is not available yet.</p>
              )}
            </div>

            {/* Next Project card */}
            {nextProject && (
            <div className="card-base p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-3xl shadow-2xs">
              <span className="block font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-2">
                NEXT CASE STUDY
              </span>
              <h4 className="font-display font-bold text-base text-[var(--text-primary)] mb-3 line-clamp-2">
                {nextProject.title}
              </h4>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-accent)]"
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
            )}
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center pt-8 border-t border-[var(--border-subtle)]">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Projects in Archive</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
