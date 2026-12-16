import type { ExamTest, Question } from '../types/exam';
import { JA19_P2_PHYSICS_QUESTIONS, JEE_ADV_2019_P2_TEST_ID } from './ja19P2Physics';
import { JA19_P2_CHEMISTRY_QUESTIONS } from './ja19P2Chemistry';
import { JA19_P2_MATH_QUESTIONS } from './ja19P2Math';

export { JEE_ADV_2019_P2_TEST_ID };

export const JEE_ADV_2019_P2_TEST: ExamTest = {
  id: JEE_ADV_2019_P2_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2019 (Paper 2)',
  year: 2019,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2019-Paper-2-PYQ-AcadXL_d15cad47.pdf',
  durationMinutes: 180,
  totalMarks: 186,
  positiveMarks: 4,
  negativeMarks: 1,
  markingSummary: '+4/-1 · +3/0 · +3/-1',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2019_P2_QUESTIONS: Question[] = [
  ...JA19_P2_PHYSICS_QUESTIONS,
  ...JA19_P2_CHEMISTRY_QUESTIONS,
  ...JA19_P2_MATH_QUESTIONS,
];
