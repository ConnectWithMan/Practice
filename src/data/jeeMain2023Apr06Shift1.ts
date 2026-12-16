import type { ExamTest, Question } from '../types/exam';
import { JEE_2023_06APR_S1_TEST_ID, JM23_06APR_S1_PHYSICS } from './jm23Apr06S1Physics';
import { JM23_06APR_S1_CHEMISTRY } from './jm23Apr06S1Chemistry';
import { JM23_06APR_S1_MATH } from './jm23Apr06S1Math';

export { JEE_2023_06APR_S1_TEST_ID };

export const JEE_2023_06APR_S1_PDF_URL =
  '/assets/aistudio/JEE_Main_2023__06_Apr_Shift_1__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_07ab9eea.pdf';

export const JEE_2023_06APR_S1_TEST: ExamTest = {
  id: JEE_2023_06APR_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2023 (06 Apr Shift 1) Previous Year Paper',
  year: 2023,
  pdfUrl: JEE_2023_06APR_S1_PDF_URL,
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

export const JEE_2023_06APR_S1_QUESTIONS: Question[] = [
  ...JM23_06APR_S1_PHYSICS,
  ...JM23_06APR_S1_CHEMISTRY,
  ...JM23_06APR_S1_MATH,
];
