'use client';

import { usePathname } from 'next/navigation';

/** Shows the URL the visitor tried to open, inside the 404 terminal card. */
export default function MissingPath() {
  const pathname = usePathname();
  return <span className="break-all text-[#c4b8ff]">{pathname || '/'}</span>;
}
