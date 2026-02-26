# Hook Scout Backend Engineer — Agent Memory

## Project Structure

Two repos under `/Users/brennahletorney/Desktop/Hook scout/`:
- `scout-hook-ui/scout-hook-ui/` — Next.js frontend (App Router)
- `hook-scout-api/` — Supabase backend (migrations + Deno edge functions)

## Database Schema (hook-scout-api)

Migration: `hook-scout-api/supabase/migrations/001_initial_schema.sql`

7 tables:
- `scrapes` — raw TikTok video data from Apify (source of truth)
- `analyses` — Gemini analysis JSON keyed to a scrape (jsonb)
- `video_comments` — top 50 comments per video, keyed to a scrape
- `content_plans` — weekly plan container; status: generating|ready|error
- `content_items` — individual post ideas; day_of_week 0=Mon 6=Sun; status: idea|scripted|filmed|posted
- `user_settings` — single-tenant; first row = current user
- `shop_products` — TikTok Shop products per niche

All PKs use `gen_random_uuid()`. All tables have `created_at`. `user_settings` has `updated_at` auto-managed via trigger.

## Edge Functions (Deno, Supabase Edge Runtime)

All functions live in `hook-scout-api/supabase/functions/`.
All use `https://deno.land/std@0.168.0/http/server.ts` and `https://esm.sh/@supabase/supabase-js@2`.

### tiktok-scraper
- Input: `{ query: string, days?: number }`
- 48-hour cache check on `scrapes` by `hashtag_or_username`
- Apify actor: `GdWCkxBtKWOsKjdch` — polls run via status endpoint, fetches dataset
- @ prefix → profiles input; # prefix → hashtags input
- Engagement rate: `((likes + comments + shares) / views) * 100`
- Returns 201 on fresh insert, 200 on cache hit

### analyze-video
- Input: full scrape fields + optional niche/content_style
- Checks `analyses` table first (avoids double-billing Gemini)
- Checks `video_comments` cache before calling Apify
- Virality score: `view_count / days_since_posted`
- Gemini gateway: `https://ai.gateway.lovable.dev/v1/chat/completions`
- Model: `google/gemini-2.5-flash-preview`
- Handles 429 with `Retry-After: 30` header; handles 402 (credits)
- Saves to `analyses` table; returns analysis even if DB save fails

### generate-weekly-plan
- Input: `{ week_start: string }` (YYYY-MM-DD)
- Loads `user_settings` first row (single-tenant)
- Per-account 30-day scrape cache; Apify on miss
- Deletes existing plan for week before creating new one (idempotent)
- Creates plan with status `generating`, updates to `ready` or `error`
- Security: validates `inspiration_creator` against `user_settings.inspiration_accounts` allowlist
- Sanitizes all Gemini output fields before DB insert

## Environment Variables Required

```
APIFY_TOKEN                — Apify API key
LOVABLE_AI_KEY             — Lovable AI gateway key (Gemini access)
SUPABASE_URL               — Supabase project URL
SUPABASE_SERVICE_ROLE_KEY  — Service role key (bypasses RLS)
```

## API Response Shape (all functions)

```ts
// Success
{ success: true, data: ..., source?: "cache"|"apify"|"gemini" }
// Error
{ success: false, error: { code: string, message: string } }
```

## Key Patterns

- CORS preflight: always handle OPTIONS → 204
- Env vars validated at request time, return 500 CONFIGURATION_ERROR on missing
- All Apify runs use async polling (not sync wait) with 120s timeout
- JSON extraction from Gemini strips markdown fences before parsing
- Non-fatal errors (comment fetch, cache miss) are logged and bypassed, not thrown
- Plan status always updated to "error" if generation fails mid-flight
- See `patterns.md` for detailed notes on Apify polling and Gemini JSON extraction
