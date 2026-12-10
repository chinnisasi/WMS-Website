'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { NAV, SITE } from '@/lib/site';

/** The global bar: 48 px, translucent, blurred — and a full-screen sheet on phones. */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <nav
        aria-label="Main"
        className="border-b border-black/5 bg-white/75 backdrop-blur-xl backdrop-saturate-150"
      >
        <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
            <Logo />
            {SITE.name}
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => {
              const active = pathname?.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[12.5px] transition-colors ${active ? 'text-ink' : 'text-ink/70 hover:text-ink'} ${item.label === 'AI' ? 'font-semibold' : ''}`}
                  >
                    {item.label === 'AI' ? <span className="ai-text">AI</span> : item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact/"
              className="hidden rounded-full bg-link px-3.5 py-1 text-[12.5px] font-medium text-white transition hover:bg-[#0077ed] md:inline-block"
            >
              Book a demo
            </Link>
            <button
              type="button"
              className="-mr-2 p-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-12 bottom-0 bg-white/95 px-8 pt-6 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="rise" style={{ animationDelay: `${i * 40}ms` }}>
                <Link href={item.href} className="block py-2 text-[28px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
                  {item.label === 'AI' ? <span className="ai-text">AI</span> : item.label}
                </Link>
              </li>
            ))}
            <li className="rise pt-4" style={{ animationDelay: `${NAV.length * 40}ms` }}>
              <Link href="/contact/" className="block py-2 text-[28px] font-semibold tracking-tight text-link" onClick={() => setOpen(false)}>
                Book a demo
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export function Logo({ className = 'h-5 w-5' }: { className?: string }) {
  // A stack of three shelves — the warehouse — with a spark on top: the AI.
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2997ff" />
          <stop offset="0.5" stopColor="#7d5cff" />
          <stop offset="1" stopColor="#e0569b" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#1d1d1f" />
      <path d="M6.5 16.5h11M6.5 13h11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 5.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" fill="url(#logo-g)" />
    </svg>
  );
}
