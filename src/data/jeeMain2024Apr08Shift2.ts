import type { ExamTest, Question } from '../types/exam';
import { JEE_2024_08APR_S2_TEST_ID, JM24_08APR_S2_PHYSICS } from './jm24Apr08S2Physics';
import { JM24_08APR_S2_CHEMISTRY } from './jm24Apr08S2Chemistry';
import { JM24_08APR_S2_MATH } from './jm24Apr08S2Math';

export { JEE_2024_08APR_S2_TEST_ID };

export const JEE_2024_08APR_S2_PDF_URL =
  '/assets/aistudio/JEE_Main_2024__08_Apr_Shift_2__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_9d9f8adb.pdf';

export const JEE_2024_08APR_S2_TEST: ExamTest = {
  id: JEE_2024_08APR_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2024 (08 Apr Shift 2) Previous Year Paper',
  year: 2024,
  pdfUrl: JEE_2024_08APR_S2_PDF_URL,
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

export const JEE_2024_08APR_S2_QUESTIONS: Question[] = [
  ...JM24_08APR_S2_PHYSICS,
  ...JM24_08APR_S2_CHEMISTRY,
  ...JM24_08APR_S2_MATH,
];
