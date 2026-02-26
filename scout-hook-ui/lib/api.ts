// lib/api.ts — API client for Supabase Edge Functions

import type { VideoResult, VideoAnalysis, DashboardStats, Comment, DayFilter } from '@/types';

/* ─── Config ──────────────────────────────────────────────────────────── */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/* ─── Error class ─────────────────────────────────────────────────────── */

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

/* ─── Raw backend types (snake_case) ──────────────────────────────────── */

interface RawScrapeRow {
  id: string;
  hashtag_or_username: string;
  creator_name: string | null;
  creator_handle: string | null;
  video_url: string | null;
  thumbnail_url: string | null;
  caption_text: string | null;
  view_count: number | null;
  like_count: number | null;
  comment_count: number | null;
  share_count: number | null;
  engagement_rate: number | null;
  posted_at: string | null;
  scraped_at: string;
  created_at: string;
}

interface RawAnalysis {
  hook_analysis: { score: number; text: string };
  retention_tactics: string[];
  reward_loops: string[];
  virality_reason: string;
  pain_points: string[];
  audience_questions: string[];
  creative_brief: {
    concept: string;
    hook_script: string;
    body_script: string;
    cta_script: string;
    filming_notes: string;
  };
}

interface RawComment {
  id: string;
  scrape_id: string;
  username: string | null;
  comment_text: string | null;
  likes: number;
  created_at: string;
}

/* ─── Gradient pool ───────────────────────────────────────────────────── */

const GRADIENT_POOL = [
  'from-pink-900 to-purple-950',
  'from-zinc-800 to-zinc-950',
  'from-orange-900 to-red-950',
  'from-emerald-900 to-teal-950',
  'from-blue-900 to-indigo-950',
  'from-yellow-900 to-orange-950',
  'from-violet-900 to-fuchsia-950',
  'from-cyan-900 to-sky-950',
];

function hashString(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/* ─── Mappers ─────────────────────────────────────────────────────────── */

// Store raw rows so analyzeVideo can access video_url
const lastScrapeRows = new Map<string, RawScrapeRow>();

function mapScrapeToVideoResult(row: RawScrapeRow): VideoResult {
  lastScrapeRows.set(row.id, row);

  const viewCount = row.view_count ?? 0;
  const postedAt = row.posted_at ? new Date(row.posted_at) : new Date();
  const daysOld = Math.max(1, (Date.now() - postedAt.getTime()) / (1000 * 60 * 60 * 24));
  const viewsPerDay = viewCount / daysOld;

  // Log-scale virality: 0 at ≤1K/day, 100 at ≥1M/day
  const viralityScore = Math.min(
    100,
    Math.max(0, Math.round((Math.log10(Math.max(viewsPerDay, 1)) - 3) * 20)),
  );

  const handle = row.creator_handle
    ? row.creator_handle.startsWith('@')
      ? row.creator_handle
      : `@${row.creator_handle}`
    : '@unknown';

  return {
    id: row.id,
    creatorName: row.creator_name ?? handle.replace('@', ''),
    handle,
    viewCount,
    engagementRate: row.engagement_rate ?? 0,
    viralityScore,
    postedAt,
    thumbnailGradient: GRADIENT_POOL[hashString(row.id) % GRADIENT_POOL.length],
    description: row.caption_text ?? '',
    likeCount: row.like_count ?? 0,
    commentCount: row.comment_count ?? 0,
    shareCount: row.share_count ?? 0,
  };
}

function inferHookType(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('pov') || lower.includes('identity') || lower.includes('self'))
    return 'Identity Hook';
  if (lower.includes('question') || lower.includes('ask') || lower.includes('?'))
    return 'Question Hook';
  if (lower.includes('contrast') || lower.includes('before') || lower.includes('after'))
    return 'Contrast Hook';
  if (lower.includes('shock') || lower.includes('surprising') || lower.includes('unexpected'))
    return 'Shock Hook';
  if (lower.includes('story') || lower.includes('narrative') || lower.includes('journey'))
    return 'Story Hook';
  if (lower.includes('statistic') || lower.includes('number') || lower.includes('data'))
    return 'Data Hook';
  return 'Pattern Interrupt';
}

