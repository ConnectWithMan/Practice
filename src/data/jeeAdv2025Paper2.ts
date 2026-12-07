import type { ExamTest, Question } from '../types/exam';
import { JA25_P2_PHYSICS_QUESTIONS, JEE_ADV_2025_P2_TEST_ID } from './ja25P2Physics';
import { JA25_P2_CHEMISTRY_QUESTIONS } from './ja25P2Chemistry';
import { JA25_P2_MATH_QUESTIONS } from './ja25P2Math';

export { JEE_ADV_2025_P2_TEST_ID };

export const JEE_ADV_2025_P2_TEST: ExamTest = {
  id: JEE_ADV_2025_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2025 (Paper 2)',
  year: 2025,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2025-Paper-2-PYQ-Questions-AcadXL_db7e6625.pdf',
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

export const JEE_ADV_2025_P2_QUESTIONS: Question[] = [
  ...JA25_P2_PHYSICS_QUESTIONS,
  ...JA25_P2_CHEMISTRY_QUESTIONS,
  ...JA25_P2_MATH_QUESTIONS,
];
