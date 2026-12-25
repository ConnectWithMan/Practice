import type { ExamTest, Question } from '../types/exam';
import { BITSAT_PHYSICS_QUESTIONS } from './bitsatPhysicsQuestions';
import { BITSAT_CHEMISTRY_QUESTIONS } from './bitsatChemistryQuestions';
import { BITSAT_MATH_QUESTIONS } from './bitsatMathQuestions';
import { BITSAT_ENG_LR_QUESTIONS } from './bitsatEngLrQuestions';
import { BITSAT_SET2_QUESTIONS } from './bitsatMock2Questions';
import { BITSAT_MODEL_BANK_PHYSICS } from './bitsatModelBankPhysics';
import { BITSAT_MODEL_BANK_CHEMISTRY } from './bitsatModelBankChemistry';
import { BITSAT_MODEL_BANK_ENG_LR } from './bitsatModelBankEngLr';
import { BITSAT_MODEL_BANK_MATH } from './bitsatModelBankMath';
import { BITSAT_FREE_MOCK_TEST_IDS, BITSAT_FULL_MOCK_TESTS } from './bitsatFullMocks';
import { BITSAT_SUBJECT_MOCK_TESTS } from './bitsatSubjectMocks';

const engSet1 = BITSAT_ENG_LR_QUESTIONS.filter((q) => q.subject === 'English Proficiency');
const lrSet1 = BITSAT_ENG_LR_QUESTIONS.filter((q) => q.subject === 'Logical Reasoning');

export const BITSAT_QUESTIONS: Question[] = [
  ...BITSAT_PHYSICS_QUESTIONS,
  ...BITSAT_CHEMISTRY_QUESTIONS,
  ...engSet1,
  ...lrSet1,
  ...BITSAT_MATH_QUESTIONS,
  ...BITSAT_SET2_QUESTIONS,
  ...BITSAT_MODEL_BANK_PHYSICS,
  ...BITSAT_MODEL_BANK_CHEMISTRY,
  ...BITSAT_MODEL_BANK_ENG_LR,
  ...BITSAT_MODEL_BANK_MATH,
];

export const BITSAT_TESTS: ExamTest[] = [
  ...BITSAT_FULL_MOCK_TESTS,
  ...BITSAT_SUBJECT_MOCK_TESTS,
];

export const BITSAT_FREE_TEST_IDS = new Set<string>([...BITSAT_FREE_MOCK_TEST_IDS]);
