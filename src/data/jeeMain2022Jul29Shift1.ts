import type { ExamTest, Question } from '../types/exam';
import { JEE_2022_29JUL_S1_TEST_ID, JM22_29JUL_S1_PHYSICS } from './jm22Jul29S1Physics';
import { JM22_29JUL_S1_CHEMISTRY } from './jm22Jul29S1Chemistry';
import { JM22_29JUL_S1_MATH } from './jm22Jul29S1Math';

export { JEE_2022_29JUL_S1_TEST_ID };

export const JEE_2022_29JUL_S1_PDF_URL =
  '/assets/aistudio/jee-main-2022-29-july-s1_e3c6d575.pdf';

export const JEE_2022_29JUL_S1_TEST: ExamTest = {
  id: JEE_2022_29JUL_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2022 (29 Jul Shift 1) Previous Year Paper',
  year: 2022,
  pdfUrl: JEE_2022_29JUL_S1_PDF_URL,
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

export const JEE_2022_29JUL_S1_QUESTIONS: Question[] = [
  ...JM22_29JUL_S1_PHYSICS,
  ...JM22_29JUL_S1_CHEMISTRY,
  ...JM22_29JUL_S1_MATH,
];
