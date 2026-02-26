'use client';

// app/components/ResultCard.tsx

import { Play, Eye, ThumbsUp, MessageCircle } from 'lucide-react';
import type { VideoResult } from '@/types';
import { formatCount, formatRelativeTime } from '@/lib/utils';

interface ResultCardProps {
  video: VideoResult;
  onSelect: (video: VideoResult) => void;
}

function EngagementBadge({ rate }: { rate: number }) {
  if (rate >= 5) {
    return (
      <span className="inline-flex items-center rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 ring-1 ring-emerald-500/20">
        {rate.toFixed(1)}%
      </span>
    );
  }
  if (rate >= 2) {
    return (
      <span className="inline-flex items-center rounded-full bg-yellow-500/12 px-2 py-0.5 text-[11px] font-semibold text-yellow-400 ring-1 ring-yellow-500/20">
        {rate.toFixed(1)}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-red-500/12 px-2 py-0.5 text-[11px] font-semibold text-red-400 ring-1 ring-red-500/20">
      {rate.toFixed(1)}%
    </span>
  );
}

function ViralityBadge({ score }: { score: number }) {
  if (score < 75) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-pink-500/15 px-2 py-0.5 text-[11px] font-bold text-pink-400 ring-1 ring-pink-500/25 glow-pulse"
      aria-label={`Virality score ${score}`}
    >
      {score >= 90 ? '🔥' : '⚡'} {score}
    </span>
  );
}

export default function ResultCard({ video, onSelect }: ResultCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(video)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(video);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-900 transition-all duration-200 hover:border-white/[0.12] hover:shadow-lg hover:shadow-pink-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50"
      aria-label={`View analysis for ${video.creatorName} — ${formatCount(video.viewCount)} views`}
    >
      {/* Thumbnail */}
      <div
        className={`relative aspect-[9/12] w-full bg-gradient-to-br ${video.thumbnailGradient} overflow-hidden`}
      >
        {/* Play icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 ring-1 ring-white/10 backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
            <Play size={20} strokeWidth={0} fill="white" className="ml-0.5" />
          </div>
        </div>

        {/* Virality badge — top right */}
        <div className="absolute right-2.5 top-2.5">
          <ViralityBadge score={video.viralityScore} />
        </div>

        {/* View count overlay — bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Eye size={12} strokeWidth={2} className="opacity-80" />
            <span>{formatCount(video.viewCount)}</span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        {/* Creator */}
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-white">{video.creatorName}</p>
          <p className="truncate text-[11px] text-zinc-500">{video.handle}</p>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-[12px] leading-relaxed text-zinc-400">
          {video.description}
        </p>

        {/* Metrics row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1">
              <ThumbsUp size={11} strokeWidth={2} />
              {formatCount(video.likeCount)}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={11} strokeWidth={2} />
              {formatCount(video.commentCount)}
            </span>
          </div>
          <EngagementBadge rate={video.engagementRate} />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.04] pt-2">
          <span className="text-[11px] text-zinc-600">
            {formatRelativeTime(video.postedAt)}
          </span>
          <span className="text-[11px] font-medium text-pink-400 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            Analyze →
          </span>
        </div>
      </div>
    </article>
  );
}
