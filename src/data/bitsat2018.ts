import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2018_TEST_ID, BIT18_PHYSICS } from './bitsat2018Physics';
import { BIT18_CHEMISTRY } from './bitsat2018Chemistry';
import { BIT18_ENG_LR } from './bitsat2018EngLr';
import { BIT18_MATH } from './bitsat2018Math';

export { BITSAT_2018_TEST_ID };

export const BITSAT_2018_PDF_URL = '/assets/aistudio/bitsat_pyq_2018_3dc015df.pdf';

export const BITSAT_2018_QUESTIONS: Question[] = [
  ...BIT18_PHYSICS,
  ...BIT18_CHEMISTRY,
  ...BIT18_ENG_LR,
  ...BIT18_MATH,
];

export const BITSAT_2018_TEST: ExamTest = {
  id: BITSAT_2018_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2018 Previous Year Paper',
  year: 2018,
  source: 'BITSAT 2018 Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2018_PDF_URL,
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
  questionIds: BITSAT_2018_QUESTIONS.map((q) => q.id),
};
