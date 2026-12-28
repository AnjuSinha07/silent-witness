
/**
 * SILENT WITNESS
 * Shared TypeScript Types
 *
 * These types are used by frontend and backend.
 */

// 1. REPORT CATEGORIES

export type ReportCategory =
  | "poor_lighting"
  | "harassment"
  | "theft_snatching"
  | "unsafe_public_space"
  | "other";

// 2. TIME BUCKETS

export type TimeBucket =
  | "morning"
  | "afternoon"
  | "evening"
  | "night";

// 3. REPORT SUBMISSION

export interface ReportSubmission {
  category: ReportCategory;
  areaId: string;
  timeBucket: TimeBucket;
  note?: string;
}

// 4. REPORT API RESPONSE

export interface ReportResponse {
  success: boolean;
  message: string;
}

// 5. COMMUNITY CONCERN

export interface CommunityConcern {
  id: string;
  areaId: string;
  category: ReportCategory;
  reportCount: number;
  timeBucket: TimeBucket;
  upvoteCount: number;
}

// 6. HEATMAP API RESPONSE

export interface HeatmapResponse {
  success: boolean;
  concerns: CommunityConcern[];
}

// 7. UPVOTE API RESPONSE

export interface UpvoteResponse {
  success: boolean;
  message: string;
  upvoteCount: number;
}

// 8. ADMIN STATISTICS

export interface CategoryBreakdown {
  category: ReportCategory;
  count: number;
}

export interface AreaBreakdown {
  areaId: string;
  count: number;
}

export interface TimeTrend {
  timeBucket: TimeBucket;
  count: number;
}

export interface AdminStats {
  totalReports: number;
  publishedConcerns: number;
  categoryBreakdown: CategoryBreakdown[];
  areaBreakdown: AreaBreakdown[];
  timeTrends: TimeTrend[];
}

// 9. ADMIN API RESPONSE

export interface AdminStatsResponse {
  success: boolean;
  stats: AdminStats;
}

// 10. STANDARD API ERROR

export interface ApiError {
  success: false;
  message: string;
}
