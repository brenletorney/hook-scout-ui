'use client';

// app/components/AnalysisModal.tsx

import { useState, useEffect, useCallback } from 'react';
import {
  X, Check, Copy, Plus, Brain, MessageSquare, FileText,
  ExternalLink, Eye, Zap, Target, Gift, Loader2, AlertTriangle,
} from 'lucide-react';
import type { VideoAnalysis, VideoResult } from '@/types';
import { formatCount } from '@/lib/utils';

type TabId = 'synthesis' | 'comments' | 'brief';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const TABS: Tab[] = [
  { id: 'synthesis', label: 'AI Synthesis', icon: Brain },
  { id: 'comments', label: 'Comment Analysis', icon: MessageSquare },
  { id: 'brief', label: 'Creative Brief', icon: FileText },
];

interface AnalysisModalProps {
  video: VideoResult;
  analysis: VideoAnalysis | null;
  onClose: () => void;
  onAddToPlan?: (videoId: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

/* ─── Helpers ───────────────────────────────────────────────────────────── */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* noop */ }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      className="flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-zinc-800 px-2.5 py-1.5 text-[11px] font-medium text-zinc-400 transition-all duration-150 hover:border-white/[0.14] hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-500/30"
    >
      {copied ? (
        <><Check size={11} strokeWidth={2.5} className="text-emerald-400" /> Copied</>
      ) : (
        <><Copy size={11} strokeWidth={2} /> Copy</>
      )}
    </button>
  );
}

function viralityPerDay(views: number, posted: Date): string {
  const days = Math.max(1, Math.round((Date.now() - posted.getTime()) / (1000 * 60 * 60 * 24)));
  const perDay = views / days;
  return formatCount(perDay);
}

/* ─── Modal ─────────────────────────────────────────────────────────────── */

