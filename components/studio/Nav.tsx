'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  ['How it works', '#process'],
  ['Services', '#services'],
  ['Calculator', '#calculator'],
  ['Motion library', '#library'],
  ['FAQ', '#faq'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-5 md:px-8 xl:px-12">
        <a href="#top" className="text-lg font-black tracking-tight text-white">
          APEX<span className="text-[#CCFF00]">.</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-xs font-semibold text-white/60 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#audit"
            className="rounded-full bg-[#CCFF00] px-4 py-2 text-xs font-black text-black transition-transform hover:scale-105"
          >
            Free ad audit
          </a>
          <button
            type="button"
            className="md:hidden text-white/70"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 px-5 pb-5 md:hidden">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-sm font-semibold text-white/80">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
