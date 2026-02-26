'use client';

// app/(app)/research/page.tsx

import { useState, useMemo } from 'react';
import { Search, BookOpen, Eye, Clock, Brain, X } from 'lucide-react';
import type { VideoResult, VideoAnalysis } from '@/types';
import AnalysisModal from '@/app/components/AnalysisModal';
import { formatCount } from '@/lib/utils';

/* ─── Types ─────────────────────────────────────────────────────────────── */

interface SavedAnalysis {
  id: string;
  video: VideoResult;
  analysis: VideoAnalysis;
  savedAt: string;
}

/* ─── Mock Data ─────────────────────────────────────────────────────────── */

const MOCK_SAVED: SavedAnalysis[] = [
  {
    id: 'sa-1',
    savedAt: '2026-02-26T10:00:00Z',
    video: {
      id: 'v1',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 45_900,
      engagementRate: 16.4,
      viralityScore: 92,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-rose-900 to-pink-950',
      description: 'Your life plot isn\'t fixed — here\'s how to rewrite it',
      likeCount: 7_200,
      commentCount: 310,
      shareCount: 480,
    },
    analysis: {
      videoId: 'v1',
      hookAnalysis: {
        score: 94,
        text: 'The hook uses a powerful \'reframe\' as a pattern interrupt, challenging the viewer\'s current reality. By suggesting that your life \'plot\' isn\'t fixed, it creates an immediate curiosity gap about how to actually initiate that change.',
        type: 'Reframe Hook',
      },
      retentionTactics: [
        'Retention is maintained through high-frequency cuts and a \'soft aesthetic\' delivery that contrasts with the heavy philosophical subject matter.',
        'The video uses short, punchy sentences that allow the viewer to internalize one thought before the next one hits.',
      ],
      rewardLoops: [
        'The viewer receives a psychological \'permission slip\' to start over.',
        'This emotional payoff shifts the viewer from a state of paralysis or victimhood into a state of agency, making them feel empowered and \'seen\'.',
      ],
      viralityReason:
        'It taps into the \'main character energy\' trend while addressing the universal feeling of burnout. The high engagement rate is driven by \'call-out culture\' — viewers tagging friends or commenting because the video mirrors their inner dialogue about wanting a fresh start.',
      painPoints: [
        'Feeling stuck in a life path they didn\'t choose',
        'Fear of starting over in their mid-20s/30s',
        'Comparison paralysis from social media',
      ],
      audienceQuestions: [
        'How do I actually start making changes?',
        'What if I\'m too old to pivot?',
        'How do you stay motivated after the initial excitement fades?',
      ],
      comments: [
        { id: 'c1', username: '@mindset.maya', text: 'I literally needed to hear this today. Screenshot saved.', likes: 2_400 },
        { id: 'c2', username: '@reset.rachel', text: 'The way this hit different at 2am when I\'m questioning everything', likes: 1_800, isVerified: true },
        { id: 'c3', username: '@growth.guru', text: 'This is the sign I was waiting for. Quitting my job tomorrow.', likes: 1_200 },
      ],
      brief: {
        concept: 'Film a soft-lit, direct-to-camera reframe that challenges a universally-held limiting belief. The tone should feel like a wise friend, not a motivational speaker.',
        hookScript: 'What if I told you the plot of your life isn\'t actually fixed? [pause] That the story you\'ve been telling yourself about who you are... you made it up.',
        bodyScript: 'Walk through the 3 signs that you\'re living someone else\'s story: (1) You dread Sunday nights (2) You explain your life with "I should be grateful" (3) Your 5-year plan was written by your parents.',
        ctaScript: 'If this hit — save it. Come back when you need the reminder. And follow for more plot twists.',
        filmingNotes: 'Warm, golden-hour lighting. Shoot at eye level, close crop on face. Speak slowly — let silence do the heavy lifting. No music, just voice.',
      },
    },
  },
  {
    id: 'sa-2',
    savedAt: '2026-02-26T10:00:00Z',
    video: {
      id: 'v2',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 103_200,
      engagementRate: 19.2,
      viralityScore: 95,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-amber-900 to-rose-950',
      description: 'The skincare routine that changed everything #skincare #glowup',
      likeCount: 19_200,
      commentCount: 880,
      shareCount: 1_200,
    },
    analysis: {
      videoId: 'v2',
      hookAnalysis: { score: 91, text: 'Personal transformation claim creates aspirational engagement.', type: 'Transformation Hook' },
      retentionTactics: ['Step-by-step product reveal builds anticipation.', 'Close-up texture shots create ASMR-like retention.'],
      rewardLoops: ['Viewers get a complete routine they can copy immediately.', 'Product recommendations feel personal, not sponsored.'],
      viralityReason: 'Skincare routines with visible results drive saves at 3x the niche average.',
      painPoints: ['Overwhelmed by product choices', 'Struggling with skin confidence'],
      audienceQuestions: ['What\'s your skin type?', 'Where do you buy these?'],
      comments: [
        { id: 'c1', username: '@glow.girl', text: 'ordered the serum immediately', likes: 3_100 },
        { id: 'c2', username: '@skincare.sam', text: 'my skin has never looked better since following this', likes: 2_400 },
        { id: 'c3', username: '@beauty.bytes', text: 'the way she explains each step > every dermatologist ever', likes: 1_900 },
      ],
      brief: {
        concept: 'Film a morning skincare routine with honest product opinions.',
        hookScript: 'This routine took my skin from a 4 to a 9. Here\'s every product.',
        bodyScript: 'Show each product, explain why, show application technique.',
        ctaScript: 'Save this and try it for 2 weeks. Come back and tell me the results.',
        filmingNotes: 'Natural bathroom light, close-up on product application, no filter.',
      },
    },
  },
  {
    id: 'sa-3',
    savedAt: '2026-02-26T10:00:00Z',
    video: {
      id: 'v3',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 100_800,
      engagementRate: 16.6,
      viralityScore: 90,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-slate-800 to-rose-950',
      description: 'How to stop people-pleasing and find your voice',
      likeCount: 16_100,
      commentCount: 620,
      shareCount: 890,
    },
    analysis: {
      videoId: 'v3',
      hookAnalysis: { score: 89, text: 'Direct address creates immediate personal connection.', type: 'Identity Hook' },
      retentionTactics: ['Vulnerability builds trust in the first 3 seconds.', 'Each point escalates in emotional intensity.'],
      rewardLoops: ['Viewer feels validated in their own experience.', 'Actionable advice provides immediate implementation reward.'],
      viralityReason: 'People-pleasing content resonates with the core TikTok demographic (18-34) who are actively deconstructing learned behaviors.',
      painPoints: ['Saying yes when they mean no', 'Losing identity in relationships'],
      audienceQuestions: ['How do I set boundaries without feeling guilty?', 'When did you start your healing journey?'],
      comments: [
        { id: 'c1', username: '@healing.hailey', text: 'tag someone who needs to hear this', likes: 2_800 },
        { id: 'c2', username: '@boundaries.babe', text: 'literally me every day at work', likes: 2_100 },
        { id: 'c3', username: '@growth.mindset', text: 'this made me cry on the bus', likes: 1_700 },
      ],
      brief: {
        concept: 'Address a universal pain point with gentle authority.',
        hookScript: 'If you\'re always the person who says yes — this is your intervention.',
        bodyScript: 'Name the 3 signs of chronic people-pleasing. For each, give the replacement behavior.',
        ctaScript: 'Share this with the person who always puts everyone else first. They need it.',
        filmingNotes: 'Casual setting, direct to camera, warm lighting.',
      },
    },
  },
  {
    id: 'sa-4',
    savedAt: '2026-02-26T08:00:00Z',
    video: {
      id: 'v4',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 78_400,
      engagementRate: 14.1,
      viralityScore: 86,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-zinc-800 to-rose-950',
      description: 'Things that annoy me as a content creator',
      likeCount: 10_800,
      commentCount: 490,
      shareCount: 650,
    },
    analysis: {
      videoId: 'v4',
      hookAnalysis: { score: 86, text: 'Relatable frustration hooks drive immediate engagement through shared experience.', type: 'Rant Hook' },
      retentionTactics: ['List format creates binge-watch anticipation.', 'Authentic frustration is more engaging than polished delivery.'],
      rewardLoops: ['Validation reward — viewer feels less alone in their frustrations.', 'Comment section becomes a community vent space.'],
      viralityReason: 'Creator-about-creating content performs well because the audience IS creators. Meta-commentary drives high comment rates.',
      painPoints: ['Algorithm frustration', 'Burnout from content schedule'],
      audienceQuestions: ['How do you stay consistent?', 'What keeps you going?'],
      comments: [
        { id: 'c1', username: '@creator.life', text: 'NUMBER 3 THOUGH 😭', likes: 1_900 },
        { id: 'c2', username: '@tired.tiktoker', text: 'why is this so accurate it hurts', likes: 1_500 },
        { id: 'c3', username: '@content.queen', text: 'the algorithm one sent me', likes: 1_100 },
      ],
      brief: {
        concept: 'Authentic rant about relatable creator frustrations.',
        hookScript: 'Things that annoy me as a content creator. And I know you feel the same.',
        bodyScript: 'List 5 frustrations, escalating from mild to spicy. React genuinely to each.',
        ctaScript: 'Drop your biggest creator pet peeve in the comments. I wanna know.',
        filmingNotes: 'Kitchen or casual setting. Handheld camera for raw energy.',
      },
    },
  },
  {
    id: 'sa-5',
    savedAt: '2026-02-26T08:00:00Z',
    video: {
      id: 'v5',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 210_000,
      engagementRate: 22.4,
      viralityScore: 97,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-pink-800 to-red-950',
      description: 'The 1% has only ONE secret — and it\'s not what you think',
      likeCount: 45_600,
      commentCount: 2_100,
      shareCount: 3_400,
    },
    analysis: {
      videoId: 'v5',
      hookAnalysis: { score: 96, text: 'Exclusivity framing (1%) combined with contrarian promise creates irresistible curiosity.', type: 'Contrarian Hook' },
      retentionTactics: ['Delayed reveal builds maximum tension.', 'Each misdirect ("it\'s not money, it\'s not connections...") resets the curiosity clock.'],
      rewardLoops: ['Information scarcity — viewer believes they\'re getting insider knowledge.', 'Shareability: forwarding makes the sender look insightful.'],
      viralityReason: 'Contrarian self-improvement content with specificity ("1%", "ONE secret") outperforms generic advice by 4x in engagement rate.',
      painPoints: ['Feeling like success is reserved for others', 'Information overload on how to succeed'],
      audienceQuestions: ['What\'s the actual secret?', 'How do you apply this daily?'],
      comments: [
        { id: 'c1', username: '@mindset.master', text: 'I\'ve read 200 business books and this 60-second video said it better', likes: 8_900 },
        { id: 'c2', username: '@hustle.hub', text: 'sent this to every person in my life', likes: 6_200 },
        { id: 'c3', username: '@level.up.lisa', text: 'the way my jaw DROPPED at the end', likes: 4_800 },
      ],
      brief: {
        concept: 'Build a contrarian reveal that subverts expectations about success.',
        hookScript: 'The 1% has only ONE secret. It\'s not money. It\'s not connections. It\'s not even talent.',
        bodyScript: 'Eliminate common assumptions one by one. Build tension. Reveal: it\'s the ability to be bored and keep going anyway.',
        ctaScript: 'If this changed your perspective — share it. Someone in your circle needs this right now.',
        filmingNotes: 'Dramatic lighting, direct eye contact, slow delivery. Let each sentence land.',
      },
    },
  },
  {
    id: 'sa-6',
    savedAt: '2026-02-26T08:00:00Z',
    video: {
      id: 'v6',
      creatorName: 'Bella Dane',
      handle: '@bella.dane',
      viewCount: 156_000,
      engagementRate: 18.8,
      viralityScore: 93,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      thumbnailGradient: 'from-purple-900 to-pink-950',
      description: '1% mindset — the one thing separating dreamers from doers',
      likeCount: 28_400,
      commentCount: 1_400,
      shareCount: 2_100,
    },
    analysis: {
      videoId: 'v6',
      hookAnalysis: { score: 92, text: 'Identity-based framing forces self-categorization: "am I a dreamer or a doer?"', type: 'Identity Hook' },
      retentionTactics: ['Binary choice format creates personal stakes.', 'Viewer stays to find out which category they fall into.'],
      rewardLoops: ['Self-improvement identity reward — viewer sees themselves as a "doer" after watching.', 'Comment section becomes accountability space.'],
      viralityReason: 'Identity-challenging content creates emotional reactions that drive comments. The dreamer/doer dichotomy is universally understood.',
      painPoints: ['Gap between intention and action', 'Procrastination guilt'],
      audienceQuestions: ['How do I go from dreamer to doer?', 'What\'s your daily routine?'],
      comments: [
        { id: 'c1', username: '@action.anna', text: 'this is the accountability partner I never knew I needed', likes: 5_200 },
        { id: 'c2', username: '@dream.catcher', text: 'reading this at 3am instead of sleeping... the irony', likes: 3_800 },
        { id: 'c3', username: '@do.the.work', text: 'screen recorded. watching this every morning.', likes: 2_900 },
      ],
      brief: {
        concept: 'Binary identity challenge that forces the viewer to self-categorize.',
        hookScript: 'There\'s only ONE thing separating dreamers from doers. And most people will never figure it out.',
        bodyScript: 'Define both archetypes. Show the single differentiator: doers act before they feel ready.',
        ctaScript: 'Are you a dreamer or a doer? Tell me in the comments. Be honest.',
        filmingNotes: 'Split screen concept: dreamer side soft/blurry, doer side sharp/clear.',
      },
    },
  },
];

