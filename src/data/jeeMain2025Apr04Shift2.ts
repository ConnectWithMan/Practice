import type { ExamTest, Question } from '../types/exam';
import { JEE_2025_04APR_S2_TEST_ID, JM25_04APR_S2_PHYSICS } from './jm25Apr04S2Physics';
import { JM25_04APR_S2_CHEMISTRY } from './jm25Apr04S2Chemistry';
import { JM25_04APR_S2_MATH } from './jm25Apr04S2Math';

export { JEE_2025_04APR_S2_TEST_ID };

export const JEE_2025_04APR_S2_PDF_URL =
  '/assets/aistudio/JEE-Main-2025-4-Apr-Shift-2-PYQ-AcadXL_0515a926.pdf';

export const JEE_2025_04APR_S2_TEST: ExamTest = {
  id: JEE_2025_04APR_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2025 (04 Apr Shift 2) Previous Year Paper',
  year: 2025,
  pdfUrl: JEE_2025_04APR_S2_PDF_URL,
  durationMinutes: 180,
  totalMarks: 300,
  positiveMarks: 4,
  negativeMarks: 1,
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Moderate',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_2025_04APR_S2_QUESTIONS: Question[] = [
  ...JM25_04APR_S2_PHYSICS,
  ...JM25_04APR_S2_CHEMISTRY,
  ...JM25_04APR_S2_MATH,
];
