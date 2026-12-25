import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2019_TEST_ID, BIT19_PHYSICS } from './bitsat2019Physics';
import { BIT19_CHEMISTRY } from './bitsat2019Chemistry';
import { BIT19_ENG_LR } from './bitsat2019EngLr';
import { BIT19_MATH } from './bitsat2019Math';

export { BITSAT_2019_TEST_ID };

export const BITSAT_2019_PDF_URL = '/assets/aistudio/bitsat_pyq_2019_494c6183.pdf';

export const BITSAT_2019_QUESTIONS: Question[] = [
  ...BIT19_PHYSICS,
  ...BIT19_CHEMISTRY,
  ...BIT19_ENG_LR,
  ...BIT19_MATH,
];

export const BITSAT_2019_TEST: ExamTest = {
  id: BITSAT_2019_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2019 Previous Year Paper',
  year: 2019,
  source: 'BITSAT 2019 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2019_PDF_URL,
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
  questionIds: BITSAT_2019_QUESTIONS.map((q) => q.id),
};
