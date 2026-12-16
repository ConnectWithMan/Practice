import type { ExamTest, Question } from '../types/exam';
import { JA17_P2_PHYSICS_QUESTIONS, JEE_ADV_2017_P2_TEST_ID } from './ja17P2Physics';
import { JA17_P2_CHEMISTRY_QUESTIONS } from './ja17P2Chemistry';
import { JA17_P2_MATH_QUESTIONS } from './ja17P2Math';

export { JEE_ADV_2017_P2_TEST_ID };

export const JEE_ADV_2017_P2_TEST: ExamTest = {
  id: JEE_ADV_2017_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2017 (Paper 2)',
  year: 2017,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2017-Paper-2-PYQ-AcadXL_9fa2d7a6.pdf',
  durationMinutes: 180,
  totalMarks: 183,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +4/-2 · +3/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2017_P2_QUESTIONS: Question[] = [
  ...JA17_P2_PHYSICS_QUESTIONS,
  ...JA17_P2_CHEMISTRY_QUESTIONS,
  ...JA17_P2_MATH_QUESTIONS,
];
