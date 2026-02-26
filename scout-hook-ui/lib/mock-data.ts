// lib/mock-data.ts
import type { VideoResult, VideoAnalysis, DashboardStats, OverviewStats, RecentActivity } from '@/types';

export const MOCK_RESULTS: VideoResult[] = [
  {
    id: 'v1',
    creatorName: 'Charli DAmelio',
    handle: '@charlidamelio',
    viewCount: 48_200_000,
    engagementRate: 8.4,
    viralityScore: 97,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 36),
    thumbnailGradient: 'from-pink-900 to-purple-950',
    description: 'POV: you finally found your signature move #dance #fyp',
    likeCount: 3_900_000,
    commentCount: 42_000,
    shareCount: 280_000,
  },
  {
    id: 'v2',
    creatorName: 'Khaby Lame',
    handle: '@khaby.lame',
    viewCount: 31_500_000,
    engagementRate: 6.1,
    viralityScore: 91,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
    thumbnailGradient: 'from-zinc-800 to-zinc-950',
    description: 'When they make it complicated for no reason',
    likeCount: 1_900_000,
    commentCount: 18_000,
    shareCount: 220_000,
  },
  {
    id: 'v3',
    creatorName: 'Alex Hormozi',
    handle: '@hormozi',
    viewCount: 5_800_000,
    engagementRate: 11.2,
    viralityScore: 88,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
    thumbnailGradient: 'from-orange-900 to-red-950',
    description: 'The $100M mistake every entrepreneur makes in year 1',
    likeCount: 620_000,
    commentCount: 9_400,
    shareCount: 71_000,
  },
  {
    id: 'v4',
    creatorName: 'Fitness Daily',
    handle: '@fitnessdaily',
    viewCount: 2_100_000,
    engagementRate: 3.8,
    viralityScore: 64,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 120),
    thumbnailGradient: 'from-emerald-900 to-teal-950',
    description: '30 day transformation using only bodyweight #fitness',
    likeCount: 78_000,
    commentCount: 3_200,
    shareCount: 14_000,
  },
  {
    id: 'v5',
    creatorName: 'Taylor Nguyen',
    handle: '@taylornguyen',
    viewCount: 890_000,
    engagementRate: 1.4,
    viralityScore: 38,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 200),
    thumbnailGradient: 'from-blue-900 to-indigo-950',
    description: 'Aesthetic morning routine in NYC apartment',
    likeCount: 12_000,
    commentCount: 940,
    shareCount: 2_100,
  },
  {
    id: 'v6',
    creatorName: 'Chef Marcus',
    handle: '@chefmarcus',
    viewCount: 7_300_000,
    engagementRate: 7.6,
    viralityScore: 85,
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    thumbnailGradient: 'from-yellow-900 to-orange-950',
    description: '3-ingredient pasta that tastes like a Michelin star #cooking',
    likeCount: 540_000,
    commentCount: 16_800,
    shareCount: 98_000,
  },
];

export const MOCK_STATS: DashboardStats = {
  totalViews: 95_790_000,
  avgEngagementRate: 6.4,
  topCreator: '@charlidamelio',
  videosFound: 6,
};

