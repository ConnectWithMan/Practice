import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2022_TEST_ID, BIT22_PHYSICS } from './bitsat2022Physics';
import { BIT22_CHEMISTRY } from './bitsat2022Chemistry';
import { BIT22_ENG_LR } from './bitsat2022EngLr';
import { BIT22_MATH } from './bitsat2022Math';

export { BITSAT_2022_TEST_ID };

export const BITSAT_2022_PDF_URL = '/assets/aistudio/bitsat_pyq_2022_65bf34c5.pdf';

export const BITSAT_2022_QUESTIONS: Question[] = [
  ...BIT22_PHYSICS,
  ...BIT22_CHEMISTRY,
  ...BIT22_ENG_LR,
  ...BIT22_MATH,
];

export const BITSAT_2022_TEST: ExamTest = {
  id: BITSAT_2022_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2022 Previous Year Paper',
  year: 2022,
  source: 'BITSAT 2022 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2022_PDF_URL,
  durationMinutes: 180,
  totalMarks: 390,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary:
    'Physics (30) · Chemistry (30) · English (10) · LR (20) · Maths (40) · +3 / −1 · 390 Marks',
  sections: [...BITSAT_SUBJECT_ORDER],
  difficulty: 'Moderate',
  isFree: false,
  isPopular: true,
  isPublished: true,
  questionIds: BITSAT_2022_QUESTIONS.map((q) => q.id),
};
