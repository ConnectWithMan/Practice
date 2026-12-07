import type { ExamTest, Question } from '../types/exam';
import { JA24_P1_PHYSICS_QUESTIONS, JEE_ADV_2024_P1_TEST_ID } from './ja24P1Physics';
import { JA24_P1_CHEMISTRY_QUESTIONS } from './ja24P1Chemistry';
import { JA24_P1_MATH_QUESTIONS } from './ja24P1Math';

export { JEE_ADV_2024_P1_TEST_ID };

export const JEE_ADV_2024_P1_TEST: ExamTest = {
  id: JEE_ADV_2024_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2024 (Paper 1)',
  year: 2024,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2024-Paper-1-PYQ_9b92026e.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +4/-2 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2024_P1_QUESTIONS: Question[] = [
  ...JA24_P1_PHYSICS_QUESTIONS,
  ...JA24_P1_CHEMISTRY_QUESTIONS,
  ...JA24_P1_MATH_QUESTIONS,
];
