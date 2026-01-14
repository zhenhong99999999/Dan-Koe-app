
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

export interface WorkBlock {
  id: string;
  type: 'flow' | 'admin' | 'execution';
  startTime: string;
  endTime: string;
  task: string;
}

export interface GeminiResponse {
  analysis: string;
  actions: string[];
}
