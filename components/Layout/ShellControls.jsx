'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

// The public portfolio can render without initialising an authenticated workspace.
const AuthStatus = dynamic(() => import('../nav/AuthStatus'), { ssr: false });

export default function ShellControls({ portfolio = false, immersive = false }) {
  if (portfolio) {
    return (
      <header className="portfolio-shell-controls fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-4 px-5 py-5 sm:px-12 sm:py-7">
        <Link href="/" className="min-w-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span className="block text-xs font-medium tracking-[0.12em]">CAIDE TAYLOR</span>
          <span className="mt-2 hidden text-xs text-text-muted sm:block">People, systems and software.</span>
        </Link>
        <nav aria-label="Quick access" className="flex shrink-0 flex-wrap items-center justify-end gap-x-5 gap-y-2 rounded-full bg-white/50 px-4 py-2 text-xs backdrop-blur-md">
          {!immersive && <Link href="/" className="hover:text-primary">Portal room</Link>}
          <Link href="/cv" className="hover:text-primary">View CV</Link>
          <Link href="/contact" className="hover:text-primary">Contact</Link>
        </nav>
      </header>
    );
  }
  return (
    <>
      <div className="fixed left-3 top-3 z-50 flex max-w-[calc(100vw-8.5rem)] flex-wrap items-center gap-2 sm:left-5 sm:top-5 sm:max-w-[calc(100vw-12rem)]">
        <AuthStatus className="max-w-full text-xs shadow-[0_0_18px_rgba(148,163,184,0.10)] sm:text-sm" />
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="rounded-full border border-white/10 bg-white/20 px-3 py-1.5 text-xs font-medium text-text/45 backdrop-blur-md shadow-[0_0_18px_rgba(148,163,184,0.08)] disabled:cursor-not-allowed sm:text-sm"
        >
          Settings
        </button>
      </div>

      <nav aria-label="World navigation" className="fixed right-3 top-3 z-50 flex flex-col items-end gap-2 sm:right-5 sm:top-5">
        <Link href="/" className="rounded-full border border-white/10 bg-white/60 px-3 py-1.5 text-xs text-text/80 backdrop-blur-md hover:bg-white/80 sm:text-sm">Portal Room</Link>
        <Link href="/character-portal" className="rounded-full bg-white/40 px-3 py-1.5 text-xs text-text/70 backdrop-blur-md hover:bg-white/70">Selfware hub</Link>
      </nav>
    </>
  );
}
