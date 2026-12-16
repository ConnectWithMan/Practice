import type { ExamTest, Question } from '../types/exam';
import { JEE_2026_23JAN_S2_TEST_ID, JM26_23JAN_S2_PHYSICS } from './jm26Jan23S2Physics';
import { JM26_23JAN_S2_CHEMISTRY } from './jm26Jan23S2Chemistry';
import { JM26_23JAN_S2_MATH } from './jm26Jan23S2Math';

export { JEE_2026_23JAN_S2_TEST_ID };

export const JEE_2026_23JAN_S2_PDF_URL =
  '/assets/aistudio/JEE-Main-2026-23-January-Shift-2-PYQ-AcadXL_4f30e0f0.pdf';

export const JEE_2026_23JAN_S2_TEST: ExamTest = {
  id: JEE_2026_23JAN_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2026 (23 Jan Shift 2) Previous Year Paper',
  year: 2026,
  pdfUrl: JEE_2026_23JAN_S2_PDF_URL,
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

export const JEE_2026_23JAN_S2_QUESTIONS: Question[] = [
  ...JM26_23JAN_S2_PHYSICS,
  ...JM26_23JAN_S2_CHEMISTRY,
  ...JM26_23JAN_S2_MATH,
];
