import type { ExamTest, Question } from '../types/exam';
import { JEE_2024_09APR_S1_TEST_ID, JM24_09APR_S1_PHYSICS } from './jm24Apr09S1Physics';
import { JM24_09APR_S1_CHEMISTRY } from './jm24Apr09S1Chemistry';
import { JM24_09APR_S1_MATH } from './jm24Apr09S1Math';

export { JEE_2024_09APR_S1_TEST_ID };

export const JEE_2024_09APR_S1_PDF_URL =
  '/assets/aistudio/JEE_Main_2024__09_Apr_Shift_1__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_858c2321.pdf';

export const JEE_2024_09APR_S1_TEST: ExamTest = {
  id: JEE_2024_09APR_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2024 (09 Apr Shift 1) Previous Year Paper',
  year: 2024,
  pdfUrl: JEE_2024_09APR_S1_PDF_URL,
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

export const JEE_2024_09APR_S1_QUESTIONS: Question[] = [
  ...JM24_09APR_S1_PHYSICS,
  ...JM24_09APR_S1_CHEMISTRY,
  ...JM24_09APR_S1_MATH,
];
