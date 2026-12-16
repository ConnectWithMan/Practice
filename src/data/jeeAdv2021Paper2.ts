import type { ExamTest, Question } from '../types/exam';
import { JA21_P2_PHYSICS_QUESTIONS, JEE_ADV_2021_P2_TEST_ID } from './ja21P2Physics';
import { JA21_P2_CHEMISTRY_QUESTIONS } from './ja21P2Chemistry';
import { JA21_P2_MATH_QUESTIONS } from './ja21P2Math';

export { JEE_ADV_2021_P2_TEST_ID };

export const JEE_ADV_2021_P2_TEST: ExamTest = {
  id: JEE_ADV_2021_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2021 (Paper 2)',
  year: 2021,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2021-Paper-2-PYQ-AcadXL_1aeb4858.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+4/-2 · +2/0 · +3/-1 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2021_P2_QUESTIONS: Question[] = [
  ...JA21_P2_PHYSICS_QUESTIONS,
  ...JA21_P2_CHEMISTRY_QUESTIONS,
  ...JA21_P2_MATH_QUESTIONS,
];
