import type { ExamTest, Question } from '../types/exam';
import { JA20_P2_PHYSICS_QUESTIONS, JEE_ADV_2020_P2_TEST_ID } from './ja20P2Physics';
import { JA20_P2_CHEMISTRY_QUESTIONS } from './ja20P2Chemistry';
import { JA20_P2_MATH_QUESTIONS } from './ja20P2Math';

export { JEE_ADV_2020_P2_TEST_ID };

export const JEE_ADV_2020_P2_TEST: ExamTest = {
  id: JEE_ADV_2020_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2020 (Paper 2)',
  year: 2020,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2020-Paper-2-PYQ-AcadXL_e4ab225b.pdf',
  durationMinutes: 180,
  totalMarks: 198,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+3/-1 · +4/-2 · +4/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2020_P2_QUESTIONS: Question[] = [
  ...JA20_P2_PHYSICS_QUESTIONS,
  ...JA20_P2_CHEMISTRY_QUESTIONS,
  ...JA20_P2_MATH_QUESTIONS,
];
