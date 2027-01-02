export type TestType = 'mock_full' | 'mock_subject' | 'pyq';
export type DifficultyLevel = 'Easy' | 'Moderate' | 'Challenging';
export type AttemptStatus = 'in_progress' | 'completed';
export type UserRole = 'student' | 'admin';
export type UserStatus = 'active' | 'suspended';
export type PaymentStatus = 'completed' | 'refunded';
export type SyllabusTrack = 'JEE Main' | 'JEE Advanced' | 'JEE Main & Advanced' | 'BITSAT';
export type ClassLevel = 'Class 11' | 'Class 12' | 'Class 11 & 12';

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
  coveredExamIds?: string[];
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
  chapter?: string;
  topic?: string;
  year?: number;
  source?: string;
  syllabusTrack?: SyllabusTrack;
  syllabusUnit?: string;
  pdfUrl?: string;
  durationMinutes: number;
  totalMarks: number;
  positiveMarks: number;
  negativeMarks: number;
  sectionBNegativeMarks?: number;
  mockPaperNumber?: number;
  questionIds?: string[];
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
  source?: string;
  syllabusTrack?: SyllabusTrack;
  syllabusUnit?: string;
  classLevel?: ClassLevel;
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
  explanationImageUrl?: string;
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

export interface NoteProgress {
  userId: string;
  completedChapterIds: string[];
  bookmarkedFormulaKeys: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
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
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  couponCode?: string;
  discountAmount?: number;
  expiresAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  phoneNumber?: string;
  role: UserRole;
  status: UserStatus;
  targetExamId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'flat' | 'percent';
  value: number;
  minPrice?: number;
  maxDiscount?: number;
  allowedSeriesIds: string[];
  description?: string;
  expiresAt?: unknown;
  isActive: boolean;
  showInCheckout: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AdminSection =
  | 'overview'
  | 'exams'
  | 'series'
  | 'tests'
  | 'questions'
  | 'users'
  | 'payments'
  | 'coupons';

export interface CustomQuiz {
  id: string;
  userId: string;
  title: string;
  examId: string;
  subject: string;
  chapter: string;
  topic: string;
  difficulty: 'All' | DifficultyLevel;
  questionIds: string[];
  durationMinutes: number;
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
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AppRoute =
  | { view: 'home'; tab?: 'overview' | 'saved' }
  | { view: 'exams' }
  | { view: 'exam-detail'; examId: string; tab?: 'mocks' | 'series' | 'pyqs' | 'practice' }
  | { view: 'mock-tests'; examId?: string }
  | { view: 'test-series' }
  | { view: 'pyqs' }
  | { view: 'practice'; examId?: string; subject?: string; chapter?: string; topic?: string }
  | { view: 'notes'; subject?: 'Physics' | 'Chemistry' | 'Mathematics'; slug?: string }
  | { view: 'quizzes' }
  | { view: 'custom-quiz'; quizId: string }
  | { view: 'test-runner'; testId: string; resumeAttemptId?: string }
  | { view: 'mock-paper'; testId: string }
  | { view: 'results'; attemptId: string }
  | { view: 'performance'; tab?: 'analysis' | 'mistakes' | 'history' }
  | { view: 'account'; tab?: 'profile' | 'purchases' }
  | { view: 'admin'; section?: AdminSection };
