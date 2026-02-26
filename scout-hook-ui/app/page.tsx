// app/page.tsx

import LandingNav from '@/app/components/LandingNav';
import HeroSearch from '@/app/components/HeroSearch';
import HowItWorks from '@/app/components/HowItWorks';
import Testimonials from '@/app/components/Testimonials';
import CTABanner from '@/app/components/CTABanner';
import Footer from '@/app/components/Footer';
import { Lock, Search, Sparkles } from 'lucide-react';

/* ─── Data ──────────────────────────────────────────────────────────────── */

interface MockResultCard {
  handle: string;
  views: string;
  engagement: string;
  virality?: boolean;
}

const MOCK_RESULTS: MockResultCard[] = [
  { handle: '@fitnessguru', views: '2.4M', engagement: '8.2%', virality: true },
  { handle: '@gymlife', views: '1.1M', engagement: '5.7%' },
  { handle: '@healthyhabits', views: '890K', engagement: '6.1%' },
  { handle: '@mikirai', views: '3.1M', engagement: '9.4%', virality: true },
];

/* ─── Small helper components ───────────────────────────────────────────── */

function MockResultCardItem({ card }: { card: MockResultCard }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition-all duration-200 hover:border-zinc-700">
      {/* Thumbnail placeholder */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-zinc-800">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="h-8 w-8 rounded-full bg-zinc-700" />
          <div className="h-2 w-16 rounded-full bg-zinc-700" />
        </div>
        {card.virality && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-orange-500/20 px-2 py-0.5 text-[10px] font-semibold text-orange-400 ring-1 ring-orange-500/30">
            <span>&#x1F525;</span>
            <span>Viral</span>
          </div>
        )}
      </div>

      <p className="text-sm font-semibold tracking-tight text-white">{card.handle}</p>

      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">Views</span>
          <span className="text-sm font-bold tabular-nums text-white">{card.views}</span>
        </div>
        <div className="h-6 w-px bg-zinc-800" />
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">Engagement</span>
          <span className="text-sm font-bold tabular-nums text-pink-400">{card.engagement}</span>
        </div>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500"
          style={{ width: `${Math.min(parseFloat(card.engagement) * 10, 100)}%` }}
        />
      </div>
    </div>
  );
}

function BlurredAnalysisCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      {/* Blurred content */}
      <div className="select-none blur-sm pointer-events-none p-6">
        {/* Fake tabs */}
        <div className="mb-5 flex gap-1 border-b border-zinc-800 pb-4">
          {['Hook Analysis', 'Virality Score', 'AI Script'].map((tab) => (
            <div
              key={tab}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-zinc-400 first:bg-zinc-800 first:text-white"
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Fake scores */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          {[
            { label: 'Hook Score', value: '94', color: 'text-pink-400' },
            { label: 'Retention', value: '87', color: 'text-purple-400' },
            { label: 'Virality', value: '91', color: 'text-orange-400' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-center">
              <p className={`text-3xl font-bold tabular-nums ${s.color}`}>{s.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Fake text */}
        <div className="flex flex-col gap-2.5">
          <div className="h-3 w-full rounded-full bg-zinc-800" />
          <div className="h-3 w-[90%] rounded-full bg-zinc-800" />
          <div className="h-3 w-[78%] rounded-full bg-zinc-800" />
        </div>
      </div>

      {/* Lock overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-gradient-to-t from-zinc-950/95 via-zinc-950/80 to-zinc-950/40 backdrop-blur-[2px]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-500/30 bg-pink-500/10 text-pink-400 ring-1 ring-pink-500/20 shadow-lg shadow-pink-500/10">
          <Lock size={24} strokeWidth={2} />
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-lg font-bold tracking-tight text-white">
            Sign up to unlock
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
            Full AI analysis with hook breakdowns, virality scores, and ready-to-film scripts
          </p>
        </div>
        <a
          href="/signup"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 transition-all duration-200 hover:shadow-pink-500/40 hover:brightness-110"
        >
          <Sparkles size={16} strokeWidth={2} />
          Sign Up to Unlock
        </a>
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ─── Sticky Nav ──────────────────────────────────────────────────────── */}
      <LandingNav />

      <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center">
        {/* Ambient glow behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[700px] overflow-hidden"
        >
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-pink-600/10 blur-[120px]" />
        </div>

        {/* ─── Hero Section ──────────────────────────────────────────────────── */}
        <section className="relative z-10 flex w-full max-w-4xl flex-col items-center px-6 pt-20 pb-20 text-center md:pt-28 md:pb-28">
          {/* Badge */}
          <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-400 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
            TikTok Research &amp; Content Intelligence
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up delay-100 text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">
              Turn Any TikTok Niche
            </span>
            <br />
            <span className="text-white">Into Your Content Strategy</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up delay-200 mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Search a hashtag or creator. Get AI-powered scripts, hooks, and a weekly plan in seconds.
          </p>

          {/* Functional SearchBar */}
          <div className="animate-fade-in-up delay-300 mt-10 w-full">
            <HeroSearch />
          </div>

          {/* Social proof */}
          <p className="animate-fade-in-up delay-400 mt-6 text-xs text-zinc-600">
            No credit card required &middot; Free searches included &middot; Used by 2,000+ creators
          </p>
        </section>

        {/* ─── How It Works ──────────────────────────────────────────────────── */}
        <div id="how-it-works" className="animate-fade-in-up delay-400 w-full flex flex-col items-center">
          <div aria-hidden="true" className="pointer-events-none w-full max-w-7xl px-6">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          </div>
          <HowItWorks />
        </div>

        {/* ─── Landing Demo ──────────────────────────────────────────────────── */}
        <div id="demo" className="animate-fade-in-up delay-500 w-full flex flex-col items-center">
          <div aria-hidden="true" className="pointer-events-none w-full max-w-7xl px-6">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          </div>

          <section className="relative z-10 w-full max-w-7xl px-6 py-24 md:py-32">
            {/* Ambient glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/5 blur-[140px]" />
            </div>

            {/* Section header */}
            <div className="relative mb-14 flex flex-col items-center gap-4 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Live Preview
              </div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                <span className="text-gradient">See It In Action</span>
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-zinc-400">
                Here&apos;s what Creator Radar looks like when you search a trending hashtag
              </p>
            </div>

            {/* Mock app shell */}
            <div className="relative rounded-3xl border border-zinc-800 bg-zinc-900/50 p-4 ring-1 ring-white/5 backdrop-blur-sm sm:p-6 lg:p-8">
              {/* Window chrome */}
              <div className="mb-6 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <div className="ml-4 flex h-6 flex-1 max-w-xs items-center rounded-md bg-zinc-800 px-3">
                  <span className="truncate text-[10px] text-zinc-600">
                    app.creatorradar.io/dashboard
                  </span>
                </div>
              </div>

              {/* Mock search bar (decorative) */}
              <div className="glass-card gradient-border mb-8 flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:gap-3">
                <div className="relative flex-1">
                  <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-500">
                    <Search size={16} strokeWidth={2} />
                  </div>
                  <div className="flex h-12 w-full items-center rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-10 pr-4 text-sm text-white">
                    #fitnessmotivation
                  </div>
                </div>
                <div
                  className="inline-flex h-12 cursor-default select-none items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 text-sm font-semibold text-white shadow-md shadow-pink-500/20"
                  aria-hidden="true"
                >
                  <Search size={15} strokeWidth={2.2} />
                  Search
                </div>
              </div>

              {/* 4 Result Cards */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MOCK_RESULTS.map((card) => (
                  <MockResultCardItem key={card.handle} card={card} />
                ))}
              </div>

              {/* Blurred Analysis Card with Lock */}
              <div className="mb-3 flex items-center gap-2">
                <div className="h-px flex-1 bg-zinc-800" />
                <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-600">
                  AI Analysis
                </span>
                <div className="h-px flex-1 bg-zinc-800" />
              </div>
              <BlurredAnalysisCard />
            </div>
          </section>
        </div>

        {/* ─── Testimonials ──────────────────────────────────────────────────── */}
        <div id="testimonials" className="animate-fade-in-up delay-600 w-full flex flex-col items-center">
          <div aria-hidden="true" className="pointer-events-none w-full max-w-7xl px-6">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          </div>
          <Testimonials />
        </div>

        {/* ─── CTA Banner ────────────────────────────────────────────────────── */}
        <div className="animate-fade-in-up delay-700 w-full flex flex-col items-center">
          <CTABanner />
        </div>

        {/* ─── Footer ────────────────────────────────────────────────────────── */}
        <Footer />
      </main>
    </>
  );
}
