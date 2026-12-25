import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2025_S1_TEST_ID, BIT25_S1_PHYSICS } from './bitsat2025S1Physics';
import { BIT25_S1_CHEMISTRY } from './bitsat2025S1Chemistry';
import { BIT25_S1_ENG_LR } from './bitsat2025S1EngLr';
import { BIT25_S1_MATH } from './bitsat2025S1Math';

export { BITSAT_2025_S1_TEST_ID };

export const BITSAT_2025_S1_PDF_URL =
  '/assets/aistudio/bitsat_2025_session_1_pyq_63d58df4.pdf';

export const BITSAT_2025_S1_QUESTIONS: Question[] = [
  ...BIT25_S1_PHYSICS,
  ...BIT25_S1_CHEMISTRY,
  ...BIT25_S1_ENG_LR,
  ...BIT25_S1_MATH,
];

export const BITSAT_2025_S1_TEST: ExamTest = {
  id: BITSAT_2025_S1_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2025 (Session-I) Previous Year Paper',
  year: 2025,
  source: 'BITSAT 2025 Session-I Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2025_S1_PDF_URL,
  durationMinutes: 180,
  totalMarks: 390,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary:
    'Physics (30) · Chemistry (30) · English (10) · LR (20) · Maths (40) · +3 / −1 · 390 Marks',
  sections: [...BITSAT_SUBJECT_ORDER],
  difficulty: 'Moderate',
  isFree: false,
  isPopular: true,
  isPublished: true,
  questionIds: BITSAT_2025_S1_QUESTIONS.map((q) => q.id),
};
