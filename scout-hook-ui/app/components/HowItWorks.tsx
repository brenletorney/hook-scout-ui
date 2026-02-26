// app/components/HowItWorks.tsx

import { Search, Sparkles, Calendar } from 'lucide-react';

const STEPS = [
  {
    number: 1,
    icon: <Search size={20} strokeWidth={2} />,
    title: 'Search Any Niche',
    description:
      'Enter a creator handle or hashtag. We scrape top-performing TikToks in seconds — views, engagement, hooks, and more.',
  },
  {
    number: 2,
    icon: <Sparkles size={20} strokeWidth={2} />,
    title: 'Get AI Analysis',
    description:
      'Our AI breaks down why each video went viral — hook quality, retention tactics, reward loops, and audience pain points.',
  },
  {
    number: 3,
    icon: <Calendar size={20} strokeWidth={2} />,
    title: 'Generate Your Plan',
    description:
      'Turn insights into a 7-day content calendar with ready-to-film scripts, captions, and hashtags tailored to your brand.',
  },
] as const;

export default function HowItWorks() {
  return (
    <section className="relative z-10 w-full max-w-7xl px-6 py-24 md:py-32">
      {/* Dot grid background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid opacity-40" />

      {/* Section header */}
      <div className="relative mb-16 flex flex-col items-center gap-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
          Simple 3-Step Process
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">How It Works</span>
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-zinc-400">
          From search to script in under 5 minutes. No guesswork, no wasted hours scrolling.
        </p>
      </div>

      {/* Steps strip */}
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4">
        {/* Connecting line (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent md:block"
        />

        {STEPS.map((step) => (
          <div
            key={step.number}
            className="group relative flex flex-col items-center gap-6 text-center"
          >
            {/* Numbered circle */}
            <div className="relative">
              {/* Outer glow ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-600/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg shadow-pink-500/25">
                <span className="text-2xl font-bold leading-none text-white">
                  {step.number}
                </span>
                <div className="mt-1 text-white/80">{step.icon}</div>
              </div>
            </div>

            {/* Card body */}
            <div className="glass-card flex flex-col gap-3 rounded-2xl px-6 py-5">
              <h3 className="text-base font-semibold tracking-tight text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
