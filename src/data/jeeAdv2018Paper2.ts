import type { ExamTest, Question } from '../types/exam';
import { JA18_P2_PHYSICS_QUESTIONS, JEE_ADV_2018_P2_TEST_ID } from './ja18P2Physics';
import { JA18_P2_CHEMISTRY_QUESTIONS } from './ja18P2Chemistry';
import { JA18_P2_MATH_QUESTIONS } from './ja18P2Math';

export { JEE_ADV_2018_P2_TEST_ID };

export const JEE_ADV_2018_P2_TEST: ExamTest = {
  id: JEE_ADV_2018_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2018 (Paper 2)',
  year: 2018,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2018-Paper-2-PYQ-AcadXL_124cb87f.pdf',
  durationMinutes: 180,
  totalMarks: 180,
  positiveMarks: 4,
  negativeMarks: 2,
  markingSummary: '+4/-2 · +3/0 · +3/-1',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2018_P2_QUESTIONS: Question[] = [
  ...JA18_P2_PHYSICS_QUESTIONS,
  ...JA18_P2_CHEMISTRY_QUESTIONS,
  ...JA18_P2_MATH_QUESTIONS,
];
