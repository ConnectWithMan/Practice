export type TestType = 'mock_full' | 'mock_subject' | 'pyq';
export type DifficultyLevel = 'Easy' | 'Moderate' | 'Challenging';
export type AttemptStatus = 'in_progress' | 'completed';
export type UserRole = 'student' | 'admin';
export type UserStatus = 'active' | 'suspended';
export type PaymentStatus = 'completed' | 'refunded';

export interface Exam {
  id: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  subjects: string[];
  imageKey?: 'stem' | 'medical' | 'aptitude';
  aspirantCount?: number;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestSeries {
  id: string;
  examId: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  isFree: boolean;
  totalTests: number;
  highlights: string[];
  featured: boolean;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type QuestionType = 'mcq' | 'multi_mcq' | 'numerical';

export interface MatchListItem {
  label: string;
  text?: string;
  imageUrl?: string;
}

export interface MatchTableData {
  leftTitle?: string;
  rightTitle?: string;
  leftItems: MatchListItem[];
  rightItems: MatchListItem[];
}

export interface DataTableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ExamTest {
  id: string;
  examId: string;
  seriesId?: string;
  type: TestType;
  title: string;
  subject?: string;
  year?: number;
  pdfUrl?: string;
  durationMinutes: number;
  totalMarks: number;
  positiveMarks: number;
  negativeMarks: number;
  markingSummary?: string;
  sections: string[];
  difficulty: DifficultyLevel;
  isFree: boolean;
  isPopular: boolean;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Question {
  id: string;
  examId: string;
  testId?: string;
  subject: string;
  chapter: string;
  topic: string;
  section: string;
  questionType?: QuestionType;
  questionFormatLabel?: string;
  positiveMarks?: number;
  negativeMarks?: number;
  prompt: string;
  imageUrl?: string;
  matchTable?: MatchTableData;
  dataTable?: DataTableData;
  options: [string, string, string, string];
  optionImages?: [string | undefined, string | undefined, string | undefined, string | undefined];
  correctIndex: number;
  correctIndices?: number[];
  acceptedIndices?: number[];
  acceptedMultiIndices?: number[][];
  numericalAnswer?: string;
  numericalRange?: [number, number];
  numericalRanges?: [number, number][];
  isDropped?: boolean;
  explanation: string;
  difficulty: DifficultyLevel;
  year?: number;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestAttempt {
  id: string;
  userId: string;
  testId: string;
  examId: string;
  testTitle: string;
  testType: TestType;
  status: AttemptStatus;
  answers: Record<string, number | string>;
  markedIds: string[];
  questionTimes: Record<string, number>;
  elapsedSeconds: number;
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracy: number;
  percentile: number;
  rank: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SavedTest {
  id: string;
  userId: string;
  testId: string;
  examId: string;
  testTitle: string;
  createdAt?: unknown;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  seriesId: string;
  seriesTitle: string;
  examId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  paymentMethod: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  status: UserStatus;
  targetExamId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'exams' }
  | { view: 'exam-detail'; examId: string; tab?: 'mocks' | 'series' | 'pyqs' | 'practice' }
  | { view: 'test-series' }
  | { view: 'pyqs' }
  | { view: 'practice'; examId?: string }
  | { view: 'test-runner'; testId: string; resumeAttemptId?: string }
  | { view: 'results'; attemptId: string }
  | { view: 'dashboard' }
  | { view: 'admin' };
