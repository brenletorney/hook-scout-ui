// app/api/scrape/route.ts — Apify TikTok scraping proxy
// Keeps APIFY_TOKEN server-side, returns data in RawScrapeRow shape

import { NextRequest, NextResponse } from 'next/server';

const APIFY_TOKEN = process.env.APIFY_TOKEN ?? '';
const ACTOR_ID = 'GdWCkxBtKWOsKjdch'; // clockworks/tiktok-scraper
const POLL_INTERVAL_MS = 3_000;
const POLL_TIMEOUT_MS = 120_000;

interface ApifyItem {
  id?: string;
  authorMeta?: {
    name?: string;
    nickName?: string;
    id?: string;
  };
  webVideoUrl?: string;
  videoUrl?: string;
  covers?: { default?: string; origin?: string };
  text?: string;
  playCount?: number;
  diggCount?: number;
  commentCount?: number;
  shareCount?: number;
  createTime?: number;
  createTimeISO?: string;
}

export async function POST(req: NextRequest) {
  if (!APIFY_TOKEN) {
    return NextResponse.json(
      { success: false, error: { message: 'APIFY_TOKEN is not configured. Add it to .env.local and restart the dev server.', code: 'NO_TOKEN' } },
      { status: 500 },
    );
  }

  let body: { query?: string; days?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: { message: 'Invalid request body', code: 'BAD_REQUEST' } },
      { status: 400 },
    );
  }

  const { query, days = 30 } = body;
  if (!query || typeof query !== 'string') {
    return NextResponse.json(
      { success: false, error: { message: 'Missing or invalid "query" field', code: 'BAD_REQUEST' } },
      { status: 400 },
    );
  }

  // Build Apify actor input
  const isUsername = query.startsWith('@');
  const actorInput = isUsername
    ? {
        profiles: [query.replace('@', '')],
        resultsPerPage: 20,
        shouldDownloadVideos: false,
        shouldDownloadCovers: false,
      }
    : {
        hashtags: [query.replace('#', '')],
        resultsPerPage: 20,
        shouldDownloadVideos: false,
        shouldDownloadCovers: false,
      };

  try {
    // Start the actor run
    const startRes = await fetch(
      `https://api.apify.com/v2/acts/${ACTOR_ID}/runs?token=${APIFY_TOKEN}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(actorInput),
      },
    );

    if (!startRes.ok) {
      const errText = await startRes.text();
      return NextResponse.json(
        { success: false, error: { message: `Apify start failed (${startRes.status}): ${errText}`, code: 'APIFY_START_FAILED' } },
        { status: 502 },
      );
    }

    const startData = await startRes.json();
    const runId: string = startData.data?.id;
    if (!runId) {
      return NextResponse.json(
        { success: false, error: { message: 'No run ID returned from Apify', code: 'APIFY_NO_RUN_ID' } },
        { status: 502 },
      );
    }

    // Poll until SUCCEEDED or timeout
    const deadline = Date.now() + POLL_TIMEOUT_MS;
    let status = '';

    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));

      const pollRes = await fetch(
        `https://api.apify.com/v2/actor-runs/${runId}?token=${APIFY_TOKEN}`,
      );
      if (!pollRes.ok) continue;

      const pollData = await pollRes.json();
      status = pollData.data?.status;

      if (status === 'SUCCEEDED') break;
      if (status === 'FAILED' || status === 'ABORTED' || status === 'TIMED-OUT') {
        return NextResponse.json(
          { success: false, error: { message: `Apify run ${status.toLowerCase()}`, code: 'APIFY_RUN_FAILED' } },
          { status: 502 },
        );
      }
    }

    if (status !== 'SUCCEEDED') {
      return NextResponse.json(
        { success: false, error: { message: 'Apify run timed out after 2 minutes', code: 'APIFY_TIMEOUT' } },
        { status: 504 },
      );
    }

    // Fetch dataset items
    const datasetRes = await fetch(
      `https://api.apify.com/v2/actor-runs/${runId}/dataset/items?token=${APIFY_TOKEN}`,
    );
    if (!datasetRes.ok) {
      return NextResponse.json(
        { success: false, error: { message: 'Failed to fetch Apify dataset', code: 'APIFY_DATASET_FAILED' } },
        { status: 502 },
      );
    }

    const items: ApifyItem[] = await datasetRes.json();

    // Filter by days window
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const now = new Date().toISOString();

    const rows = items
      .filter((item) => {
        if (!item.createTime) return true; // keep items without timestamp
        return item.createTime * 1000 >= cutoff;
      })
      .map((item) => {
        const views = item.playCount ?? 0;
        const likes = item.diggCount ?? 0;
        const comments = item.commentCount ?? 0;
        const shares = item.shareCount ?? 0;
        const total = likes + comments + shares;
        const engagementRate = views > 0 ? Math.round((total / views) * 1000) / 10 : 0;

        return {
          id: crypto.randomUUID(),
          hashtag_or_username: query,
          creator_name: item.authorMeta?.nickName ?? item.authorMeta?.name ?? null,
          creator_handle: item.authorMeta?.name ?? null,
          video_url: item.webVideoUrl ?? item.videoUrl ?? null,
          thumbnail_url: item.covers?.origin ?? item.covers?.default ?? null,
          caption_text: item.text ?? null,
          view_count: views,
          like_count: likes,
          comment_count: comments,
          share_count: shares,
          engagement_rate: engagementRate,
          posted_at: item.createTimeISO ?? (item.createTime ? new Date(item.createTime * 1000).toISOString() : null),
          scraped_at: now,
          created_at: now,
        };
      });

    return NextResponse.json({ success: true, data: rows });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error calling Apify';
    return NextResponse.json(
      { success: false, error: { message, code: 'APIFY_ERROR' } },
      { status: 502 },
    );
  }
}
