export type SourceType = "editorial" | "community-story";

export type PerimenopauseStage = "early-perimenopause" | "late-perimenopause" | "general";

export interface Article {
  id: string;
  title: string;
  sourceType: SourceType;
  tags: string[];
  stage: PerimenopauseStage;
  summary: string;
  body: string;
  isDoctorCalloutRelevant: boolean;
  author?: string;
  readMinutes: number;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  body: string;
  createdAt: string;
}
