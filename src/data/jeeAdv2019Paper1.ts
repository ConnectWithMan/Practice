import type { ExamTest, Question } from '../types/exam';
import { JA19_P1_PHYSICS_QUESTIONS, JEE_ADV_2019_P1_TEST_ID } from './ja19P1Physics';
import { JA19_P1_CHEMISTRY_QUESTIONS } from './ja19P1Chemistry';
import { JA19_P1_MATH_QUESTIONS } from './ja19P1Math';

export { JEE_ADV_2019_P1_TEST_ID };

export const JEE_ADV_2019_P1_TEST: ExamTest = {
  id: JEE_ADV_2019_P1_TEST_ID,
  examId: 'jee-advanced',
  type: 'pyq',
  title: 'JEE Advanced 2019 (Paper 1)',
  year: 2019,
  pdfUrl: '/assets/aistudio/JEE-Advanced-2019-Paper-1-PYQ-AcadXL_83aa7b1a.pdf',
  durationMinutes: 180,
  totalMarks: 186,
  positiveMarks: 4,
  negativeMarks: 1,
  markingSummary: '+3/-1 · +4/-1 · +3/0',
  sections: ['Physics', 'Chemistry', 'Mathematics'],
  difficulty: 'Challenging',
  isFree: true,
  isPopular: true,
  isPublished: true,
};

export const JEE_ADV_2019_P1_QUESTIONS: Question[] = [
  ...JA19_P1_PHYSICS_QUESTIONS,
  ...JA19_P1_CHEMISTRY_QUESTIONS,
  ...JA19_P1_MATH_QUESTIONS,
];