function mapAnalysisToVideoAnalysis(
  videoId: string,
  raw: RawAnalysis,
  comments: Comment[],
): VideoAnalysis {
  return {
    videoId,
    hookAnalysis: {
      score: raw.hook_analysis.score * 10, // backend 1-10 → frontend ~0-100
      text: raw.hook_analysis.text,
      type: inferHookType(raw.hook_analysis.text),
    },
    retentionTactics: raw.retention_tactics,
    rewardLoops: raw.reward_loops,
    viralityReason: raw.virality_reason,
    painPoints: raw.pain_points,
    audienceQuestions: raw.audience_questions,
    comments,
    brief: {
      concept: raw.creative_brief.concept,
      hookScript: raw.creative_brief.hook_script,
      bodyScript: raw.creative_brief.body_script,
      ctaScript: raw.creative_brief.cta_script,
      filmingNotes: raw.creative_brief.filming_notes,
    },
  };
}

/* ─── Stats ────────────────────────────────────────────────────────────── */

export function computeStats(videos: VideoResult[]): DashboardStats {
  const totalViews = videos.reduce((sum, v) => sum + v.viewCount, 0);
  const avgEngagementRate =
    videos.length > 0
      ? videos.reduce((sum, v) => sum + v.engagementRate, 0) / videos.length
      : 0;
  const topCreator =
    videos.length > 0
      ? videos.reduce((top, v) => (v.viewCount > top.viewCount ? v : top), videos[0]).handle
      : '';

  return {
    totalViews,
    avgEngagementRate: Math.round(avgEngagementRate * 10) / 10,
    topCreator,
    videosFound: videos.length,
  };
}

/* ─── Fetch helpers ────────────────────────────────────────────────────── */

async function post<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(body),
  });

  const json = await res.json();

  if (!res.ok || json.success === false) {
    throw new ApiError(
      json.error?.message ?? `Request failed (${res.status})`,
      json.error?.code ?? 'UNKNOWN',
      res.status,
    );
  }

  return json;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });

  if (!res.ok) {
    throw new ApiError(`Request failed (${res.status})`, 'FETCH_ERROR', res.status);
  }

  return res.json();
}

/* ─── Public API ───────────────────────────────────────────────────────── */

export async function scrapeVideos(query: string, days: DayFilter): Promise<VideoResult[]> {
  const res = await fetch('/api/scrape', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, days }),
  });

  const json = await res.json();

  if (!res.ok || json.success === false) {
    throw new ApiError(
      json.error?.message ?? `Scrape failed (${res.status})`,
      json.error?.code ?? 'UNKNOWN',
      res.status,
    );
  }

  return ((json as { data: RawScrapeRow[] }).data ?? []).map(mapScrapeToVideoResult);
}

export async function analyzeVideo(video: VideoResult): Promise<VideoAnalysis> {
  const raw = lastScrapeRows.get(video.id);

  const [analysisJson, comments] = await Promise.all([
    post<{ success: true; data: RawAnalysis }>('/functions/v1/analyze-video', {
      scrape_id: video.id,
      creator_name: video.creatorName,
      view_count: video.viewCount,
      engagement_rate: video.engagementRate,
      caption_text: video.description,
      video_url: raw?.video_url ?? '',
      posted_at: video.postedAt.toISOString(),
      creator_handle: video.handle.replace('@', ''),
    }),
    fetchComments(video.id),
  ]);

  return mapAnalysisToVideoAnalysis(video.id, analysisJson.data, comments);
}

export async function fetchComments(scrapeId: string): Promise<Comment[]> {
  try {
    const rows = await get<RawComment[]>(
      `/rest/v1/video_comments?scrape_id=eq.${scrapeId}&order=likes.desc&limit=20`,
    );

    return rows.map((r) => ({
      id: r.id,
      username: r.username
        ? r.username.startsWith('@')
          ? r.username
          : `@${r.username}`
        : '@unknown',
      text: r.comment_text ?? '',
      likes: r.likes,
    }));
  } catch {
    // Comments are non-critical — return empty array on failure
    return [];
  }
}
