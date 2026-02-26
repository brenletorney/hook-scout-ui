'use client';

// app/components/ContentCard.tsx

import { useState } from 'react';
import { X, Copy, ChevronDown, Check } from 'lucide-react';

export type ContentStatus = 'idea' | 'scripted' | 'filmed' | 'posted';
export type ContentFormat = 'Tutorial' | 'Story' | 'Trending' | 'Vlog' | 'Duet' | 'POV' | 'Review' | 'GRWM';

export interface ContentItem {
  id: string;
  title: string;
  format: ContentFormat;
  inspirationCreator: string;
  status: ContentStatus;
  hookScript: string;
  bodyScript: string;
  ctaScript: string;
  caption: string;
  hashtags: string[];
  filmingNotes: string;
  day: string; // 'Mon' | 'Tue' | etc.
}

const STATUS_CONFIG: Record<ContentStatus, { label: string; classes: string }> = {
  idea: { label: 'Idea', classes: 'bg-zinc-700 text-zinc-300' },
  scripted: { label: 'Scripted', classes: 'bg-blue-900/60 text-blue-300 border border-blue-700/50' },
  filmed: { label: 'Filmed', classes: 'bg-yellow-900/60 text-yellow-300 border border-yellow-700/50' },
  posted: { label: 'Posted', classes: 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50' },
};

const FORMAT_CLASSES: Record<ContentFormat, string> = {
  Tutorial: 'bg-violet-900/50 text-violet-300 border border-violet-700/40',
  Story: 'bg-pink-900/50 text-pink-300 border border-pink-700/40',
  Trending: 'bg-orange-900/50 text-orange-300 border border-orange-700/40',
  Vlog: 'bg-teal-900/50 text-teal-300 border border-teal-700/40',
  Duet: 'bg-cyan-900/50 text-cyan-300 border border-cyan-700/40',
  POV: 'bg-red-900/50 text-red-300 border border-red-700/40',
  Review: 'bg-indigo-900/50 text-indigo-300 border border-indigo-700/40',
  GRWM: 'bg-rose-900/50 text-rose-300 border border-rose-700/40',
};

const ALL_STATUSES: ContentStatus[] = ['idea', 'scripted', 'filmed', 'posted'];

interface ContentCardProps {
  item: ContentItem;
  onStatusChange?: (id: string, status: ContentStatus) => void;
}

export default function ContentCard({ item, onStatusChange }: ContentCardProps) {
  const [open, setOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<ContentStatus>(item.status);
  const [copied, setCopied] = useState(false);

  const statusCfg = STATUS_CONFIG[currentStatus];

  function handleStatusChange(status: ContentStatus) {
    setCurrentStatus(status);
    onStatusChange?.(item.id, status);
  }

  function handleCopyAll() {
    const text = [
      `HOOK:\n${item.hookScript}`,
      `\nBODY:\n${item.bodyScript}`,
      `\nCTA:\n${item.ctaScript}`,
      `\nCAPTION:\n${item.caption}`,
      `\nHASHTAGS:\n${item.hashtags.map((h) => `#${h}`).join(' ')}`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      {/* Card */}
      <button
        onClick={() => setOpen(true)}
        className="w-full text-left bg-zinc-900 border border-zinc-800 rounded-xl p-3 hover:border-pink-500/40 hover:bg-zinc-800/80 transition-all duration-200 group cursor-pointer"
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="text-xs font-semibold text-white leading-snug line-clamp-2 flex-1 group-hover:text-pink-100 transition-colors">
            {item.title}
          </p>
          <span className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-md ${statusCfg.classes}`}>
            {statusCfg.label}
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${FORMAT_CLASSES[item.format]}`}>
            {item.format}
          </span>
          <span className="text-[10px] text-zinc-500 truncate">@{item.inspirationCreator}</span>
        </div>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Panel */}
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl shadow-black/60">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800 px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold text-white leading-snug">{item.title}</h2>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${FORMAT_CLASSES[item.format]}`}>
                    {item.format}
                  </span>
                  <span className="text-xs text-zinc-500">inspo: @{item.inspirationCreator}</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="shrink-0 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Scripts */}
              <ScriptSection label="Hook" content={item.hookScript} accentClass="text-pink-400" />
              <ScriptSection label="Body" content={item.bodyScript} accentClass="text-blue-400" />
              <ScriptSection label="CTA" content={item.ctaScript} accentClass="text-emerald-400" />

              {/* Caption */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Caption</p>
                <p className="text-sm text-zinc-200 leading-relaxed bg-zinc-900 rounded-lg p-3 border border-zinc-800">
                  {item.caption}
                </p>
              </div>

              {/* Hashtags */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Hashtags</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.hashtags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full bg-pink-950/50 text-pink-300 border border-pink-800/40"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Filming Notes */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Filming Notes</p>
                <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-900 rounded-lg p-3 border border-zinc-800 italic">
                  {item.filmingNotes}
                </p>
              </div>

              {/* Status */}
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Status</p>
                <div className="relative inline-block">
                  <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 cursor-pointer">
                    <span className={`text-xs font-medium ${statusCfg.classes} px-1.5 py-0.5 rounded-md`}>
                      {statusCfg.label}
                    </span>
                    <ChevronDown size={12} className="text-zinc-500 ml-1" />
                  </div>
                  <select
                    value={currentStatus}
                    onChange={(e) => handleStatusChange(e.target.value as ContentStatus)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                    aria-label="Change status"
                  >
                    {ALL_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_CONFIG[s].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-zinc-950/95 backdrop-blur-sm border-t border-zinc-800 px-6 py-4 flex items-center justify-between gap-3">
              <button
                onClick={handleCopyAll}
                className="flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 rounded-lg px-4 py-2 transition-all duration-150"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy All Scripts
                  </>
                )}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-4 py-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ScriptSection({
  label,
  content,
  accentClass,
}: {
  label: string;
  content: string;
  accentClass: string;
}) {
  return (
    <div>
      <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${accentClass}`}>{label} Script</p>
      <p className="text-sm text-zinc-200 leading-relaxed bg-zinc-900 rounded-lg p-3 border border-zinc-800 whitespace-pre-wrap">
        {content}
      </p>
    </div>
  );
}
