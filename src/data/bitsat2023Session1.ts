import type { ExamTest, Question } from '../types/exam';
import { BITSAT_EXAM_CONFIG } from './bitsatSyllabus';
import { BITSAT_2023_S1_TEST_ID, BIT23_S1_PHYSICS } from './bitsat2023S1Physics';

export { BITSAT_2023_S1_TEST_ID };

export const BITSAT_2023_S1_PDF_URL =
  '/assets/aistudio/bitsat_pyq_2023_session_1_6735b167.pdf';

export const BITSAT_2023_S1_QUESTIONS: Question[] = [...BIT23_S1_PHYSICS];

export const BITSAT_2023_S1_TEST: ExamTest = {
  id: BITSAT_2023_S1_TEST_ID,
  examId: BITSAT_EXAM_CONFIG.examId,
  seriesId: BITSAT_EXAM_CONFIG.seriesId,
  type: 'pyq',
  title: 'BITSAT 2023 (Session-I) Physics Paper',
  year: 2023,
  source: 'BITSAT 2023 Session-I Solved Paper (Physics)',
  syllabusTrack: 'BITSAT',
  pdfUrl: BITSAT_2023_S1_PDF_URL,
  durationMinutes: 45,
  totalMarks: 90,
  positiveMarks: 3,
  negativeMarks: 1,
  markingSummary: 'Physics (30 Qs) · +3 / −1 · 90 Marks (Physics section paper from PDF)',
  sections: ['Physics'],
  difficulty: 'Moderate',
  isFree: false,
  isPopular: false,
  isPublished: true,
  questionIds: BITSAT_2023_S1_QUESTIONS.map((q) => q.id),
};
