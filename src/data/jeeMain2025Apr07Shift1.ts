import type { ExamTest, Question } from '../types/exam';
import { JEE_2025_07APR_S1_TEST_ID, JM25_07APR_S1_PHYSICS } from './jm25Apr07S1Physics';
import { JM25_07APR_S1_CHEMISTRY } from './jm25Apr07S1Chemistry';
import { JM25_07APR_S1_MATH } from './jm25Apr07S1Math';

export { JEE_2025_07APR_S1_TEST_ID };

export const JEE_2025_07APR_S1_PDF_URL =
  '/assets/aistudio/JEE-Main-2025-7-Apr-Shift-1-PYQ-AcadXL_83203fb6.pdf';

export const JEE_2025_07APR_S1_TEST: ExamTest = {
  id: JEE_2025_07APR_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2025 (07 Apr Shift 1) Previous Year Paper',
  year: 2025,
  pdfUrl: JEE_2025_07APR_S1_PDF_URL,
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

export const JEE_2025_07APR_S1_QUESTIONS: Question[] = [
  ...JM25_07APR_S1_PHYSICS,
  ...JM25_07APR_S1_CHEMISTRY,
  ...JM25_07APR_S1_MATH,
];
