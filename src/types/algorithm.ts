export type AlgorithmDomain =
  | 'pathfinding'
  | 'data-mining'
  | 'machine-learning'
  | 'nlp'
  | 'forecasting'
  | 'spk'
  | 'computer-vision';

export type AlgorithmDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface HistoryMetadata {
  inventors: string[];
  year: number;
  institutionOrContext: string;
  backgroundContext: string;
  originalPaper?: {
    title: string;
    publishedIn?: string;
    year?: number;
    doiOrLink?: string;
  };
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface DescriptionMetadata {
  overview: string;
  workflow: WorkflowStep[];
  howItWorks: string;
  realWorldUseCases: string[];
  advantages: string[];
  limitations: string[];
}

export interface PseudocodeLine {
  lineNumber: number;
  code: string;
  indent: number;
  explanation?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BaseStepState {
  stepIndex: number;
  title: string;
  description: string;
  highlightedLineNumber: number;
  mathCalculations?: Record<string, string | number>;
  isTerminal?: boolean;
}

export interface YouTubeReference {
  title: string;
  channel: string;
  url: string;
}

export interface AlgorithmModule<P, S extends BaseStepState> {
  id: string;
  name: string;
  shortName: string;
  domain: AlgorithmDomain;
  difficulty: AlgorithmDifficulty;
  estimatedTimeMinutes: number;
  tagline: string;
  history: HistoryMetadata;
  description: DescriptionMetadata;
  pseudocode: PseudocodeLine[];
  quizzes: QuizQuestion[];
  youtubeReferences?: YouTubeReference[];
  defaultParams: P;
  generateSteps: (params: P) => S[];
}