export default function AnalysisModal({ video, analysis, onClose, onAddToPlan, isLoading, error }: AnalysisModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>('synthesis');

  const handleEscape = useCallback(
    (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [handleEscape]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4 md:p-8"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`Analysis for ${video.creatorName}`}
    >
      <div className="modal-panel flex h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/[0.08] bg-zinc-950 shadow-2xl shadow-black/60 sm:h-[88vh] sm:rounded-2xl">

        {/* ── Video Header ──────────────────────────────────────────────────── */}
        <div className="relative flex-shrink-0">
          {/* Thumbnail */}
          <div className={`h-44 w-full bg-gradient-to-br ${video.thumbnailGradient} sm:h-52`}>
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-zinc-300 backdrop-blur-sm transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-500/30"
          >
            <X size={15} strokeWidth={2} />
          </button>

          {/* Creator info overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
            <p className="text-base font-bold tracking-tight text-white">{video.handle}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {/* Views badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur-sm">
                <Eye size={12} strokeWidth={2} className="text-zinc-400" />
                {formatCount(video.viewCount)} views
              </span>
              {/* ER badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-xs font-semibold text-pink-400">
                {video.engagementRate.toFixed(1)}% ER
              </span>
              {/* Views/day badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                <Zap size={12} strokeWidth={2} />
                {viralityPerDay(video.viewCount, video.postedAt)} views/day
              </span>
            </div>
          </div>

          {/* Open on TikTok button */}
          <a
            href={`https://www.tiktok.com/${video.handle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-5 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm transition-colors hover:border-zinc-500 hover:text-white"
          >
            <ExternalLink size={13} strokeWidth={2} />
            Open on TikTok
          </a>
        </div>

        {/* ── Loading state ────────────────────────────────────────────────── */}
        {isLoading && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10">
            <Loader2 size={32} className="animate-spin text-pink-500" />
            <div className="text-center">
              <p className="text-sm font-medium text-white">Analyzing video...</p>
              <p className="mt-1 text-xs text-zinc-500">AI is breaking down hooks, retention, and virality</p>
            </div>
          </div>
        )}

        {/* ── Error state ─────────────────────────────────────────────────── */}
        {!isLoading && error && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/15 ring-1 ring-red-500/25">
              <AlertTriangle size={22} className="text-red-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-white">Analysis failed</p>
              <p className="mt-1 max-w-sm text-xs text-zinc-500">{error}</p>
            </div>
          </div>
        )}

        {/* ── Tabs (pill style) ─────────────────────────────────────────────── */}
        {!isLoading && !error && analysis && (
          <>
            <div className="flex flex-shrink-0 gap-1 border-b border-white/[0.06] px-5 py-3">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 focus:outline-none ${
                    activeTab === id
                      ? 'border border-pink-500/50 bg-pink-500/10 text-pink-400 shadow-sm shadow-pink-500/10'
                      : 'border border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon size={14} strokeWidth={2} />
                  {label}
                </button>
              ))}
            </div>

            {/* ── Tab Content ───────────────────────────────────────────────── */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'synthesis' && <SynthesisTab analysis={analysis} />}
              {activeTab === 'comments' && <CommentsTab analysis={analysis} />}
              {activeTab === 'brief' && <BriefTab analysis={analysis} />}
            </div>
          </>
        )}

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <div className="flex flex-shrink-0 items-center justify-between gap-3 border-t border-white/[0.06] px-5 py-3.5">
          <p className="text-[11px] text-zinc-600">
            {formatCount(video.viewCount)} views · {video.engagementRate.toFixed(1)}% engagement
          </p>
          {analysis && !isLoading && !error && (
            <button
              type="button"
              onClick={() => onAddToPlan?.(video.id)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-[13px] font-semibold text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-pink-500/40"
            >
              <Plus size={14} strokeWidth={2.5} />
              Add to Content Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Synthesis Tab ─────────────────────────────────────────────────────── */

interface AnalysisSectionProps {
  icon: React.ReactNode;
  iconBg: string;
  emoji: string;
  title: string;
  children: React.ReactNode;
}

function AnalysisSection({ icon, iconBg, emoji, title, children }: AnalysisSectionProps) {
  return (
    <div className="flex gap-4">
      <div className={`mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${iconBg}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="mb-2 text-base font-bold tracking-tight text-white">
          {emoji} {title}
        </h3>
        <div className="text-[14px] leading-relaxed text-zinc-400">
          {children}
        </div>
      </div>
    </div>
  );
}

function SynthesisTab({ analysis }: { analysis: VideoAnalysis }) {
  return (
    <div className="space-y-8 p-5 sm:p-6">
      {/* The Hook */}
      <AnalysisSection
        icon={<Target size={18} strokeWidth={2} className="text-pink-400" />}
        iconBg="bg-pink-500/15 ring-1 ring-pink-500/25"
        emoji="🎣"
        title="The Hook"
      >
        {analysis.hookAnalysis.text}
      </AnalysisSection>

      {/* The Retain */}
      <AnalysisSection
        icon={<Eye size={18} strokeWidth={2} className="text-purple-400" />}
        iconBg="bg-purple-500/15 ring-1 ring-purple-500/25"
        emoji="🍥"
        title="The Retain"
      >
        {analysis.retentionTactics.join(' ')}
      </AnalysisSection>

      {/* The Reward */}
      <AnalysisSection
        icon={<Gift size={18} strokeWidth={2} className="text-amber-400" />}
        iconBg="bg-amber-500/15 ring-1 ring-amber-500/25"
        emoji="🎁"
        title="The Reward"
      >
        {analysis.rewardLoops.join(' ')}
      </AnalysisSection>

      {/* Why It Went Viral */}
      <AnalysisSection
        icon={<Zap size={18} strokeWidth={2} className="text-rose-400" />}
        iconBg="bg-rose-500/15 ring-1 ring-rose-500/25"
        emoji="🚀"
        title="Why It Went Viral"
      >
        {analysis.viralityReason}
      </AnalysisSection>

      {/* Pain Points + Audience Questions */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-white/[0.06] bg-zinc-900/50 p-5 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
            Pain Points
          </h3>
          <ul className="space-y-2">
            {analysis.painPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] text-zinc-300">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rose-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-widest text-zinc-500">
            Audience Questions
          </h3>
          <ul className="space-y-2">
            {analysis.audienceQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] text-zinc-300">
                <span className="mt-0.5 flex-shrink-0 text-[11px] text-zinc-600">Q{i + 1}</span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ─── Comments Tab ──────────────────────────────────────────────────────── */

function CommentsTab({ analysis }: { analysis: VideoAnalysis }) {
  return (
    <div className="space-y-2 p-5">
      <p className="mb-4 text-[11px] font-medium uppercase tracking-widest text-zinc-500">
        Top Comments by Engagement
      </p>
      {analysis.comments.map((comment) => (
        <div
          key={comment.id}
          className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-zinc-900/50 px-4 py-3"
        >
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/30 to-purple-600/30 text-[12px] font-bold text-pink-300">
            {comment.username.charAt(1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-semibold text-zinc-300">{comment.username}</span>
              {comment.isVerified && (
                <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-blue-400">
                  Verified
                </span>
              )}
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-300">{comment.text}</p>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-zinc-600">
              <span>👍</span>
              {formatCount(comment.likes)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Brief Tab ─────────────────────────────────────────────────────────── */

const BRIEF_SECTIONS = [
  { key: 'concept' as const, label: 'Concept', desc: 'Core creative direction' },
  { key: 'hookScript' as const, label: 'Hook Script', desc: 'First 3 seconds' },
  { key: 'bodyScript' as const, label: 'Body Script', desc: 'Middle content' },
  { key: 'ctaScript' as const, label: 'CTA Script', desc: 'Call to action' },
  { key: 'filmingNotes' as const, label: 'Filming Notes', desc: 'Production details' },
];

function BriefTab({ analysis }: { analysis: VideoAnalysis }) {
  return (
    <div className="space-y-4 p-5">
      <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">
        Creative Brief
      </p>
      {BRIEF_SECTIONS.map(({ key, label, desc }) => (
        <div key={key} className="rounded-xl border border-white/[0.06] bg-zinc-900/50">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-2.5">
            <div>
              <span className="text-[12px] font-semibold text-white">{label}</span>
              <span className="ml-2 text-[11px] text-zinc-600">{desc}</span>
            </div>
            <CopyButton text={analysis.brief[key]} />
          </div>
          <div className="px-4 py-3">
            <p className="text-[13px] leading-relaxed text-zinc-300">{analysis.brief[key]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
