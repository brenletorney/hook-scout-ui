// types/index.ts

export interface VideoResult {
  id: string;
  creatorName: string;
  handle: string;
  viewCount: number;
  engagementRate: number;
  viralityScore: number;
  postedAt: Date;
  thumbnailGradient: string;
  description: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  likes: number;
  isVerified?: boolean;
}

export interface HookAnalysis {
  score: number;
  text: string;
  type: string;
}

export interface CreativeBriefSection {
  label: string;
  content: string;
}

export interface VideoAnalysis {
  videoId: string;
  hookAnalysis: HookAnalysis;
  retentionTactics: string[];
  rewardLoops: string[];
  viralityReason: string;
  painPoints: string[];
  audienceQuestions: string[];
  comments: Comment[];
  brief: {
    concept: string;
    hookScript: string;
    bodyScript: string;
    ctaScript: string;
    filmingNotes: string;
  };
}

export interface DashboardStats {
  totalViews: number;
  avgEngagementRate: number;
  topCreator: string;
  videosFound: number;
}

export interface OverviewStats {
  totalScrapes: number;
  totalAnalyses: number;
  savedPlans: number;
}

export interface RecentActivity {
  id: string;
  label: string;
  timeAgo: string;
  type: 'scrape' | 'analysis' | 'plan';
}

export type DayFilter = 7 | 14 | 30 | 90;
