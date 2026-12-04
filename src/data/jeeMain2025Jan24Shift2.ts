import type { ExamTest, Question } from '../types/exam';
import { JEE_2025_24JAN_S2_TEST_ID, JM25_24JAN_S2_MATH } from './jm25Jan24S2Math';
import { JM25_24JAN_S2_PHYSICS } from './jm25Jan24S2Physics';
import { JM25_24JAN_S2_CHEMISTRY } from './jm25Jan24S2Chemistry';

export { JEE_2025_24JAN_S2_TEST_ID };

export const JEE_2025_24JAN_S2_PDF_URL =
  '/assets/aistudio/JEE_Main_2025__24_Jan_Shift_2__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_d5883648.pdf';

export const JEE_2025_24JAN_S2_TEST: ExamTest = {
  id: JEE_2025_24JAN_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2025 (24 Jan Shift 2) Previous Year Paper',
  year: 2025,
  pdfUrl: JEE_2025_24JAN_S2_PDF_URL,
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

export const JEE_2025_24JAN_S2_QUESTIONS: Question[] = [
  ...JM25_24JAN_S2_MATH,
  ...JM25_24JAN_S2_PHYSICS,
  ...JM25_24JAN_S2_CHEMISTRY,
];