/* ─── Helpers ───────────────────────────────────────────────────────────── */

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return 'just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function ResearchPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<SavedAnalysis | null>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return MOCK_SAVED;
    const lower = query.toLowerCase();
    return MOCK_SAVED.filter(
      (s) =>
        s.video.creatorName.toLowerCase().includes(lower) ||
        s.video.handle.toLowerCase().includes(lower) ||
        s.video.description.toLowerCase().includes(lower)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Research Library
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">Your saved video analyses</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by creator or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-zinc-600 transition-all duration-150 focus:border-pink-500/60 focus:outline-none focus:ring-1 focus:ring-pink-500/30"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Results count */}
        {query && (
          <p className="mb-5 text-xs text-zinc-500">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
          </p>
        )}

        {/* Grid or Empty State */}
        {filtered.length === 0 ? (
          <EmptyState hasQuery={!!query} />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((saved) => (
              <ResearchCard key={saved.id} saved={saved} onClick={() => setSelected(saved)} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <AnalysisModal
          video={selected.video}
          analysis={selected.analysis}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

/* ─── Research Card (matches screenshot) ────────────────────────────────── */

function ResearchCard({ saved, onClick }: { saved: SavedAnalysis; onClick: () => void }) {
  const { video, savedAt } = saved;

  return (
    <button
      onClick={onClick}
      className="group w-full cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 text-left transition-all duration-200 hover:border-pink-500/30 hover:shadow-lg hover:shadow-pink-500/5"
    >
      {/* Large thumbnail */}
      <div className={`aspect-[4/3] w-full bg-gradient-to-br ${video.thumbnailGradient}`}>
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex flex-col items-center gap-2 opacity-30">
            <div className="h-12 w-12 rounded-full bg-zinc-700" />
            <div className="h-2 w-20 rounded-full bg-zinc-700" />
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        {/* Handle + Analyzed badge */}
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-pink-100">
            {video.handle}
          </p>
          <span className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
            <Brain size={12} strokeWidth={2} className="text-zinc-400" />
            Analyzed
          </span>
        </div>

        {/* Stats row */}
        <div className="mt-3 flex items-center gap-4 text-[12px] text-zinc-500">
          <span className="flex items-center gap-1">
            <Eye size={12} strokeWidth={2} className="text-zinc-500" />
            {formatCount(video.viewCount)}
          </span>
          <span>{video.engagementRate.toFixed(1)}% ER</span>
          <span className="ml-auto flex items-center gap-1">
            <Clock size={12} strokeWidth={2} className="text-zinc-600" />
            {timeAgo(savedAt)}
          </span>
        </div>
      </div>
    </button>
  );
}

/* ─── Empty State ───────────────────────────────────────────────────────── */

function EmptyState({ hasQuery }: { hasQuery: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
        <BookOpen size={28} className="text-zinc-600" />
      </div>
      {hasQuery ? (
        <>
          <h3 className="mb-1.5 text-base font-semibold text-zinc-300">No results found</h3>
          <p className="max-w-xs text-sm text-zinc-500">
            No analyses match your search. Try a different creator name or keyword.
          </p>
        </>
      ) : (
        <>
          <h3 className="mb-1.5 text-base font-semibold text-zinc-300">No analyses saved yet</h3>
          <p className="max-w-xs text-sm text-zinc-500">
            Head to the Dashboard to analyze videos and save your findings here.
          </p>
        </>
      )}
    </div>
  );
}
