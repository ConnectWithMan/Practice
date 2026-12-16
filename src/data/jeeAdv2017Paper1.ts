import type { ExamTest, Question } from '../types/exam';
import { JA17_P1_PHYSICS_QUESTIONS, JEE_ADV_2017_P1_TEST_ID } from './ja17P1Physics';
import { JA17_P1_CHEMISTRY_QUESTIONS } from './ja17P1Chemistry';
import { JA17_P1_MATH_QUESTIONS } from './ja17P1Math';

export { JEE_ADV_2017_P1_TEST_ID };

export const JEE_ADV_2017_P1_TEST: ExamTest = {
  id: JEE_ADV_2017_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2017 (Paper 1)',
  year: 2017,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2017-Paper-1-PYQ-AcadXL_5e08e515.pdf',
  durationMinutes: 180,
  totalMarks: 183,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+4/-2 · +3/0 · +3/-1',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2017_P1_QUESTIONS: Question[] = [
  ...JA17_P1_PHYSICS_QUESTIONS,
  ...JA17_P1_CHEMISTRY_QUESTIONS,
  ...JA17_P1_MATH_QUESTIONS,
];
