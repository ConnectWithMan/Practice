import type { ExamTest, Question } from '../types/exam';
import { JEE_2022_25JUL_S2_TEST_ID, JM22_25JUL_S2_PHYSICS } from './jm22Jul25S2Physics';
import { JM22_25JUL_S2_CHEMISTRY } from './jm22Jul25S2Chemistry';
import { JM22_25JUL_S2_MATH } from './jm22Jul25S2Math';

export { JEE_2022_25JUL_S2_TEST_ID };

export const JEE_2022_25JUL_S2_PDF_URL =
  '/assets/aistudio/jee-main-2022-25-july-s2_126fe6b8.pdf';

export const JEE_2022_25JUL_S2_TEST: ExamTest = {
  id: JEE_2022_25JUL_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2022 (25 Jul Shift 2) Previous Year Paper',
  year: 2022,
  pdfUrl: JEE_2022_25JUL_S2_PDF_URL,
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

export const JEE_2022_25JUL_S2_QUESTIONS: Question[] = [
  ...JM22_25JUL_S2_PHYSICS,
  ...JM22_25JUL_S2_CHEMISTRY,
  ...JM22_25JUL_S2_MATH,
];
