import type { ExamTest, Question } from '../types/exam';
import { JA25_P1_PHYSICS_QUESTIONS, JEE_ADV_2025_P1_TEST_ID } from './ja25P1Physics';
import { JA25_P1_CHEMISTRY_QUESTIONS } from './ja25P1Chemistry';
import { JA25_P1_MATH_QUESTIONS } from './ja25P1Math';

export { JEE_ADV_2025_P1_TEST_ID };

export const JEE_ADV_2025_P1_TEST: ExamTest = {
  id: JEE_ADV_2025_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2025 (Paper 1)',
  year: 2025,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2025-Paper-1-PYQ-AcadXL_152b8ecd.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +4/-2 · +4/0 · +4/-1',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2025_P1_QUESTIONS: Question[] = [
  ...JA25_P1_PHYSICS_QUESTIONS,
  ...JA25_P1_CHEMISTRY_QUESTIONS,
  ...JA25_P1_MATH_QUESTIONS,
];
