'use client';

// app/(app)/dashboard/page.tsx

import { useState, useRef, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import SearchBar from '@/app/components/SearchBar';
import StatsBar from '@/app/components/StatsBar';
import ResultCard from '@/app/components/ResultCard';
import DashboardOverview from '@/app/components/DashboardOverview';
import AnalysisModal from '@/app/components/AnalysisModal';
import {
  MOCK_RESULTS,
  MOCK_STATS,
  MOCK_ANALYSIS,
  MOCK_OVERVIEW_STATS,
  MOCK_RECENT_ACTIVITY,
  TRENDING_NICHES,
} from '@/lib/mock-data';
import { isBackendConfigured } from '@/lib/config';
import { scrapeVideos, analyzeVideo as analyzeVideoApi, computeStats, ApiError } from '@/lib/api';
import type { DayFilter, VideoResult, VideoAnalysis, DashboardStats } from '@/types';

const VALID_DAYS: DayFilter[] = [7, 14, 30, 90];

function parseDaysParam(val: string | null): DayFilter | undefined {
  if (!val) return undefined;
  const n = Number(val);
  return VALID_DAYS.includes(n as DayFilter) ? (n as DayFilter) : undefined;
}

/** Inner component that uses useSearchParams (must be wrapped in Suspense) */
function DashboardInner() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const urlDays = parseDaysParam(searchParams.get('days'));

  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<VideoResult[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoResult | null>(null);
  const [analysis, setAnalysis] = useState<VideoAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hasAutoSearched = useRef(false);
  const lastSearchRef = useRef<{ query: string; days: DayFilter } | null>(null);

  const handleSearch = useCallback(async (query: string, days: DayFilter) => {
    setIsLoading(true);
    setSearchQuery(query);
    setSearchError(null);
    lastSearchRef.current = { query, days };

    try {
      if (isBackendConfigured()) {
        const videos = await scrapeVideos(query, days);
        setResults(videos);
        setStats(computeStats(videos));
      } else {
        // Mock data fallback when backend is not configured
        await new Promise((resolve) => setTimeout(resolve, 800));
        setResults(MOCK_RESULTS);
        setStats(MOCK_STATS);
      }
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
      setSearchError(message);
      setResults([]);
      setStats(null);
    } finally {
      setIsLoading(false);
      setHasSearched(true);
    }
  }, []);

  const handleRetrySearch = useCallback(() => {
    if (lastSearchRef.current) {
      handleSearch(lastSearchRef.current.query, lastSearchRef.current.days);
    }
  }, [handleSearch]);

  // Auto-trigger search when arriving from landing page with ?q= param
  useEffect(() => {
    if (urlQuery && !hasAutoSearched.current) {
      hasAutoSearched.current = true;
      handleSearch(urlQuery, urlDays ?? 30);
    }
  }, [urlQuery, urlDays, handleSearch]);

  const handleNicheClick = useCallback(
    (niche: string) => {
      if (searchInputRef.current) {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        )?.set;
        if (nativeInputValueSetter) {
          nativeInputValueSetter.call(searchInputRef.current, niche);
          searchInputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
        }
        searchInputRef.current.focus();
      }
      handleSearch(niche, 30);
    },
    [handleSearch]
  );

  const handleSelectVideo = useCallback(async (video: VideoResult) => {
    // Open modal immediately with loading state
    setSelectedVideo(video);
    setAnalysis(null);
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      if (isBackendConfigured()) {
        const result = await analyzeVideoApi(video);
        setAnalysis(result);
      } else {
        // Mock data fallback
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setAnalysis(MOCK_ANALYSIS);
      }
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to analyze video. Please try again.';
      setAnalysisError(message);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedVideo(null);
    setAnalysis(null);
    setIsAnalyzing(false);
    setAnalysisError(null);
  }, []);

  const handleAddToPlan = useCallback((_videoId: string) => {
    // TODO: wire to content plan store
    setSelectedVideo(null);
  }, []);

  const handleClear = useCallback(() => {
    setHasSearched(false);
    setSearchQuery('');
    setResults([]);
    setStats(null);
    setSearchError(null);
  }, []);

  return (
    <>
      <div className="flex min-h-full flex-col">
        {/* Page header */}
        <div className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0a0a0a]/90 px-5 py-4 backdrop-blur-md md:px-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white">Dashboard</h1>
                {hasSearched && !isLoading && !searchError && (
                  <p className="mt-0.5 text-[12px] text-zinc-500">
                    Showing results for{' '}
                    <span className="font-semibold text-pink-400">{searchQuery}</span>
                  </p>
                )}
              </div>
              {hasSearched && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg border border-white/[0.06] px-3 py-1.5 text-[12px] text-zinc-400 transition-all duration-150 hover:border-white/[0.12] hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                >
                  Clear
                </button>
              )}
            </div>
            <SearchBar
              ref={searchInputRef}
              onSearch={handleSearch}
              isLoading={isLoading}
              initialQuery={urlQuery}
              initialDays={urlDays}
            />
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 px-5 py-6 md:px-8">
          {/* Loading skeleton */}
          {isLoading && <LoadingSkeleton />}

          {/* Overview — shown when no search */}
          {!isLoading && !hasSearched && (
            <DashboardOverview
              stats={MOCK_OVERVIEW_STATS}
              recentActivity={MOCK_RECENT_ACTIVITY}
              trendingNiches={TRENDING_NICHES}
              onNicheClick={handleNicheClick}
            />
          )}

          {/* Search error banner */}
          {!isLoading && hasSearched && searchError && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
              <AlertTriangle size={28} className="text-red-400" />
              <div className="text-center">
                <p className="text-sm font-medium text-white">Search failed</p>
                <p className="mt-1 max-w-md text-xs text-zinc-500">{searchError}</p>
              </div>
              <button
                type="button"
                onClick={handleRetrySearch}
                className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900 px-4 py-2 text-[13px] font-medium text-zinc-300 transition-all hover:border-white/[0.14] hover:text-white"
              >
                <RotateCcw size={14} />
                Try again
              </button>
            </div>
          )}

          {/* Results — shown after search */}
          {!isLoading && hasSearched && !searchError && (
            <div className="flex flex-col gap-6">
              {stats && <StatsBar stats={stats} />}

              {results.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-16 text-center">
                  <p className="text-sm font-medium text-zinc-400">No videos found</p>
                  <p className="max-w-sm text-xs text-zinc-600">
                    Try a different hashtag or creator handle, or adjust the time range.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-4 text-[12px] font-medium uppercase tracking-widest text-zinc-500">
                    {results.length} Videos Found
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((video) => (
                      <ResultCard
                        key={video.id}
                        video={video}
                        onSelect={handleSelectVideo}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Analysis Modal */}
      {selectedVideo && (
        <AnalysisModal
          video={selectedVideo}
          analysis={analysis}
          isLoading={isAnalyzing}
          error={analysisError}
          onClose={handleCloseModal}
          onAddToPlan={handleAddToPlan}
        />
      )}
    </>
  );
}

/** Page wrapper — Suspense boundary required for useSearchParams in Next.js */
export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-full items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-pink-500 border-t-transparent" />
        </div>
      }
    >
      <DashboardInner />
    </Suspense>
  );
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      {/* Stats skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-16 flex-1 animate-pulse rounded-xl border border-white/[0.04] bg-zinc-900/40"
          />
        ))}
      </div>
      {/* Card grid skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.04] bg-zinc-900/40"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="aspect-[9/12] w-full animate-pulse bg-zinc-800/60" />
            <div className="flex flex-col gap-2.5 p-3">
              <div className="h-3 w-3/4 animate-pulse rounded bg-zinc-800" />
              <div className="h-2.5 w-1/2 animate-pulse rounded bg-zinc-800/70" />
              <div className="h-8 w-full animate-pulse rounded bg-zinc-800/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
