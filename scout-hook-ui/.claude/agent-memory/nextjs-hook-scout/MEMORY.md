# Hook Scout / Creator Radar — Agent Memory

## Project Stack
- Next.js 16, React 19, TypeScript strict, Tailwind CSS 4
- `lucide-react` v0.575.0 — use imports, not inline SVGs
- No external UI library — fully custom design system
- `@/*` alias maps to project root (`"./*"`) — e.g. `@/types` = `types/index.ts`
- `lib/utils.ts` exists with `cn()` (simple join, NOT clsx), `formatCount()`, `formatRelativeTime()`
- App name: **Creator Radar** (TikTok research + content planning)

## App Directory Structure (confirmed — updated 2026-02-26)
```
app/
  layout.tsx              — root layout, Geist font, bg-[#0a0a0a]
  globals.css             — @import "tailwindcss", CSS vars, custom keyframes
  page.tsx                — landing page (server component)
  (app)/
    layout.tsx            — AppSidebar + main scroll container (flex h-screen overflow-hidden)
    dashboard/page.tsx    — 'use client', search flow, modal open/close orchestration
    research/page.tsx     — 'use client', saved analyses library, uses VideoResult/VideoAnalysis + AnalysisModal
    content-plan/page.tsx — 'use client', weekly calendar, ContentCard, week offset navigation
    settings/page.tsx     — 'use client', creator profile form with TagInput, Select components
  components/
    AppSidebar.tsx        — 'use client', collapsible 240px/60px, usePathname active state, ChevronLeft toggle
    SearchBar.tsx         — 'use client', forwardRef, rotating placeholders (3s interval), days dropdown, gradient submit
    StatsBar.tsx          — 'use client', 4 stat cards, count-up animation via rAF (ease-out cubic)
    ResultCard.tsx        — 'use client', video card, engagement badge (green/yellow/red), virality glow-pulse
    DashboardOverview.tsx — 'use client' (receives fn props), overview landing state, quick start guide
    NicheBadge.tsx        — 'use client', extracted from DashboardOverview for fn prop boundary
    AnalysisModal.tsx     — 'use client'. Props: { video: VideoResult, analysis: VideoAnalysis, onClose, onAddToPlan? }
                            Tabs: Synthesis (hook score, tactics, loops, pain points) / Comments / Brief (5 sections + copy btn)
    ContentCard.tsx       — 'use client', content plan card + inline modal, ContentStatus/ContentFormat types
lib/
  utils.ts                — cn() (NOT clsx, plain join), formatCount(), formatRelativeTime()
  mock-data.ts            — MOCK_RESULTS (6), MOCK_ANALYSIS, MOCK_STATS, MOCK_OVERVIEW_STATS, MOCK_RECENT_ACTIVITY, TRENDING_NICHES
types/
  index.ts                — VideoResult, VideoAnalysis, Comment, HookAnalysis, DashboardStats, OverviewStats, RecentActivity, DayFilter
```

## Server/Client Boundary — Critical Rule
- Any component receiving a function prop (onClick callbacks, handlers) MUST be `'use client'`
- `DashboardOverview` is `'use client'` because it receives `onNicheClick: (niche: string) => void`
- When a "server component" is imported from a client component, it runs client-side anyway — but declaring it `'use client'` avoids prop-serialization errors
- `(app)/layout.tsx` is a server component — AppSidebar is client, but layout itself needs no directives

## globals.css — Keyframe Names
- `.count-up` — fade+translateY entrance for stats
- `.glow-pulse` — pink box-shadow pulse for high-virality badges
- `.modal-backdrop` — opacity fade for modal overlay
- `.modal-panel` — scale+translateY entrance for modal panel
- `.sidebar-transition` — width transition for AppSidebar collapse

## Key Type Contracts (types/index.ts)
- `VideoResult` — id, creatorName, handle, viewCount, engagementRate, viralityScore, postedAt (Date), thumbnailGradient, description, likeCount, commentCount, shareCount
- `VideoAnalysis` — videoId, hookAnalysis { score, text, type }, retentionTactics[], rewardLoops[], viralityReason, painPoints[], audienceQuestions[], comments[], brief { concept, hookScript, bodyScript, ctaScript, filmingNotes }
- `ContentItem` (app/components/ContentCard.tsx) — id, title, format (ContentFormat), inspirationCreator, status (ContentStatus), day (Mon/Tue/etc), hookScript, bodyScript, ctaScript, caption, hashtags[], filmingNotes

