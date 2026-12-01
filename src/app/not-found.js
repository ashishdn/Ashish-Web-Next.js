import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FolderOpen, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';
import MissingPath from '@/components/ui/MissingPath';

export const metadata = {
  title: 'Page Not Found | ASHISHWEB',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden min-h-[100svh] flex items-center pt-32 pb-20 px-4 sm:px-6">
      {/* Background */}
      <div className="absolute inset-0 grid-fade pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-40 pointer-events-none bg-[radial-gradient(closest-side,rgba(113,91,255,0.8)_0%,rgba(113,91,255,0.2)_50%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-3xl text-center">
        {/* Big 404 */}
        <p
          className="hero-in select-none font-display font-bold leading-none tracking-[-0.06em] text-[clamp(7rem,26vw,15rem)] text-gradient"
          style={{ '--hero-y': '20px', '--hero-dur': '0.8s' }}
          aria-hidden="true"
        >
          404
        </p>

        <h1
          className="hero-in mt-2 font-display font-bold text-[clamp(1.75rem,5vw,2.75rem)] leading-tight tracking-tight text-[var(--text-primary)]"
          style={{ '--hero-y': '16px', '--hero-delay': '0.1s' }}
        >
          This page doesn&apos;t exist.
        </h1>
        <p
          className="hero-in mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]"
          style={{ '--hero-y': '16px', '--hero-delay': '0.18s' }}
        >
          The link may be broken or the page may have moved. Let&apos;s get you back to something useful.
        </p>

        {/* Terminal card */}
        <div
          className="hero-in mx-auto mt-10 max-w-md overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] text-left shadow-[0_24px_60px_-28px_rgba(5,8,20,0.9)]"
          style={{ '--hero-y': '20px', '--hero-delay': '0.26s' }}
        >
          <div className="flex items-center gap-1.5 border-b border-[var(--border-subtle)] px-4 py-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-auto font-mono text-[10px] text-[var(--text-muted)]">terminal</span>
          </div>
          <div className="px-4 py-4 font-mono text-[12px] leading-[1.9]">
            <p className="text-[var(--text-muted)]">
              <span className="text-[var(--accent-secondary)]">$</span> GET <MissingPath />
            </p>
            <p className="text-[#ff8fb1]">✗ 404 — Not Found</p>
            <p className="text-[var(--text-muted)]">
              <span className="text-[var(--accent-secondary)]">$</span> cd ~/home
              <span className="caret ml-1 inline-block h-[13px] w-[6px] align-middle bg-[var(--accent-secondary)]" />
            </p>
          </div>
        </div>

        {/* Actions */}
        <div
          className="hero-in mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
          style={{ '--hero-y': '16px', '--hero-delay': '0.34s' }}
        >
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            Back to home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-card)]/50 px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
          >
            <FolderOpen className="w-4 h-4" />
            View projects
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-teal)] bg-[var(--accent-secondary-soft)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-secondary)] transition-colors hover:border-[var(--accent-secondary)]"
          >
            <MessageCircle className="w-4 h-4" />
            Ask me on WhatsApp
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
