import type { ExamTest, Question } from '../types/exam';
import { JEE_2025_28JAN_S1_TEST_ID, JM25_28JAN_S1_MATH } from './jm25Jan28S1Math';
import { JM25_28JAN_S1_PHYSICS } from './jm25Jan28S1Physics';
import { JM25_28JAN_S1_CHEMISTRY } from './jm25Jan28S1Chemistry';

export { JEE_2025_28JAN_S1_TEST_ID };

export const JEE_2025_28JAN_S1_PDF_URL =
  '/assets/aistudio/JEE_Main_2025__28_Jan_Shift_1__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_38d87f95.pdf';

export const JEE_2025_28JAN_S1_TEST: ExamTest = {
  id: JEE_2025_28JAN_S1_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2025 (28 Jan Shift 1) Previous Year Paper',
  year: 2025,
  pdfUrl: JEE_2025_28JAN_S1_PDF_URL,
  durationMinutes: 180,
  totalMarks: 300,
  positiveMarks: 4,
  negativeMarks: 1,
  sections: ['Mathematics', 'Physics', 'Chemistry'],
  difficulty: 'Moderate',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_2025_28JAN_S1_QUESTIONS: Question[] = [
  ...JM25_28JAN_S1_MATH,
  ...JM25_28JAN_S1_PHYSICS,
  ...JM25_28JAN_S1_CHEMISTRY,
];
