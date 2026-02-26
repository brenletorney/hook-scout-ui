// app/components/Testimonials.tsx

import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    handle: '@sarahcreates',
    name: 'Sarah M.',
    quote:
      "I went from posting randomly to having a full content strategy in minutes. My views tripled in the first week using Creator Radar's AI scripts.",
    niche: 'Beauty & Skincare',
  },
  {
    handle: '@jakebuilds',
    name: 'Jake T.',
    quote:
      "The competitor research alone is worth it. I can see exactly what hooks are working in my niche and reverse-engineer them into my own style.",
    niche: 'Tech & Startups',
  },
  {
    handle: '@fitwithmel',
    name: 'Melissa R.',
    quote:
      "I used to spend hours planning content. Now I generate a week of scripts in 2 minutes. The AI actually understands my voice — it's scary good.",
    niche: 'Fitness & Wellness',
  },
] as const;

export default function Testimonials() {
  return (
    <section className="relative z-10 w-full max-w-7xl px-6 py-24 md:py-32">
      {/* Dot grid bg */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

      {/* Section header */}
      <div className="relative mb-16 flex flex-col items-center gap-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
          Creator Love
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">What Creators Are Saying</span>
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-zinc-400">
          Join thousands of creators who stopped guessing and started growing.
        </p>
      </div>

      {/* Cards */}
      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.handle}
            className="glass-card group flex flex-col gap-5 rounded-2xl p-6 transition-all duration-300 hover:border-pink-500/20"
          >
            {/* Avatar + info */}
            <div className="flex items-center gap-3">
              {/* Gradient avatar circle */}
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-sm font-bold text-white shadow-md shadow-pink-500/20">
                {t.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">{t.name}</span>
                <span className="text-xs text-zinc-500">{t.handle}</span>
              </div>
            </div>

            {/* Stars */}
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  strokeWidth={0}
                  fill="currentColor"
                  className="text-pink-400"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="flex-1 text-sm leading-relaxed text-zinc-300">
              &ldquo;{t.quote}&rdquo;
            </p>

            {/* Niche tag */}
            <div className="mt-auto">
              <span className="inline-flex rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-[11px] font-medium text-pink-400">
                {t.niche}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
