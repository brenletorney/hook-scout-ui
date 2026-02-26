'use client';

// app/components/HeroSearch.tsx
// Functional search bar on the landing hero — navigates to /dashboard?q=...

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';

const PLACEHOLDER_EXAMPLES = [
  '@charlidamelio',
  '#tiktokmademebuyit',
  '@khaby.lame',
  '#fitnessmotivation',
  '@hormozi',
  '#dayinmylife',
];

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Rotate placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_EXAMPLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsNavigating(true);
    router.push(`/dashboard?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card gradient-border mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl p-3 transition-shadow duration-200 focus-within:glow-primary sm:flex-row sm:items-center"
      aria-label="Search creators or hashtags"
    >
      {/* Input */}
      <div className="relative flex flex-1 items-center">
        <Search
          size={18}
          strokeWidth={2}
          className="absolute left-3.5 text-zinc-500 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={PLACEHOLDER_EXAMPLES[placeholderIndex]}
          autoComplete="off"
          spellCheck={false}
          disabled={isNavigating}
          className="h-12 w-full rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 transition-all duration-150 focus:border-pink-500/40 focus:outline-none disabled:opacity-50"
          aria-label="Search query — hashtag or creator handle"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isNavigating || !query.trim()}
        className="flex h-12 flex-shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:brightness-110 hover:shadow-pink-500/35 focus:outline-none focus:ring-2 focus:ring-pink-500/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
      >
        {isNavigating ? (
          <>
            <Loader2 size={15} strokeWidth={2} className="animate-spin" />
            Loading…
          </>
        ) : (
          <>
            <Search size={15} strokeWidth={2.2} />
            Search
          </>
        )}
      </button>
    </form>
  );
}
