import type { ExamTest, Question } from '../types/exam';
import { JA23_P2_PHYSICS_QUESTIONS, JEE_ADV_2023_P2_TEST_ID } from './ja23P2Physics';
import { JA23_P2_CHEMISTRY_QUESTIONS } from './ja23P2Chemistry';
import { JA23_P2_MATH_QUESTIONS } from './ja23P2Math';

export { JEE_ADV_2023_P2_TEST_ID };

export const JEE_ADV_2023_P2_TEST: ExamTest = {
  id: JEE_ADV_2023_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2023 (Paper 2)',
  year: 2023,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2023-Paper-2-PYQ_f1b498b2.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +4/-2 · +4/0 · +3/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2023_P2_QUESTIONS: Question[] = [
  ...JA23_P2_PHYSICS_QUESTIONS,
  ...JA23_P2_CHEMISTRY_QUESTIONS,
  ...JA23_P2_MATH_QUESTIONS,
];
