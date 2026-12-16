import type { ExamTest, Question } from '../types/exam';
import { JA20_P1_PHYSICS_QUESTIONS, JEE_ADV_2020_P1_TEST_ID } from './ja20P1Physics';
import { JA20_P1_CHEMISTRY_QUESTIONS } from './ja20P1Chemistry';
import { JA20_P1_MATH_QUESTIONS } from './ja20P1Math';

export { JEE_ADV_2020_P1_TEST_ID };

export const JEE_ADV_2020_P1_TEST: ExamTest = {
  id: JEE_ADV_2020_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2020 (Paper 1)',
  year: 2020,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2020-Paper-1-PYQ-AcadXL_28002c80.pdf',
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

export const JEE_ADV_2020_P1_QUESTIONS: Question[] = [
  ...JA20_P1_PHYSICS_QUESTIONS,
  ...JA20_P1_CHEMISTRY_QUESTIONS,
  ...JA20_P1_MATH_QUESTIONS,
];
