// app/components/Footer.tsx

import { Zap } from 'lucide-react';

const FOOTER_LINKS = [
  {
    heading: 'Product',
    links: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Research', href: '/research' },
      { label: 'Content Plans', href: '/content-plan' },
      { label: 'Settings', href: '/settings' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 w-full">
      {/* Gradient border top divider */}
      <div aria-hidden="true" className="w-full px-6">
        <div className="mx-auto max-w-7xl">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
        </div>
      </div>

      <div className="dot-grid mx-auto w-full max-w-7xl px-6 pb-10 pt-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600">
                <Zap size={16} strokeWidth={2.5} className="text-white" />
              </div>
              <span className="text-sm font-bold tracking-tight text-white">
                Creator Radar
              </span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
              AI-powered TikTok research and content planning for serious creators.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors duration-150 hover:text-zinc-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.04] pt-6 sm:flex-row">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} Creator Radar. All rights reserved.
          </p>
          <p className="text-xs text-zinc-700">
            Built for creators who refuse to blend in.
          </p>
        </div>
      </div>
    </footer>
  );
}
