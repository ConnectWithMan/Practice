import type { ExamTest, Question } from '../types/exam';
import { JEE_2026_04APR_S2_TEST_ID, JM26_04APR_S2_PHYSICS } from './jm26Apr04S2Physics';
import { JM26_04APR_S2_CHEMISTRY } from './jm26Apr04S2Chemistry';
import { JM26_04APR_S2_MATH } from './jm26Apr04S2Math';

export { JEE_2026_04APR_S2_TEST_ID };

export const JEE_2026_04APR_S2_PDF_URL =
  '/assets/aistudio/JEE-Main-2026-04-April-Shift-2-PYQ-AcadXL_8c0bff3e.pdf';

export const JEE_2026_04APR_S2_TEST: ExamTest = {
  id: JEE_2026_04APR_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2026 (04 Apr Shift 2) Previous Year Paper',
  year: 2026,
  pdfUrl: JEE_2026_04APR_S2_PDF_URL,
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

export const JEE_2026_04APR_S2_QUESTIONS: Question[] = [
  ...JM26_04APR_S2_PHYSICS,
  ...JM26_04APR_S2_CHEMISTRY,
  ...JM26_04APR_S2_MATH,
];
