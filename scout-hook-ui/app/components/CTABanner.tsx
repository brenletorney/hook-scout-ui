// app/components/CTABanner.tsx

import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="relative z-10 w-full px-6 py-24 md:py-32">
      {/* Ambient glow behind the banner */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 glow-primary-strong">
        {/* Dot grid overlay */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid opacity-20" />

        {/* Decorative corner glows */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-[80px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-purple-900/40 blur-[80px]" />

        {/* Content */}
        <div className="relative flex flex-col items-center gap-8 px-8 py-16 text-center sm:px-16 md:py-20">
          {/* Headline */}
          <div className="flex flex-col gap-4">
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Stop Guessing.
              <br />
              Start Creating.
            </h2>
            <p className="mx-auto max-w-md text-base leading-relaxed text-white/70">
              Let AI decode what makes content go viral — then hand you the scripts, hooks, and strategy to do it yourself.
            </p>
          </div>

          {/* CTA row */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="/signup"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-zinc-900 shadow-xl shadow-black/20 transition-all duration-200 hover:bg-zinc-100 hover:shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-pink-500"
            >
              <Sparkles size={16} strokeWidth={2.2} />
              Start Free — No Card Needed
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-pink-500"
            >
              See How It Works
              <ArrowRight size={15} strokeWidth={2} />
            </a>
          </div>

          {/* Trust line */}
          <p className="text-xs font-medium text-white/40">
            Trusted by 2,000+ TikTok creators &middot; No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}