## Routing (Nav Items)
- /dashboard, /research, /content-plan, /settings — all under (app) route group

## Design Tokens
- Background: `bg-[#0a0a0a]` (page root), `bg-zinc-900` (cards), `bg-zinc-950` (modals/overlays)
- Border: `border-zinc-800` default, `border-pink-500/40` on card hover, `border-zinc-700` inputs
- Primary gradient: `from-pink-500 to-purple-600` (landing/hero CTAs), `from-pink-600 to-rose-500` (app action buttons)
- Accent text: `text-pink-400`, `text-purple-400`, `text-orange-400`
- Body text: `text-zinc-400`
- Muted/label text: `text-zinc-500`, `text-zinc-600`
- Section labels: `text-xs font-semibold text-zinc-400 uppercase tracking-widest`
- Glow: `shadow-pink-500/25`, `ring-1 ring-pink-500/20`, `blur-[120px]`
- Rounded: `rounded-2xl` cards, `rounded-xl` inputs/buttons, `rounded-full` pills
- Focus: `focus:border-pink-500/60 focus:ring-1 focus:ring-pink-500/30`

## CTA Button Patterns
- Primary: `h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:brightness-110`
- Outlined: `h-12 rounded-full border border-zinc-700 bg-transparent px-8 text-sm font-semibold text-zinc-300 hover:border-zinc-500 hover:text-white`
- Ghost (hero): `border border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/30 hover:bg-white/10`

## Section Patterns
- Sections are full-width with `max-w-7xl mx-auto px-6` inner containers
- Section glow: `absolute rounded-full bg-pink-600/10 blur-[120px]` or `bg-purple-600/5 blur-[140px]`
- Section divider: `h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent`
- Sub-section labels: `text-[11px] font-medium uppercase tracking-widest text-zinc-600` flanked by `h-px flex-1 bg-zinc-800`

## Blur/Lock Overlay Pattern
- Blurred content: `select-none blur-sm pointer-events-none` on inner div
- Overlay: `absolute inset-0 flex flex-col items-center justify-center gap-5 bg-gradient-to-t from-zinc-950/95 via-zinc-950/80 to-zinc-950/40 backdrop-blur-[2px]`
- Lock icon container: `h-14 w-14 rounded-2xl border border-pink-500/30 bg-pink-500/10 text-pink-400 ring-1 ring-pink-500/20`

## Mock/Decorative UI Pattern
- Non-interactive buttons use `type="button" aria-disabled="true" tabIndex={-1} cursor-default select-none`
- Skeleton lines: `h-2.5 w-full rounded-full bg-zinc-800`
- Thumbnail placeholder: `aspect-[9/16] bg-zinc-800 rounded-lg`

## Component Patterns (app pages)
- **Modals**: `fixed inset-0 z-50`, `bg-black/80 backdrop-blur-sm` backdrop, `bg-zinc-950 border border-zinc-800 rounded-2xl` panel, sticky header + footer, `max-h-[90vh] overflow-y-auto`
- **Tag inputs**: controlled string[] state, Enter to add (strip leading @/#), Backspace on empty removes last, X per tag, pink pill `bg-pink-950/50 text-pink-300 border border-pink-800/40 rounded-full`
- **Status badges**: idea=zinc-700, scripted=blue-900, filmed=yellow-900, posted=emerald-900
- **Generate/save buttons**: `bg-gradient-to-r from-pink-600 to-rose-500 shadow-lg shadow-pink-500/20`
- **Native selects**: `appearance-none` + absolute `<ChevronDown>` icon overlay
- **Week navigation**: integer offset state, derive week label from Date math
- **cn() note**: NOT clsx. It's `inputs.filter(Boolean).join(' ')`. For complex conditionals use template literals or ternary directly in className.

## Badge/Pill Pattern
- `inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-400`
- Pink variant: `border-pink-500/20 bg-pink-500/10 text-pink-400`
- Purple variant: `border-purple-500/20 bg-purple-500/10 text-purple-400`
