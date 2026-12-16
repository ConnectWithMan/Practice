import type { ExamTest, Question } from '../types/exam';
import { JEE_2026_02APR_S1_TEST_ID, JM26_02APR_S1_PHYSICS } from './jm26Apr02S1Physics';
import { JM26_02APR_S1_CHEMISTRY } from './jm26Apr02S1Chemistry';
import { JM26_02APR_S1_MATH } from './jm26Apr02S1Math';

export { JEE_2026_02APR_S1_TEST_ID };

export const JEE_2026_02APR_S1_PDF_URL =
  '/assets/aistudio/JEE-Main-2026-02-April-Shift-1-PYQ-AcadXL_dda82080.pdf';

export const JEE_2026_02APR_S1_TEST: ExamTest = {
  id: JEE_2026_02APR_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2026 (02 Apr Shift 1) Previous Year Paper',
  year: 2026,
  pdfUrl: JEE_2026_02APR_S1_PDF_URL,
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

export const JEE_2026_02APR_S1_QUESTIONS: Question[] = [
  ...JM26_02APR_S1_PHYSICS,
  ...JM26_02APR_S1_CHEMISTRY,
  ...JM26_02APR_S1_MATH,
];