export const MOCK_ANALYSIS: VideoAnalysis = {
  videoId: 'v1',
  hookAnalysis: {
    score: 94,
    text: 'Opens with "POV:" framing — immediately places viewer inside the scenario. Combined with identity-anchoring language ("your signature move"), this triggers aspiration and self-projection within the first 0.8 seconds.',
    type: 'Identity Hook',
  },
  retentionTactics: [
    'Pattern interrupt at 2.1s with unexpected camera cut',
    'Loop-bait ending — last frame mirrors opening, encourages rewatch',
    'Progressive complexity: simple move → advanced combo → repeat',
    'Text overlays timed to audio beat drops for visual sync',
  ],
  rewardLoops: [
    'Competency loop: viewer believes they can replicate the move',
    'Social validation: high like count visible in UI reinforces "safe to share"',
    'Discovery reward: niche music choice creates "I found something" feeling',
  ],
  viralityReason:
    'Combination of aspirational identity framing, low barrier to imitate, and strong audio-visual sync creates a perfect storm for duet/stitch behavior. The "POV" frame specifically encourages viewers to imagine themselves as the subject.',
  painPoints: [
    'Not knowing how to find your own style',
    'Feeling uncreative or untalented at dance',
    'Fear of looking foolish on camera',
    'Comparison anxiety against viral creators',
  ],
  audienceQuestions: [
    'How long did it take you to find this move?',
    'What song is this?',
    'Can you do a tutorial?',
    'How do I start if I have no rhythm?',
  ],
  comments: [
    { id: 'c1', username: '@dancequeen99', text: 'THE WAY YOU MAKE THIS LOOK SO EASY', likes: 48_200, isVerified: false },
    { id: 'c2', username: '@official.mikael', text: 'I tried this for 3 hours. Worth it.', likes: 31_400, isVerified: true },
    { id: 'c3', username: '@sunflower.ash', text: 'POV: me replaying this 47 times', likes: 22_100, isVerified: false },
    { id: 'c4', username: '@brooklynvibes', text: 'The confidence in this video is unmatched', likes: 18_900, isVerified: false },
    { id: 'c5', username: '@fitfam.worldwide', text: 'already sent to the group chat', likes: 14_300, isVerified: false },
    { id: 'c6', username: '@zara.moves', text: 'tutorial PLEASE i need this in my life', likes: 11_700, isVerified: false },
  ],
  brief: {
    concept:
      'Create a "signature move discovery" arc — film yourself going from uncertainty to confidence with a single repeatable movement. The emotional journey is the product, not the move itself.',
    hookScript:
      'POV: you finally stopped copying other people\'s style. [cut to confident movement] This took me 3 weeks. Let me save you the time.',
    bodyScript:
      'Start with a wide shot showing the full move at performance level. Cut to slow-motion breakdown from 3 angles. Add text overlays: "the setup" → "the weight shift" → "the finish." Return to full speed. Repeat twice — once for visual lock-in.',
    ctaScript:
      'Drop a "1" in the comments if you want the full 5-step breakdown. Duet this with your version — I\'ll repost the best ones.',
    filmingNotes:
      'Shoot at 4K 60fps, slow down to 40% in post. Ring light at 45° to face. Plain dark background — let the movement breathe. Use a wide-angle lens (24-35mm equiv). No jump cuts in the main move sequence. Music: search "clean beat drop" on TikTok sounds, sort by "trending."',
  },
};

export const MOCK_OVERVIEW_STATS: OverviewStats = {
  totalScrapes: 147,
  totalAnalyses: 89,
  savedPlans: 12,
};

export const MOCK_RECENT_ACTIVITY: RecentActivity[] = [
  { id: 'a1', label: 'Analyzed @charlidamelio', timeAgo: '2h ago', type: 'analysis' },
  { id: 'a2', label: 'Scraped #fitnessmotivation (30d)', timeAgo: '5h ago', type: 'scrape' },
  { id: 'a3', label: 'Saved plan: "Q1 Dance Series"', timeAgo: '1d ago', type: 'plan' },
  { id: 'a4', label: 'Analyzed @khaby.lame', timeAgo: '1d ago', type: 'analysis' },
  { id: 'a5', label: 'Scraped #tiktokmademebuyit (7d)', timeAgo: '2d ago', type: 'scrape' },
  { id: 'a6', label: 'Saved plan: "Cooking Content Feb"', timeAgo: '3d ago', type: 'plan' },
];

export const TRENDING_NICHES = [
  '#tiktokmademebuyit',
  '#fitnessmotivation',
  '#dayinmylife',
  '#storytime',
  '#satisfying',
  '#howtomoney',
  '#cleaningtok',
  '#smallbusiness',
  '#studywithme',
  '#chef',
];
