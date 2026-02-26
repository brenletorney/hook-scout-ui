'use client';

// app/(app)/content-plan/page.tsx

import { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Loader2 } from 'lucide-react';
import ContentCard, { type ContentItem, type ContentStatus } from '@/app/components/ContentCard';

// ---------------------------------------------------------------------------
// Types & constants
// ---------------------------------------------------------------------------

type PlanStatus = 'empty' | 'generating' | 'ready';

interface DayColumn {
  key: string;
  label: string;
  shortLabel: string;
}

const WEEK_DAYS: DayColumn[] = [
  { key: 'Mon', label: 'Monday', shortLabel: 'Mon' },
  { key: 'Tue', label: 'Tuesday', shortLabel: 'Tue' },
  { key: 'Wed', label: 'Wednesday', shortLabel: 'Wed' },
  { key: 'Thu', label: 'Thursday', shortLabel: 'Thu' },
  { key: 'Fri', label: 'Friday', shortLabel: 'Fri' },
  { key: 'Sat', label: 'Saturday', shortLabel: 'Sat' },
  { key: 'Sun', label: 'Sunday', shortLabel: 'Sun' },
];

// ---------------------------------------------------------------------------
// Mock plan data
// ---------------------------------------------------------------------------

const MOCK_PLAN: ContentItem[] = [
  {
    id: 'cp-1',
    title: 'Morning routine that actually works (no alarm needed)',
    format: 'POV',
    inspirationCreator: 'charlidamelio',
    status: 'scripted',
    day: 'Mon',
    hookScript:
      'POV: you stopped fighting your morning and started working with it.\n\n[Hold on alarm clock, let it ring, then calmly turn it off and smile]',
    bodyScript:
      '1. No phone for the first 10 minutes — just water and natural light.\n2. 5-minute body scan — feel what your body actually needs.\n3. One non-negotiable: 10 minutes of movement. Doesn\'t have to be a workout.\n4. Eat something — literally anything — before caffeine.\n\n[Show each step with smooth transitions, trending audio underneath]',
    ctaScript:
      '"What\'s the ONE thing you do every morning that changed everything? Drop it below — I\'m building a list."',
    caption:
      'Your morning doesn\'t have to be perfect to be powerful. 🌅 This 4-step routine took me from hitting snooze 6 times to actually looking forward to waking up. Save this for tomorrow morning.',
    hashtags: ['morningroutine', 'morningmotivation', 'productivitytips', 'wellness', 'selfcare', 'routinetok'],
    filmingNotes:
      'Film in bedroom, natural morning light. Slow zoom on alarm clock. Keep aesthetic warm — cream/beige tones. Ring light off, use window light only.',
  },
  {
    id: 'cp-2',
    title: '5 foods dietitians eat every single day',
    format: 'Tutorial',
    inspirationCreator: 'nutritionbykylie',
    status: 'idea',
    day: 'Tue',
    hookScript:
      'If you asked 10 registered dietitians what they eat daily, here\'s what the data actually shows.\n\n[Start mid-action: opening fridge, speaking directly to camera]',
    bodyScript:
      'Number 5: Greek yogurt — protein + probiotics, impossible to beat the ratio.\nNumber 4: Leafy greens — not for the taste, for the micronutrients nothing else touches.\nNumber 3: Berries — frozen is fine, actually preferred. More antioxidants post-freeze.\nNumber 2: Eggs — complete protein, every essential amino acid, fast to prep.\nNumber 1: [PAUSE] Dark chocolate. Not a cheat. A daily non-negotiable.\n\n[Each reveal gets a quick graphic overlay with the stat]',
    ctaScript:
      '"Save this — screenshot the list — and tell me which one surprises you most in the comments."',
    caption:
      'No diet talk. No restriction. Just 5 foods that show up in almost every dietitian\'s actual day. #5 will surprise you.',
    hashtags: ['nutrition', 'healthyfood', 'dietitian', 'whatieatinaday', 'healthtok', 'foodtok', 'wellness'],
    filmingNotes:
      'Kitchen setting. Good overhead lighting. Use a cutting board as prop surface for food reveals. Flat-lay shots for each food item.',
  },
  {
    id: 'cp-3',
    title: 'I tested every productivity hack so you don\'t have to',
    format: 'Trending',
    inspirationCreator: 'alexearmstrong',
    status: 'filmed',
    day: 'Tue',
    hookScript:
      'I spent 30 days testing every "life-changing" productivity hack on this app. Here\'s my brutally honest ranking.\n\n[Smash cut from desk chaos to clean desk — same room, instant transformation]',
    bodyScript:
      'F tier: "Wake up at 5am" — only works if it matches your chronotype. Forced misery otherwise.\nD tier: Cold showers — purely psychological, zero productivity science.\nC tier: Pomodoro — decent but rigid. Real deep work doesn\'t reset on a timer.\nB tier: Time blocking — works, but requires a specific personality type to maintain.\nA tier: Single-tasking — the most underrated, most resisted, most effective thing you can do.\nS tier: The 2-minute rule — if it takes under 2 minutes, do it now. Game-changer, no asterisks.\n\n[Screen recording of calendar while narrating time blocking section]',
    ctaScript:
      '"What productivity hack actually works for you? I\'m compiling a Part 2 — your response determines what I test next."',
    caption:
      'Saved you 30 days of productivity experiments. You\'re welcome. The S-tier one is so simple it\'s embarrassing.',
    hashtags: ['productivity', 'productivityhacks', 'studytok', 'worksmarter', 'selfimprovement', 'lifehacks'],
    filmingNotes:
      'Talking head on clean background. Tier list graphic pre-made in Canva — drop in as screen recording overlay. Quick cut pace, keep clips under 3 seconds each.',
  },
  {
    id: 'cp-4',
    title: 'The workout split that actually builds strength (not just soreness)',
    format: 'Tutorial',
    inspirationCreator: 'fitnesswithsoph',
    status: 'idea',
    day: 'Wed',
    hookScript:
      'If your workouts are leaving you sore but not stronger, this is why — and here\'s the split that fixes it.\n\n[Open mid-rep, pause, look at camera]',
    bodyScript:
      'The problem: most people optimize for soreness, not progressive overload.\nThe fix: a push/pull/legs split with 2 key modifications.\n\nModification 1: Track your lifts. Every. Single. Session. No tracking = no proof of progress.\nModification 2: Deload every 4th week. Non-negotiable. That\'s when strength actually consolidates.\n\nSample week:\nMon: Push (chest, shoulders, triceps)\nTue: Pull (back, biceps)\nWed: Legs + core\nThu: Rest\nFri: Push\nSat: Pull\nSun: Legs or active recovery\n\n[Overlay simple graphic of the weekly split]',
    ctaScript:
      '"Follow for the full breakdown of each day\'s specific exercises — I\'m posting them this week."',
    caption:
      'Soreness is not a measure of a good workout. Progression is. Here\'s the split I use and coach. Save it.',
    hashtags: ['workout', 'strengthtraining', 'gymtok', 'fitnesstok', 'workoutsplit', 'lifting', 'gym'],
    filmingNotes:
      'Film in gym during off-peak hours. Good lighting near windows. Show actual weights being used — don\'t fake the numbers.',
  },
  {
    id: 'cp-5',
    title: 'I built a real app with AI in a weekend — here\'s the truth',
    format: 'Story',
    inspirationCreator: 'techwithtim',
    status: 'scripted',
    day: 'Thu',
    hookScript:
      'I gave myself one weekend, an AI coding assistant, and a single rule: ship something real by Sunday night. Here\'s what actually happened.\n\n[Screen recording: blank project file, timestamp 11:47pm Friday]',
    bodyScript:
      'Hour 1-3: Fighting the AI. It wrote beautiful code that didn\'t connect to anything.\nHour 4-6: Realized I was prompting wrong. Specificity matters more than I thought.\nHour 7: First working feature. Dopamine hit was insane.\nHour 8-14: The AI plateau. It couldn\'t debug its own errors well. I had to understand the code.\nHour 15-20: Rewrote 40% of what the AI wrote. Turns out: AI is a speed multiplier, not a replacement.\nHour 21-24: Ship. App is live. It works. It\'s rough. I\'m proud.\n\nThe truth: AI made me 3x faster but required me to be 2x smarter about what I was building.\n\n[Screen recordings throughout — real-time timestamps visible]',
    ctaScript:
      '"Link to the app and the full build log are in my bio. What should I build next weekend?"',
    caption:
      'One weekend. One rule. Here\'s the brutally honest story of what it actually takes to build with AI. The part no one talks about is hour 8-14.',
    hashtags: ['buildinpublic', 'coding', 'ai', 'tecktok', 'developer', 'programming', 'aitools', 'indiedev'],
    filmingNotes:
      'Talking head + screen recording split. Keep actual screen recordings from the build — authenticity matters here. Subtitle the whole video, technical audience.',
  },
  {
    id: 'cp-6',
    title: 'The gym aesthetic that doesn\'t need a huge budget',
    format: 'GRWM',
    inspirationCreator: 'fitnesswithsoph',
    status: 'idea',
    day: 'Sat',
    hookScript:
      'Get ready with me for the gym — but I\'m going to tell you exactly how to nail this look for under $80 total.\n\n[Open doing makeup/getting dressed, looking in mirror]',
    bodyScript:
      'The foundation: one good sports bra, one good pair of leggings. That\'s it. Don\'t overbuy basics.\nThe bra rule: test it by doing 10 jumping jacks before you buy. Non-negotiable.\nLegging rule: squat test in the fitting room. If you can\'t, they\'re out.\n\nMy current setup: [specific items + prices]\n- Leggings: [Brand] — $38\n- Sports bra: [Brand] — $28\n- Shoes: Adidas Ultraboost (got them on sale, $70 down from $180)\n\nTotal look: $136. The leggings and bra are under $80 though.\n\nWhat elevates it: white gym bag, water bottle that doesn\'t sweat, a good playlist visible on your phone.\n\n[Show each item as it\'s mentioned — close ups, show movement test]',
    ctaScript:
      '"All linked in my bio. Tell me your gym budget and I\'ll tell you where to start."',
    caption:
      'Gym style doesn\'t need to be expensive. It needs to function first, look good second. Here\'s my honest budget breakdown.',
    hashtags: ['grwm', 'gymoutfit', 'fitnessfashion', 'gymstyle', 'workoutoutfit', 'gymaesthetic', 'fitgirl'],
    filmingNotes:
      'Ring light setup, bedroom/bathroom mirror. Clean background. Good audio — no fan noise. Film items on flat surface for close-up shots.',
  },
  {
    id: 'cp-7',
    title: 'What 6 months of consistent posting actually did to my account',
    format: 'Story',
    inspirationCreator: 'alexearmstrong',
    status: 'posted',
    day: 'Sun',
    hookScript:
      '6 months ago: 847 followers, 12 average views. Today: [YOUR CURRENT NUMBERS]. Here\'s every honest thing I learned.\n\n[Side by side: old analytics screenshot vs current]',
    bodyScript:
      'Month 1: Nothing happened. I almost quit. The algorithm doesn\'t reward new accounts immediately — that\'s just the truth.\nMonth 2: First video over 10k views. I tried to replicate it exactly and failed every time.\nMonth 3: Figured out my niche wasn\'t what I thought it was. Pivoted. Felt scary. Was right.\nMonth 4: Hit 10k followers. The platform changed how it distributed my content immediately.\nMonth 5: Consistency compounded. My average view count doubled without changing anything.\nMonth 6: First brand deal inquiry. First viral video (400k+ views). First month I felt like this was real.\n\nWhat actually mattered:\n1. Posting when I said I would, even when I didn\'t want to\n2. Watching every comment for signals\n3. Never chasing trends I didn\'t believe in\n\n[Analytics screenshots throughout. Real numbers, no hiding]',
    ctaScript:
      '"If you\'re in month 1-2 and want to quit — don\'t. Reply to this with where you\'re at and I\'ll tell you what to focus on."',
    caption:
      '6 months of real data. The stuff they don\'t put in the "how to go viral" videos. If you\'re building a creator business, save this.',
    hashtags: ['creatortips', 'tiktokgrowth', 'contentcreator', 'socialmediatips', 'buildingmybrand', 'creatoreconomy'],
    filmingNotes:
      'Talking head, conversational. Show real analytics screenshots — don\'t blur numbers. This video needs authenticity over aesthetics. Natural lighting, clean background.',
  },
];

