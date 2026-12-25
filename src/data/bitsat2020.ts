import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2020_TEST_ID, BIT20_PHYSICS } from './bitsat2020Physics';
import { BIT20_CHEMISTRY } from './bitsat2020Chemistry';
import { BIT20_ENG_LR } from './bitsat2020EngLr';
import { BIT20_MATH } from './bitsat2020Math';

export { BITSAT_2020_TEST_ID };

export const BITSAT_2020_PDF_URL = '/assets/aistudio/bitsat_pyq_2020_20431e0d.pdf';

export const BITSAT_2020_QUESTIONS: Question[] = [
  ...BIT20_PHYSICS,
  ...BIT20_CHEMISTRY,
  ...BIT20_ENG_LR,
  ...BIT20_MATH,
];

export const BITSAT_2020_TEST: ExamTest = {
  id: BITSAT_2020_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2020 Previous Year Paper',
  year: 2020,
  source: 'BITSAT 2020 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2020_PDF_URL,
  durationMinutes: 180,
  totalMarks: 450,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary:
    'Physics (40) · Chemistry (40) · English (15) · LR (10) · Maths (45) · +3 / −1 · 450 Marks (Pre-2022 Pattern)',
  sections: [...BITSAT_SUBJECT_ORDER],
  difficulty: 'Moderate',
  isFree: false,
  isPopular: true,
  isPublished: true,
  questionIds: BITSAT_2020_QUESTIONS.map((q) => q.id),
};
