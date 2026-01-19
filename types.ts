
export interface AntiVisionData {
  finance: string;
  health: string;
  mind: string;
  relationships: string;
}

export interface SolopreneurAsset {
  id: string;
  type: 'creation' | 'connection' | 'conversion';
  title: string;
  description: string;
  status: 'idea' | 'building' | 'live';
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KnowledgeCard {
  id: number;
  title: string;
  summary: string;
  details: string[];
  actionList?: string[];
  quiz: QuizQuestion;
  videoUrl?: string;
}

export interface AssessmentResult {
  score: number;
  total: number;
  grade: string;
  feedback: string;
}
