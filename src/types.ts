export type PriorityLevel = 'Very High' | 'High' | 'Medium';

export type QuestionOrigin =
  | 'fall_2026_reported'
  | 'past_paper_repeated'
  | 'past_paper_exact'
  | 'predicted_handout';

export type LessonCategory =
  | 'Foundations & Models'
  | 'Message & Barriers'
  | 'Culture & Stereotyping'
  | 'Print, Press & Tech History'
  | 'Press Laws & Industrialization';

export interface LessonSection {
  heading: string;
  explanation: string;
  keyPoints: string[];
  example?: string;
}

export interface LessonDefinition {
  term: string;
  definition: string;
}

export interface Lesson {
  id: number;
  title: string;
  handoutPages: string;
  category: LessonCategory;
  fall2026Hot: boolean;
  easySummary: string;
  sections: LessonSection[];
  definitions: LessonDefinition[];
  keyFacts: string[];
  quickRevision: string[];
  examFocusNote: string;
}

export interface MCQQuestion {
  id: string;
  lessonId: number;
  handoutPage: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  priority: PriorityLevel;
  origin: QuestionOrigin;
  sourceNote: string;
  alternativePhrasings?: string[];
  discrepancyNote?: string;
  isConceptualTricky?: boolean;
}

export interface SubjectiveQuestion {
  id: string;
  lessonId: number;
  handoutPage: string;
  topic: string;
  type: 'short' | 'long';
  marks: 3 | 5;
  question: string;
  alternativePhrasings?: string[];
  priority: PriorityLevel;
  origin: QuestionOrigin;
  sourceNote: string;
  reportedDates?: string[];
  modelAnswer: string[];
  keyGradingPoints: string[];
  discrepancyNote?: string;
}

export interface Flashcard {
  id: string;
  lessonId: number;
  handoutPage: string;
  category: string;
  front: string;
  back: string;
  memoryHook?: string;
}

export type TimelineCategory =
  | 'Invention & Printing'
  | 'Newspaper & Book'
  | 'Telecom & Broadcast'
  | 'Press Law & Ethics'
  | 'Theory & Model';

export interface TimelineItem {
  id: string;
  yearSort: number;
  dateLabel: string;
  title: string;
  category: TimelineCategory;
  lessonId: number;
  handoutPage: string;
  detail: string;
  keyPersonOrBook?: string;
}

export interface ModelElement {
  id: string;
  label: string;
  role: string;
  example: string;
}

export interface CommunicationModelSpec {
  id: 'shannon-weaver' | 'lasswell' | 'schramm-osgood' | 'berlo-smcr';
  name: string;
  proponents: string;
  year: string;
  lessonId: number;
  handoutPage: string;
  directionality: 'Linear (One-Way)' | 'Interactive (Two-Way Loop)' | 'Dyadic Factor Model';
  summary: string;
  elements: ModelElement[];
  strengths: string[];
  limitations: string[];
  examTip: string;
}

export type MockExamMode =
  | 'vu_official'
  | 'fall_2026'
  | 'past_paper'
  | 'mcq_drill'
  | 'short_drill'
  | 'long_drill'
  | 'custom';

export interface MockExamConfig {
  mode: MockExamMode;
  title: string;
  description: string;
  durationMinutes: number;
  mcqTotal: number;
  mcqBestOf: number;
  shortTotal: number;
  shortMaxAttempt: number;
  longTotal: number;
  longMaxAttempt: number;
  lessonFilter?: number[];
}

export interface MockExamResult {
  id: string;
  dateIso: string;
  mode: MockExamMode;
  title: string;
  durationUsedSeconds: number;
  mcqScore: number;
  mcqMax: number;
  shortScore: number;
  shortMax: number;
  longScore: number;
  longMax: number;
  totalScore: number;
  totalMax: number;
  percentage: number;
  lessonBreakdown: Record<number, { correct: number; total: number }>;
}

export type StudyPlanTrack = 'cram_3day' | 'standard_7day' | 'deep_14day';

export interface StudyProgress {
  completedLessons: number[];
  bookmarkedMcqs: string[];
  bookmarkedSubjective: string[];
  mcqStats: Record<
    string,
    {
      attempts: number;
      correct: number;
      lastWrong?: boolean;
      lastAttemptIso: string;
    }
  >;
  subjectivePracticed: Record<
    string,
    {
      lastScore: number;
      maxMarks: number;
      lastAttemptIso: string;
    }
  >;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  mockHistory: MockExamResult[];
  studyPlanTrack: StudyPlanTrack;
  completedPlanDays: string[];
}

export type ReviewDateKey = 'Dec 12' | 'Dec 11' | 'Dec 10' | 'Dec 9' | 'Dec 8' | 'Dec 7';

export interface DeduplicatedReviewQuestion {
  id: string;
  questionType: 'Short Q (3m)' | 'Long Q (5m)' | 'MCQ Topics Recap';
  lessonId: number;
  handoutPage: string;
  canonicalQuestion: string;
  reportedVariants: string[];
  reportCount: number;
  reportedByDates: string[];
  dateKeys: ReviewDateKey[];
  verifiedAnswer: string[];
  clarificationNote?: string;
}

export interface ReviewShiftLog {
  id: string;
  date: string;
  dateKey: ReviewDateKey;
  time: string;
  sharedBy: string;
  difficultyNote: string;
  mcqNote: string;
  questionIds: string[];
}

export type AppTab = 'dashboard' | 'expected' | 'reviews' | 'lessons' | 'practice' | 'revision';
