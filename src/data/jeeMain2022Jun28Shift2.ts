import type { ExamTest, Question } from '../types/exam';
import { JEE_2022_28JUN_S2_TEST_ID, JM22_28JUN_S2_PHYSICS } from './jm22Jun28S2Physics';
import { JM22_28JUN_S2_CHEMISTRY } from './jm22Jun28S2Chemistry';
import { JM22_28JUN_S2_MATH } from './jm22Jun28S2Math';

export { JEE_2022_28JUN_S2_TEST_ID };

export const JEE_2022_28JUN_S2_PDF_URL =
  '/assets/aistudio/JEE_Main_2022_-_28_June_s2_78d18da4.pdf';

export const JEE_2022_28JUN_S2_TEST: ExamTest = {
  id: JEE_2022_28JUN_S2_TEST_ID,
  examId: 'jee-main',
  type: 'pyq',
  title: 'JEE Main 2022 (28 Jun Shift 2) Previous Year Paper',
  year: 2022,
  pdfUrl: JEE_2022_28JUN_S2_PDF_URL,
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

export const JEE_2022_28JUN_S2_QUESTIONS: Question[] = [
  ...JM22_28JUN_S2_PHYSICS,
  ...JM22_28JUN_S2_CHEMISTRY,
  ...JM22_28JUN_S2_MATH,
];
