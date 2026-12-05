import type { ExamTest, Question } from '../types/exam';
import { JA26_P1_PHYSICS_QUESTIONS, JEE_ADV_2026_P1_TEST_ID } from './ja26P1Physics';
import { JA26_P1_CHEMISTRY_QUESTIONS } from './ja26P1Chemistry';
import { JA26_P1_MATH_QUESTIONS } from './ja26P1Math';

export { JEE_ADV_2026_P1_TEST_ID };

export const JEE_ADV_2026_P1_TEST: ExamTest = {
  id: JEE_ADV_2026_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2026 (Paper 1)',
  year: 2026,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2026-Paper-1-PYQ-Questions-AcadXL_447361a6.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 1,
  markingSummary: '+3/-1 · +4/-1 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2026_P1_QUESTIONS: Question[] = [
  ...JA26_P1_PHYSICS_QUESTIONS,
  ...JA26_P1_CHEMISTRY_QUESTIONS,
  ...JA26_P1_MATH_QUESTIONS,
];