// ---------------------------------------------------------------------------
// Week navigation helpers
// ---------------------------------------------------------------------------

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function getWeekStart(offsetWeeks: number): Date {
  const today = new Date('2026-02-26'); // Anchored to current date
  const dayOfWeek = today.getDay(); // 0=Sun, 1=Mon...
  const daysToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(today);
  monday.setDate(today.getDate() + daysToMon + offsetWeeks * 7);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function formatWeekLabel(monday: Date): string {
  const sunday = new Date(monday.getTime() + 6 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `${fmt(monday)} – ${fmt(sunday)}`;
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ContentPlanPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [planStatus, setPlanStatus] = useState<PlanStatus>('empty');
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);

  const weekStart = getWeekStart(weekOffset);
  const weekLabel = formatWeekLabel(weekStart);

  function handleGeneratePlan() {
    setPlanStatus('generating');
    // Simulate async generation
    setTimeout(() => {
      setContentItems(MOCK_PLAN);
      setPlanStatus('ready');
    }, 1800);
  }

  const handleStatusChange = useCallback((id: string, status: ContentStatus) => {
    setContentItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }, []);

  const itemsByDay = useCallback(
    (day: string) => contentItems.filter((item) => item.day === day),
    [contentItems]
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Content Plan</h1>
            <div className="flex items-center gap-2 mt-1.5">
              <StatusPill status={planStatus} />
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={handleGeneratePlan}
            disabled={planStatus === 'generating'}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-500 hover:to-rose-400 shadow-lg shadow-pink-500/20 hover:shadow-pink-500/30 active:scale-[0.98] self-start sm:self-auto"
          >
            {planStatus === 'generating' ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={15} />
                Generate Plan
              </>
            )}
          </button>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => setWeekOffset((w) => w - 1)}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-150"
            aria-label="Previous week"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-medium text-zinc-300 min-w-[200px] text-center tabular-nums">
            {weekLabel}
          </span>
          <button
            onClick={() => setWeekOffset((w) => w + 1)}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-150"
            aria-label="Next week"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="overflow-x-auto -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          {/* Desktop: 7-col grid | Tablet: horizontal scroll | Mobile: stacked */}
          <div className="min-w-[700px] lg:min-w-0 grid grid-cols-7 gap-3 lg:gap-4">
            {WEEK_DAYS.map((day) => {
              const items = itemsByDay(day.key);
              return (
                <div key={day.key} className="flex flex-col gap-2">
                  {/* Day header */}
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-800/60">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                      {day.shortLabel}
                    </span>
                    {items.length > 0 && (
                      <span className="text-[10px] font-medium text-zinc-600 bg-zinc-900 rounded-full px-1.5 py-0.5">
                        {items.length}
                      </span>
                    )}
                  </div>

                  {/* Content cards */}
                  <div className="flex flex-col gap-2">
                    {items.map((item) => (
                      <ContentCard
                        key={item.id}
                        item={item}
                        onStatusChange={handleStatusChange}
                      />
                    ))}
                  </div>

                  {/* Empty day placeholder */}
                  {items.length === 0 && planStatus === 'ready' && (
                    <div className="h-16 rounded-xl border border-dashed border-zinc-800 flex items-center justify-center">
                      <span className="text-[10px] text-zinc-700">Rest day</span>
                    </div>
                  )}

                  {planStatus === 'empty' && (
                    <div className="h-20 rounded-xl border border-dashed border-zinc-900 flex items-center justify-center">
                      <span className="text-[10px] text-zinc-800">—</span>
                    </div>
                  )}

                  {planStatus === 'generating' && (
                    <div className="h-20 rounded-xl border border-dashed border-zinc-800 flex items-center justify-center animate-pulse">
                      <span className="text-[10px] text-zinc-700">Generating...</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile stacked layout fallback note — actual mobile handled by the horizontal scroll + min-width above */}
        {/* On very small screens the horizontal scroll kicks in at the container level */}

      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Status pill
// ---------------------------------------------------------------------------

function StatusPill({ status }: { status: PlanStatus }) {
  if (status === 'empty') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-full px-2.5 py-1">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
        No plan yet
      </span>
    );
  }
  if (status === 'generating') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-yellow-400 bg-yellow-950/40 border border-yellow-800/40 rounded-full px-2.5 py-1">
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
        Generating...
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 rounded-full px-2.5 py-1">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      Ready
    </span>
  );
}
