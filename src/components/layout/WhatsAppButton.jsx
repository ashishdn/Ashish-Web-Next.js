'use client';

import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/site';

const message = "Hi Ashish, I'd like to discuss a website project.";

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.23 8.24Z" />
    </svg>
  );
}

/** Floating WhatsApp chat button, shown on every public page. */
export default function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith('/ashish10')) return null;

  const href = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ashish on WhatsApp"
      className="wa-float group fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-40 flex items-center"
    >
      {/* Label slides out on hover (desktop) */}
      <span className="pointer-events-none mr-3 hidden sm:flex flex-col items-end rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-4 py-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)] opacity-0 translate-x-3 transition-[opacity,transform] duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
        <span className="text-[13px] font-semibold text-[var(--text-primary)] whitespace-nowrap">Chat on WhatsApp</span>
        <span className="font-mono text-[10px] text-[#25d366] whitespace-nowrap">Usually replies in minutes</span>
      </span>

      <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center">
        {/* Soft pulse rings */}
        <span className="wa-ring absolute inset-0 rounded-full bg-[#25d366]" aria-hidden="true" />
        <span className="wa-ring wa-ring-delay absolute inset-0 rounded-full bg-[#25d366]" aria-hidden="true" />

        <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.75)] transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95">
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-500 ease-out group-hover:rotate-[-12deg]" />
        </span>

        {/* Online dot */}
        <span className="absolute top-0 right-0 sm:top-0.5 sm:right-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full border-2 border-[var(--bg-primary)] bg-[#7dffb0]" aria-hidden="true" />
      </span>
    </a>
  );
}
