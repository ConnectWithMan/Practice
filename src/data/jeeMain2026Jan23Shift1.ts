import type { ExamTest, Question } from '../types/exam';
import { JEE_2026_23JAN_S1_TEST_ID, JM26_23JAN_S1_PHYSICS } from './jm26Jan23S1Physics';
import { JM26_23JAN_S1_CHEMISTRY } from './jm26Jan23S1Chemistry';
import { JM26_23JAN_S1_MATH } from './jm26Jan23S1Math';

export { JEE_2026_23JAN_S1_TEST_ID };

export const JEE_2026_23JAN_S1_PDF_URL =
  '/assets/aistudio/JEE-Main-2026-23-January-Shift-1-PYQ-AcadXL_bfb511b8.pdf';

export const JEE_2026_23JAN_S1_TEST: ExamTest = {
  id: JEE_2026_23JAN_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2026 (23 Jan Shift 1) Previous Year Paper',
  year: 2026,
  pdfUrl: JEE_2026_23JAN_S1_PDF_URL,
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

export const JEE_2026_23JAN_S1_QUESTIONS: Question[] = [
  ...JM26_23JAN_S1_PHYSICS,
  ...JM26_23JAN_S1_CHEMISTRY,
  ...JM26_23JAN_S1_MATH,
];
