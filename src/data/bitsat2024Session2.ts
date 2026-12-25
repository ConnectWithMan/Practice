import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2024_S2_TEST_ID, BIT24_S2_PHYSICS } from './bitsat2024S2Physics';
import { BIT24_S2_CHEMISTRY } from './bitsat2024S2Chemistry';
import { BIT24_S2_ENG_LR } from './bitsat2024S2EngLr';
import { BIT24_S2_MATH } from './bitsat2024S2Math';

export { BITSAT_2024_S2_TEST_ID };

export const BITSAT_2024_S2_PDF_URL =
  '/assets/aistudio/bitsat_pyq_2024_session_2_fb421170.pdf';

export const BITSAT_2024_S2_QUESTIONS: Question[] = [
  ...BIT24_S2_PHYSICS,
  ...BIT24_S2_CHEMISTRY,
  ...BIT24_S2_ENG_LR,
  ...BIT24_S2_MATH,
];

export const BITSAT_2024_S2_TEST: ExamTest = {
  id: BITSAT_2024_S2_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2024 (Session-II) Previous Year Paper',
  year: 2024,
  source: 'BITSAT 2024 Session-II Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2024_S2_PDF_URL,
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
  questionIds: BITSAT_2024_S2_QUESTIONS.map((q) => q.id),
};
