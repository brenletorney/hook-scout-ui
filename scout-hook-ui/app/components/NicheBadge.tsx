'use client';

// app/components/NicheBadge.tsx

interface NicheBadgeProps {
  niche: string;
  onNicheClick?: (niche: string) => void;
}

export default function NicheBadge({ niche, onNicheClick }: NicheBadgeProps) {
  return (
    <button
      type="button"
      onClick={() => onNicheClick?.(niche)}
      className="rounded-full border border-white/[0.06] bg-zinc-800/60 px-3 py-1.5 text-[12px] font-medium text-zinc-300 transition-all duration-150 hover:border-pink-500/30 hover:bg-pink-500/10 hover:text-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500/30"
    >
      {niche}
    </button>
  );
}
