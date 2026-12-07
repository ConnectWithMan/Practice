import type { ExamTest, Question } from '../types/exam';
import { JA22_P1_PHYSICS_QUESTIONS, JEE_ADV_2022_P1_TEST_ID } from './ja22P1Physics';
import { JA22_P1_CHEMISTRY_QUESTIONS } from './ja22P1Chemistry';
import { JA22_P1_MATH_QUESTIONS } from './ja22P1Math';

export { JEE_ADV_2022_P1_TEST_ID };

export const JEE_ADV_2022_P1_TEST: ExamTest = {
  id: JEE_ADV_2022_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2022 (Paper 1)',
  year: 2022,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2022-Paper-1-PYQ-AcadXL_b0e5d453.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/0 · +4/-2 · +3/-1',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2022_P1_QUESTIONS: Question[] = [
  ...JA22_P1_PHYSICS_QUESTIONS,
  ...JA22_P1_CHEMISTRY_QUESTIONS,
  ...JA22_P1_MATH_QUESTIONS,
];
