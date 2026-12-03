export type Language = 'uz' | 'ru' | 'en';

export type Difficulty = 'beginner' | 'intermediate' | 'high';

export type TrainingGoal =
  | 'deescalation'
  | 'active_listening'
  | 'effective_questioning'
  | 'emotional_stability';

export type CompetencyKey =
  | 'respect'
  | 'listening'
  | 'empathy'
  | 'clarification'
  | 'deescalation';

export type CompetencyScores = Record<CompetencyKey, number>;

export type LocalizedText = {
  uz: string;
  ru: string;
  en?: string;
};

export interface StepOption {
  id: string;
  text: LocalizedText;
  scores: CompetencyScores;
  tensionDelta: number;
  trustDelta: number;
  technique: LocalizedText;
  rationale: LocalizedText;
  quality: 'optimal' | 'partial' | 'escalating';
}

export interface ScenarioStep {
  id: string;
  speakerUtterance: LocalizedText;
  adaptivePrefix?: {
    highTension: LocalizedText;
    calm: LocalizedText;
  };
  hint: LocalizedText;
  options: StepOption[];
}

export interface Scenario {
  id: string;
  category: LocalizedText;
  name: LocalizedText;
  personaRole: LocalizedText;
  avatarInitials: string;
  description: LocalizedText;
  initialTension: number;
  initialTrust: number;
  estimatedMinutes: number;
  isCustom?: boolean;
  characterBio?: LocalizedText;
  communicationTraits?: LocalizedText;
  steps: ScenarioStep[];
}

export interface ChatMessageItem {
  sender: 'user' | 'persona';
  text: string;
  timestamp: string;
}

export interface DecisionLogItem {
  stepIndex: number;
  stepId: string;
  citizenLine: string;
  chosenOptionId: string;
  chosenText: string;
  optimalText: string;
  quality: 'optimal' | 'partial' | 'escalating';
  technique: string;
  rationale: string;
  tensionAfter: number;
  trustAfter: number;
  responseTimeSec: number;
  usedHint: boolean;
  timedOut: boolean;
  scores: CompetencyScores;
}

export interface SessionRecord {
  id: string;
  completedAt: string;
  scenarioId: string;
  scenarioName: LocalizedText;
  difficulty: Difficulty;
  goal: TrainingGoal;
  overallPct: number;
  competenciesPct: CompetencyScores;
  avgResponseTimeSec: number;
  finalTension: number;
  finalTrust: number;
  hintsUsed: number;
  mode: 'structured' | 'ai_chat';
  decisions: DecisionLogItem[];
}

export interface AcademyLesson {
  id: string;
  title: LocalizedText;
  durationMinutes: number;
  theory: LocalizedText;
  exampleDialogue: { speaker: LocalizedText; text: LocalizedText }[];
  quiz: {
    question: LocalizedText;
    options: LocalizedText[];
    correctIndex: number;
    explanation: LocalizedText;
  }[];
}

export interface AcademyCourse {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  lessons: AcademyLesson[];
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface UserProfile {
  name: string;
  title: string;
  avatarUrl?: string;
  organization: string;
  themePreference?: ThemeMode;
  completedCoursesIds: string[];
  quizScores: Record<string, number>;
}

export type ActiveTab =
  | 'dashboard'
  | 'simulator'
  | 'ai_chat'
  | 'ai_video_chat'
  | 'scenarios'
  | 'academy'
  | 'history'
  | 'methodology'
  | 'profile';
