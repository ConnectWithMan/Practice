import type { ExamTest, Question } from '../types/exam';
import { JA21_P1_PHYSICS_QUESTIONS, JEE_ADV_2021_P1_TEST_ID } from './ja21P1Physics';
import { JA21_P1_CHEMISTRY_QUESTIONS } from './ja21P1Chemistry';
import { JA21_P1_MATH_QUESTIONS } from './ja21P1Math';

export { JEE_ADV_2021_P1_TEST_ID };

export const JEE_ADV_2021_P1_TEST: ExamTest = {
  id: JEE_ADV_2021_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2021 (Paper 1)',
  year: 2021,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2021-Paper-1-PYQ-AcadXL_53c6cd29.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +2/0 · +4/-2 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2021_P1_QUESTIONS: Question[] = [
  ...JA21_P1_PHYSICS_QUESTIONS,
  ...JA21_P1_CHEMISTRY_QUESTIONS,
  ...JA21_P1_MATH_QUESTIONS,
];
