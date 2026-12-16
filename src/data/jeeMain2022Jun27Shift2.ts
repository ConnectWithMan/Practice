import type { ExamTest, Question } from '../types/exam';
import { JEE_2022_27JUN_S2_TEST_ID, JM22_27JUN_S2_PHYSICS } from './jm22Jun27S2Physics';
import { JM22_27JUN_S2_CHEMISTRY } from './jm22Jun27S2Chemistry';
import { JM22_27JUN_S2_MATH } from './jm22Jun27S2Math';

export { JEE_2022_27JUN_S2_TEST_ID };

export const JEE_2022_27JUN_S2_PDF_URL =
  '/assets/aistudio/JEE_Main_2022_-_27_June_s2_575c81fc.pdf';

export const JEE_2022_27JUN_S2_TEST: ExamTest = {
  id: JEE_2022_27JUN_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2022 (27 Jun Shift 2) Previous Year Paper',
  year: 2022,
  pdfUrl: JEE_2022_27JUN_S2_PDF_URL,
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

export const JEE_2022_27JUN_S2_QUESTIONS: Question[] = [
  ...JM22_27JUN_S2_PHYSICS,
  ...JM22_27JUN_S2_CHEMISTRY,
  ...JM22_27JUN_S2_MATH,
];
