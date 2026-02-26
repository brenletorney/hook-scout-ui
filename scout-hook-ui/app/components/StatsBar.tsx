'use client';

// app/components/StatsBar.tsx

import { useEffect, useRef, useState } from 'react';
import { Eye, TrendingUp, Star, Film } from 'lucide-react';
import type { DashboardStats } from '@/types';
import { formatCount } from '@/lib/utils';

// ---- Internal count-up hook ----

function useCountUp(target: number, duration = 900): number {
  const [current, setCurrent] = useState(0);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    startRef.current = null;
    const step = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return current;
}

// ---- Count-up display for numeric values ----

interface CountUpDisplayProps {
  target: number;
  format: 'count' | 'percent';
}

function CountUpDisplay({ target, format }: CountUpDisplayProps) {
  // For percent, we work in tenths to preserve one decimal place
  const intTarget = format === 'percent' ? Math.round(target * 10) : target;
  const counted = useCountUp(intTarget);
  const display =
    format === 'percent' ? `${(counted / 10).toFixed(1)}%` : formatCount(counted);

  return (
    <p className="mt-0.5 truncate text-lg font-bold tracking-tight text-white">{display}</p>
  );
}

// ---- Main component ----

interface StatsBarProps {
  stats: DashboardStats;
}

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
      {/* Total Views */}
      <div
        className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.06] bg-zinc-900/60 px-4 py-3.5 count-up"
        style={{ animationDelay: '0s' }}
      >
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-pink-500/10">
          <Eye size={16} strokeWidth={2} className="text-pink-400" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium uppercase tracking-widest text-zinc-500">
            Total Views
          </p>
          <CountUpDisplay target={stats.totalViews} format="count" />
        </div>
      </div>

      {/* Avg Engagement */}
      <div
        className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.06] bg-zinc-900/60 px-4 py-3.5 count-up"
        style={{ animationDelay: '0.08s' }}
      >
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
          <TrendingUp size={16} strokeWidth={2} className="text-emerald-400" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium uppercase tracking-widest text-zinc-500">
            Avg Engagement
          </p>
          <CountUpDisplay target={stats.avgEngagementRate} format="percent" />
        </div>
      </div>

      {/* Top Creator — static string, no count-up */}
      <div
        className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.06] bg-zinc-900/60 px-4 py-3.5 count-up"
        style={{ animationDelay: '0.16s' }}
      >
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-yellow-500/10">
          <Star size={16} strokeWidth={2} className="text-yellow-400" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium uppercase tracking-widest text-zinc-500">
            Top Creator
          </p>
          <p className="mt-0.5 truncate text-lg font-bold tracking-tight text-white">
            {stats.topCreator}
          </p>
        </div>
      </div>

      {/* Videos Found */}
      <div
        className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.06] bg-zinc-900/60 px-4 py-3.5 count-up"
        style={{ animationDelay: '0.24s' }}
      >
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
          <Film size={16} strokeWidth={2} className="text-purple-400" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium uppercase tracking-widest text-zinc-500">
            Videos Found
          </p>
          <CountUpDisplay target={stats.videosFound} format="count" />
        </div>
      </div>
    </div>
  );
}
