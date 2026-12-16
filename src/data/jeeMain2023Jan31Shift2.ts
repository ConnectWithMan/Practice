import type { ExamTest, Question } from '../types/exam';
import { JEE_2023_31JAN_S2_TEST_ID, JM23_31JAN_S2_PHYSICS } from './jm23Jan31S2Physics';
import { JM23_31JAN_S2_CHEMISTRY } from './jm23Jan31S2Chemistry';
import { JM23_31JAN_S2_MATH } from './jm23Jan31S2Math';

export { JEE_2023_31JAN_S2_TEST_ID };

export const JEE_2023_31JAN_S2_PDF_URL =
  '/assets/aistudio/JEE_Main_2023__31_Jan_Shift_2__Previous_Year_Paper_with_Answer_Keys_-_MathonGo_082f7203.pdf';

export const JEE_2023_31JAN_S2_TEST: ExamTest = {
  id: JEE_2023_31JAN_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2023 (31 Jan Shift 2) Previous Year Paper',
  year: 2023,
  pdfUrl: JEE_2023_31JAN_S2_PDF_URL,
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

export const JEE_2023_31JAN_S2_QUESTIONS: Question[] = [
  ...JM23_31JAN_S2_PHYSICS,
  ...JM23_31JAN_S2_CHEMISTRY,
  ...JM23_31JAN_S2_MATH,
];
