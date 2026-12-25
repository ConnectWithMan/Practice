import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2021_TEST_ID, BIT21_PHYSICS } from './bitsat2021Physics';
import { BIT21_CHEMISTRY } from './bitsat2021Chemistry';
import { BIT21_ENG_LR } from './bitsat2021EngLr';
import { BIT21_MATH } from './bitsat2021Math';

export { BITSAT_2021_TEST_ID };

export const BITSAT_2021_PDF_URL = '/assets/aistudio/bitsat_pyq_2021_b6ab165a.pdf';

export const BITSAT_2021_QUESTIONS: Question[] = [
  ...BIT21_PHYSICS,
  ...BIT21_CHEMISTRY,
  ...BIT21_ENG_LR,
  ...BIT21_MATH,
];

export const BITSAT_2021_TEST: ExamTest = {
  id: BITSAT_2021_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2021 Previous Year Paper',
  year: 2021,
  source: 'BITSAT 2021 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2021_PDF_URL,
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
  questionIds: BITSAT_2021_QUESTIONS.map((q) => q.id),
};
