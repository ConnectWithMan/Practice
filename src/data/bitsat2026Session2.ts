import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG, BITSAT_SUBJECT_ORDER } from './bitsatSyllabus';
import { BITSAT_2026_S2_TEST_ID, BIT26_S2_PHYSICS } from './bitsat2026S2Physics';
import { BIT26_S2_CHEMISTRY } from './bitsat2026S2Chemistry';
import { BIT26_S2_ENG_LR } from './bitsat2026S2EngLr';
import { BIT26_S2_MATH } from './bitsat2026S2Math';

export { BITSAT_2026_S2_TEST_ID };

export const BITSAT_2026_S2_PDF_URL =
  '/assets/aistudio/bitsat_2026_session_2_pyq_b08b5696.pdf';

export const BITSAT_2026_S2_QUESTIONS: Question[] = [
  ...BIT26_S2_PHYSICS,
  ...BIT26_S2_CHEMISTRY,
  ...BIT26_S2_ENG_LR,
  ...BIT26_S2_MATH,
];

export const BITSAT_2026_S2_TEST: ExamTest = {
  id: BITSAT_2026_S2_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2026 (Session-II) Previous Year Paper',
  year: 2026,
  source: 'BITSAT 2026 Session-II Solved Paper',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2026_S2_PDF_URL,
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
  questionIds: BITSAT_2026_S2_QUESTIONS.map((q) => q.id),
};
