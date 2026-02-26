// app/components/LandingNav.tsx

import { Zap } from 'lucide-react';

export default function LandingNav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.04] bg-[#0a0a0a]/80 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600">
            <Zap size={16} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white">
            Creator Radar
          </span>
        </a>

        {/* Center links — hidden on mobile */}
        <div className="hidden items-center gap-6 md:flex">
          <a href="#how-it-works" className="text-xs font-medium text-zinc-400 transition-colors hover:text-white">
            How It Works
          </a>
          <a href="#demo" className="text-xs font-medium text-zinc-400 transition-colors hover:text-white">
            Demo
          </a>
          <a href="#testimonials" className="text-xs font-medium text-zinc-400 transition-colors hover:text-white">
            Creators
          </a>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden items-center rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-150 hover:border-white/[0.15] hover:text-white sm:flex"
          >
            Log In
          </a>
          <a
            href="/signup"
            className="flex items-center rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-pink-500/20 transition-all duration-200 hover:brightness-110"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
