# Hook Scout — Backend Patterns Reference

## Apify Polling Pattern

All three edge functions that call Apify use the same async polling loop:

```ts
// 1. Start run
const runRes = await fetch(`https://api.apify.com/v2/acts/GdWCkxBtKWOsKjdch/runs?token=${token}`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(input),
});
const runId = (await runRes.json()).data.id;

// 2. Poll with deadline
const deadline = Date.now() + 120_000;
while (Date.now() < deadline) {
  const statusBody = await fetch(`...runs/${runId}?token=${token}`).then(r => r.json());
  const status = statusBody.data.status;
  if (status === "SUCCEEDED") {
    const items = await fetch(`...datasets/${datasetId}/items?...`).then(r => r.json());
    return items;
  }
  if (["FAILED","ABORTED","TIMED-OUT"].includes(status)) throw new Error(status);
  await new Promise(r => setTimeout(r, 3_000));
}
throw new Error("Apify run timed out");
```

Timeouts: 120s for video scrapes, 90s for comment scrapes.

## Gemini JSON Extraction Pattern

Gemini often wraps JSON in markdown code fences. Always strip them before parsing:

```ts
function extractJson(raw: string): T {
  const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonStr = fenceMatch ? fenceMatch[1] : raw;
  const start = jsonStr.indexOf("{"); // or "[" for arrays
  const end = jsonStr.lastIndexOf("}"); // or "]"
  return JSON.parse(jsonStr.slice(start, end + 1));
}
```

## Gemini Error Handling Pattern

```ts
if (res.status === 429) → return 429 with Retry-After: 30 header
if (res.status === 402) → return 402 CREDITS_EXHAUSTED
if (!res.ok)            → return 502 GATEWAY_ERROR
```

Always re-surface these as the same status code to the client so the frontend can handle them uniformly.

## Cache Strategy

| Function              | Cache window | Cache key                   | Table          |
|-----------------------|--------------|-----------------------------|----------------|
| tiktok-scraper        | 48 hours     | hashtag_or_username         | scrapes        |
| analyze-video         | Forever      | scrape_id                   | analyses       |
| analyze-video         | Forever      | scrape_id                   | video_comments |
| generate-weekly-plan  | 30 days      | hashtag_or_username (handle)| scrapes        |

## Security Rules

- `inspiration_creator` in generated content_items must always be validated against
  `user_settings.inspiration_accounts` before DB insert. This prevents prompt injection.
- Always strip `@` prefix and lowercase before comparison.
- `day_of_week` must be 0-6; reject invalid values silently (filter, not crash).

## Supabase Client Initialization (Edge Functions)

```ts
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")! // bypasses RLS — needed for edge functions
);
```

## Apify Input Shapes

Scraping by username:
```json
{ "profiles": ["handle_without_at"], "resultsPerPage": 30 }
```

Scraping by hashtag:
```json
{ "hashtags": ["hashtag_without_hash"], "resultsPerPage": 30 }
```

Scraping comments:
```json
{ "postURLs": ["https://..."], "commentsMode": true, "maxComments": 50 }
```

## Field Mapping: Apify → scrapes Table

```
authorMeta.name      → creator_name
authorMeta.nickName  → creator_handle
videoUrl             → video_url
covers.default       → thumbnail_url
text                 → caption_text
playCount            → view_count
diggCount            → like_count
commentCount         → comment_count
shareCount           → share_count
createTime (unix s)  → posted_at (ISO)
((likes+comments+shares)/views)*100 → engagement_rate
```
