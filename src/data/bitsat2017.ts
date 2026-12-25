import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2017_TEST_ID, BIT17_PHYSICS } from './bitsat2017Physics';
import { BIT17_CHEMISTRY } from './bitsat2017Chemistry';
import { BIT17_ENG_LR } from './bitsat2017EngLr';
import { BIT17_MATH } from './bitsat2017Math';

export { BITSAT_2017_TEST_ID };

export const BITSAT_2017_PDF_URL = '/assets/aistudio/bitsat_pyq_2017_f1ed76c3.pdf';

export const BITSAT_2017_QUESTIONS: Question[] = [
  ...BIT17_PHYSICS,
  ...BIT17_CHEMISTRY,
  ...BIT17_ENG_LR,
  ...BIT17_MATH,
];

export const BITSAT_2017_TEST: ExamTest = {
  id: BITSAT_2017_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2017 Previous Year Paper',
  year: 2017,
  source: 'BITSAT 2017 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2017_PDF_URL,
  durationMinutes: 180,
  totalMarks: 450,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary:
    'Physics (40) · Chemistry (40) · English (10) · LR (15) · Maths (45) · +3 / −1 · 450 Marks (Pre-2022 Pattern)',
  sections: [...BITSAT_SUBJECT_ORDER],
  difficulty: 'Moderate',
  isFree: false,
  isPopular: true,
  isPublished: true,
  questionIds: BITSAT_2017_QUESTIONS.map((q) => q.id),
};
