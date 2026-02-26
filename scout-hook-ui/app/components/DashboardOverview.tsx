'use client';

// app/components/DashboardOverview.tsx
// Client component — receives function props (onNicheClick) from client parent

import { Activity, BarChart2, Layers, BookOpen, TrendingUp } from 'lucide-react';
import type { OverviewStats, RecentActivity } from '@/types';
import NicheBadge from '@/app/components/NicheBadge';

interface ActivityDotProps {
  type: RecentActivity['type'];
}

function ActivityDot({ type }: ActivityDotProps) {
  const styles: Record<RecentActivity['type'], string> = {
    scrape: 'bg-cyan-400',
    analysis: 'bg-pink-400',
    plan: 'bg-purple-400',
  };
  return <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${styles[type]}`} />;
}

interface DashboardOverviewProps {
  stats: OverviewStats;
  recentActivity: RecentActivity[];
  trendingNiches: string[];
  onNicheClick?: (niche: string) => void;
}

export default function DashboardOverview({
  stats,
  recentActivity,
  trendingNiches,
  onNicheClick,
}: DashboardOverviewProps) {
  const STAT_CARDS = [
    {
      label: 'Total Scrapes',
      value: stats.totalScrapes,
      icon: BarChart2,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
    },
    {
      label: 'Total Analyses',
      value: stats.totalAnalyses,
      icon: Activity,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10',
    },
    {
      label: 'Saved Plans',
      value: stats.savedPlans,
      icon: Layers,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Search a creator or hashtag above to start your research.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {STAT_CARDS.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-zinc-900/60 px-4 py-4"
          >
            <div
              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${bg}`}
            >
              <Icon size={18} strokeWidth={1.8} className={color} />
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">
                {label}
              </p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-tight text-white">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-xl border border-white/[0.06] bg-zinc-900/40">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <Activity size={14} strokeWidth={2} className="text-zinc-500" />
            <h2 className="text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
              Recent Activity
            </h2>
          </div>
          <ul className="divide-y divide-white/[0.04]">
            {recentActivity.map((item) => (
              <li key={item.id} className="flex items-start gap-3 px-4 py-3">
                <ActivityDot type={item.type} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-zinc-300">{item.label}</p>
                </div>
                <span className="flex-shrink-0 text-[11px] text-zinc-600">{item.timeAgo}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Trending Niches */}
        <div className="rounded-xl border border-white/[0.06] bg-zinc-900/40">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <TrendingUp size={14} strokeWidth={2} className="text-zinc-500" />
            <h2 className="text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
              Trending Niches
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 p-4">
            {trendingNiches.map((niche) => (
              <NicheBadge key={niche} niche={niche} onNicheClick={onNicheClick} />
            ))}
          </div>
          <div className="border-t border-white/[0.04] px-4 py-3">
            <p className="text-[11px] text-zinc-600">Click a niche to search it instantly</p>
          </div>
        </div>
      </div>

      {/* Quick start guide */}
      <div className="rounded-xl border border-white/[0.06] bg-gradient-to-br from-pink-500/5 to-purple-500/5 p-4">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen size={14} strokeWidth={2} className="text-pink-400" />
          <h2 className="text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
            Quick Start
          </h2>
        </div>
        <ol className="space-y-2">
          {[
            'Search a TikTok creator handle (e.g. @hormozi) or hashtag (e.g. #fitnessmotivation)',
            'Select a time window — 7, 14, 30, or 90 days',
            'Browse top-performing videos and click any result to see a full AI analysis',
            'Add insights to your Content Plan to build a content calendar',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-[13px] text-zinc-400">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-pink-500/15 text-[11px] font-bold text-pink-400">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
