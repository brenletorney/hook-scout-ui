'use client';

// app/components/SearchBar.tsx

import { forwardRef, useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, Loader2 } from 'lucide-react';
import type { DayFilter } from '@/types';

const PLACEHOLDER_EXAMPLES = [
  '@charlidamelio',
  '#tiktokmademebuyit',
  '@khaby.lame',
  '#fitnessmotivation',
  '@hormozi',
  '#dayinmylife',
];

const DAY_OPTIONS: { value: DayFilter; label: string }[] = [
  { value: 7, label: '7 days' },
  { value: 14, label: '14 days' },
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
];

interface SearchBarProps {
  onSearch: (query: string, days: DayFilter) => void;
  isLoading?: boolean;
  className?: string;
  /** Pre-fill the query input (e.g. from URL search params) */
  initialQuery?: string;
  /** Pre-select the days filter (e.g. from URL search params) */
  initialDays?: DayFilter;
}

const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ onSearch, isLoading = false, className, initialQuery = '', initialDays }, ref) => {
    const [query, setQuery] = useState(initialQuery);
    const [days, setDays] = useState<DayFilter>(initialDays ?? 30);
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Sync if initialQuery changes (e.g. URL param loaded after mount)
    useEffect(() => {
      if (initialQuery) setQuery(initialQuery);
    }, [initialQuery]);

    useEffect(() => {
      if (initialDays) setDays(initialDays);
    }, [initialDays]);

    // Rotate placeholder every 3 seconds
    useEffect(() => {
      const interval = setInterval(() => {
        setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_EXAMPLES.length);
      }, 3000);
      return () => clearInterval(interval);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
      function handleOutside(e: MouseEvent) {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
          setShowDropdown(false);
        }
      }
      document.addEventListener('mousedown', handleOutside);
      return () => document.removeEventListener('mousedown', handleOutside);
    }, []);

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      const trimmed = query.trim();
      if (!trimmed) return;
      onSearch(trimmed, days);
    }

    const currentDayLabel = DAY_OPTIONS.find((o) => o.value === days)?.label ?? '30 days';

    return (
      <form
        onSubmit={handleSubmit}
        className={`glass-card gradient-border flex w-full flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center transition-shadow duration-200 ${
          isFocused ? 'glow-primary' : ''
        } ${className ?? ''}`}
        aria-label="Search creators or hashtags"
      >
        {/* Input wrapper */}
        <div className="relative flex flex-1 items-center">
          <Search
            size={16}
            strokeWidth={2}
            className="absolute left-3.5 text-zinc-500 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={ref}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={PLACEHOLDER_EXAMPLES[placeholderIndex]}
            autoComplete="off"
            spellCheck={false}
            disabled={isLoading}
            className="h-11 w-full rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-9 pr-4 text-sm text-white placeholder:text-zinc-600 transition-all duration-150 focus:border-pink-500/40 focus:outline-none disabled:opacity-50"
            aria-label="Search query"
          />
        </div>

        {/* Days filter */}
        <div ref={dropdownRef} className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowDropdown((v) => !v)}
            disabled={isLoading}
            className="flex h-11 items-center gap-2 rounded-xl border border-white/[0.06] bg-zinc-900/80 px-4 text-sm text-zinc-300 transition-all duration-150 hover:border-white/[0.14] hover:text-white focus:outline-none disabled:opacity-50"
            aria-haspopup="listbox"
            aria-expanded={showDropdown}
          >
            <span>{currentDayLabel}</span>
            <ChevronDown
              size={14}
              strokeWidth={2}
              className={`text-zinc-500 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
            />
          </button>

          {showDropdown && (
            <ul
              role="listbox"
              className="absolute right-0 top-full z-50 mt-1.5 w-32 overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900 shadow-xl shadow-black/50"
            >
              {DAY_OPTIONS.map((option) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={days === option.value}
                  onClick={() => {
                    setDays(option.value);
                    setShowDropdown(false);
                  }}
                  className={`cursor-pointer px-4 py-2.5 text-sm transition-colors duration-100 ${
                    days === option.value
                      ? 'bg-pink-500/10 text-pink-400'
                      : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="flex h-11 flex-shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:brightness-110 hover:shadow-pink-500/35 focus:outline-none focus:ring-2 focus:ring-pink-500/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
        >
          {isLoading ? (
            <>
              <Loader2 size={15} strokeWidth={2} className="animate-spin" />
              Searching…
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
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;
