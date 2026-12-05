import type { ExamTest, Question } from '../types/exam';
import { JA26_P2_PHYSICS_QUESTIONS, JEE_ADV_2026_P2_TEST_ID } from './ja26P2Physics';
import { JA26_P2_CHEMISTRY_QUESTIONS } from './ja26P2Chemistry';
import { JA26_P2_MATH_QUESTIONS } from './ja26P2Math';

export { JEE_ADV_2026_P2_TEST_ID };

export const JEE_ADV_2026_P2_TEST: ExamTest = {
  id: JEE_ADV_2026_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2026 (Paper 2)',
  year: 2026,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2026-Paper-2-PYQ-Questions-AcadXL_312475be.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 1,
  markingSummary: '+3/-1 · +4/-1 · +4/0 · +2/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2026_P2_QUESTIONS: Question[] = [
  ...JA26_P2_PHYSICS_QUESTIONS,
  ...JA26_P2_CHEMISTRY_QUESTIONS,
  ...JA26_P2_MATH_QUESTIONS,
];
