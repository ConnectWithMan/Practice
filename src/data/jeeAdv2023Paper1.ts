import type { ExamTest, Question } from '../types/exam';
import { JA23_P1_PHYSICS_QUESTIONS, JEE_ADV_2023_P1_TEST_ID } from './ja23P1Physics';
import { JA23_P1_CHEMISTRY_QUESTIONS } from './ja23P1Chemistry';
import { JA23_P1_MATH_QUESTIONS } from './ja23P1Math';

export { JEE_ADV_2023_P1_TEST_ID };

export const JEE_ADV_2023_P1_TEST: ExamTest = {
  id: JEE_ADV_2023_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2023 (Paper 1)',
  year: 2023,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2023-Paper-1-PYQ_fb8c1a8f.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+4/-2 · +3/-1 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2023_P1_QUESTIONS: Question[] = [
  ...JA23_P1_PHYSICS_QUESTIONS,
  ...JA23_P1_CHEMISTRY_QUESTIONS,
  ...JA23_P1_MATH_QUESTIONS,
];
