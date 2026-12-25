import { Exam, ExamTest, Question, SyllabusTrack, TestAttempt } from '../types/exam';
import {
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  getQuestionsForTest,
  isAnswerCorrect,
  isQuestionAnswered,
} from '../data/seedCatalog';
import { resolveSyllabusMapping } from '../data/jeeSyllabus';
import { resolveBitsatSyllabusUnit } from '../data/bitsatSyllabus';

export type QuestionOutcome = 'correct' | 'incorrect' | 'unanswered';
export type ChapterMasteryStatus = 'Strong' | 'Developing' | 'Weak' | 'Unattempted';
export type BlunderCategory =
  | 'rush_blunder'
  | 'time_trap'
  | 'concept_gap'
  | 'overtime_correct'
  | 'fast_correct'
  | 'skipped_drain'
  | 'skipped_quick';

export interface BlunderBucketStat {
  category: BlunderCategory;
  label: string;
  description: string;
  count: number;
  totalTimeSec: number;
  marksImpact: number;
}

export interface BlunderBreakdownSummary {
  targetPaceSec: number;
  totalTimedQuestions: number;
  hasTimingData: boolean;
  buckets: BlunderBucketStat[];
  byCategory: Record<BlunderCategory, BlunderBucketStat>;
}

export interface SubjectPerformanceMetric {
  subject: string;
  score: number;
  maxScore: number;
  scorePercent: number;
  grossPositiveMarks: number;
  negativeMarksLost: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  attempted: number;
  total: number;
  accuracy: number;
  totalTimeSec: number;
  avgTimeSec: number;
}

export interface ChapterPerformanceMetric {
  key: string;
  subject: string;
  chapter: string;
  syllabusUnit: string;
  syllabusTrack: SyllabusTrack;
  classLevel: string;
  score: number;
  maxScore: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  attempted: number;
  total: number;
  accuracy: number;
  totalTimeSec: number;
  avgTimeSec: number;
  status: ChapterMasteryStatus;
}

export interface QuestionTimingPoint {
  index: number;
  label: string;
  questionId: string;
  subject: string;
  chapter: string;
  topic: string;
  difficulty: string;
  outcome: QuestionOutcome;
  marksAwarded: number;
  seconds: number;
  blunderCategory: BlunderCategory;
}

export interface DifficultyPerformanceMetric {
  difficulty: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  attempted: number;
  accuracy: number;
  score: number;
  maxScore: number;
  avgTimeSec: number;
}

export interface QuestionTypePerformanceMetric {
  typeKey: string;
  label: string;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  attempted: number;
  accuracy: number;
  score: number;
  maxScore: number;
  avgTimeSec: number;
}

export interface CumulativeScorePoint {
  index: number;
  label: string;
  subject: string;
  chapter: string;
  outcome: QuestionOutcome;
  marksAwarded: number;
  runningScore: number;
  maxPossibleSoFar: number;
}

export interface TimeBucketMetric {
  bucket: string;
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
}

export interface MasteryDistributionSlice {
  name: ChapterMasteryStatus;
  value: number;
  color: string;
}

export interface AttemptPerformanceAnalysis {
  summary: {
    netScore: number;
    grossPositiveMarks: number;
    negativeMarksLost: number;
    maxScore: number;
    scorePercent: number;
    accuracy: number;
    attemptRate: number;
    correctCount: number;
    incorrectCount: number;
    unansweredCount: number;
    totalQuestions: number;
    elapsedSeconds: number;
    avgTimePerQuestion: number;
    avgTimeCorrect: number;
    avgTimeWrong: number;
    wastedTimeSeconds: number;
    fastestQuestion: QuestionTimingPoint | null;
    slowestQuestion: QuestionTimingPoint | null;
  };
  subjects: SubjectPerformanceMetric[];
  chapters: ChapterPerformanceMetric[];
  weakChapters: ChapterPerformanceMetric[];
  strongChapters: ChapterPerformanceMetric[];
  questionTimings: QuestionTimingPoint[];
  difficultyBreakdown: DifficultyPerformanceMetric[];
  questionTypeBreakdown: QuestionTypePerformanceMetric[];
  cumulativeScoreCurve: CumulativeScorePoint[];
  timeBuckets: TimeBucketMetric[];
  masteryDistribution: MasteryDistributionSlice[];
  blunderBreakdown: BlunderBreakdownSummary;
}

export interface AttemptProgressPoint {
  attemptId: string;
  label: string;
  shortDate: string;
  testTitle: string;
  examName: string;
  score: number;
  maxScore: number;
  scorePercent: number;
  accuracy: number;
  avgTimePerQuestion: number;
  elapsedSeconds: number;
  negativeMarksLost: number;
}

export interface OverallPerformanceAnalysis {
  overall: {
    completedTests: number;
    totalQuestionsSeen: number;
    totalQuestionsAttempted: number;
    totalCorrect: number;
    totalIncorrect: number;
    totalUnanswered: number;
    overallAccuracy: number;
    avgScorePercent: number;
    bestScorePercent: number;
    totalNegativeLost: number;
    avgTimePerQuestion: number;
    totalStudySeconds: number;
    scoreTrendDelta: number | null;
    accuracyTrendDelta: number | null;
  };
  progressSeries: AttemptProgressPoint[];
  subjectPerformance: SubjectPerformanceMetric[];
  allChapters: ChapterPerformanceMetric[];
  weakChapters: ChapterPerformanceMetric[];
  developingChapters: ChapterPerformanceMetric[];
  strongChapters: ChapterPerformanceMetric[];
  pacing: {
    overallAvgSec: number;
    avgCorrectSec: number;
    avgWrongSec: number;
    avgSkippedSec: number;
    wastedTimeSec: number;
  };
  difficultyBreakdown: DifficultyPerformanceMetric[];
  questionTypeBreakdown: QuestionTypePerformanceMetric[];
  timeBuckets: TimeBucketMetric[];
  masteryDistribution: MasteryDistributionSlice[];
  blunderBreakdown: BlunderBreakdownSummary;
}

export function formatSecondsShort(seconds: number): string {
  const rounded = Math.max(0, Math.round(seconds));
  if (rounded < 60) return `${rounded}s`;
  const m = Math.floor(rounded / 60);
  const s = rounded % 60;
  if (m < 60) return s > 0 ? `${m}m ${s}s` : `${m}m`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return `${h}h ${remM}m`;
}

export function classifyChapterMastery(
  attempted: number,
  accuracy: number
): ChapterMasteryStatus {
  if (attempted === 0) return 'Unattempted';
  if (accuracy >= 75) return 'Strong';
  if (accuracy >= 45) return 'Developing';
  return 'Weak';
}

const BLUNDER_META: Record<BlunderCategory, { label: string; description: string }> = {
  rush_blunder: {
    label: 'Rush Blunder',
    description: 'Wrong answer submitted too quickly — likely misread or skipped verification.',
  },
  time_trap: {
    label: 'Time Trap',
    description: 'Spent well over target pace and still got it wrong — cut losses earlier.',
  },
  concept_gap: {
    label: 'Concept Gap',
    description: 'Wrong answer at normal pace — revisit core theory and solved examples.',
  },
  overtime_correct: {
    label: 'Overtime Correct',
    description: 'Solved correctly but took too long — practice faster shortcuts.',
  },
  fast_correct: {
    label: 'On-Pace Correct',
    description: 'Accurate answer delivered within target exam pacing.',
  },
  skipped_drain: {
    label: 'Skipped Time Drain',
    description: 'Invested significant time before skipping — recognize blockers sooner.',
  },
  skipped_quick: {
    label: 'Clean Skip',
    description: 'Wisely skipped quickly to protect accuracy and pacing.',
  },
};

const BLUNDER_ORDER: BlunderCategory[] = [
  'rush_blunder',
  'time_trap',
  'concept_gap',
  'overtime_correct',
  'skipped_drain',
  'fast_correct',
  'skipped_quick',
];

export function getBlunderLabel(category: BlunderCategory): string {
  return BLUNDER_META[category].label;
}

export function classifyQuestionBlunder(
  outcome: QuestionOutcome,
  seconds: number,
  targetPaceSec: number
): BlunderCategory {
  const rushThreshold = Math.max(20, Math.round(targetPaceSec * 0.35));
  const slowThreshold = Math.max(150, Math.round(targetPaceSec * 1.5));
  const skipDrainThreshold = Math.max(45, Math.round(targetPaceSec * 0.55));

  if (outcome === 'incorrect') {
    if (seconds > 0 && seconds < rushThreshold) return 'rush_blunder';
    if (seconds > slowThreshold) return 'time_trap';
    return 'concept_gap';
  }
  if (outcome === 'correct') {
    if (seconds > slowThreshold) return 'overtime_correct';
    return 'fast_correct';
  }
  if (seconds >= skipDrainThreshold) return 'skipped_drain';
  return 'skipped_quick';
}

function createEmptyBlunderMap(): Record<BlunderCategory, BlunderBucketStat> {
  const map = {} as Record<BlunderCategory, BlunderBucketStat>;
  for (const cat of BLUNDER_ORDER) {
    map[cat] = {
      category: cat,
      label: BLUNDER_META[cat].label,
      description: BLUNDER_META[cat].description,
      count: 0,
      totalTimeSec: 0,
      marksImpact: 0,
    };
  }
  return map;
}

function finalizeBlunderBreakdown(
  byCategory: Record<BlunderCategory, BlunderBucketStat>,
  targetPaceSec: number,
  totalTimedQuestions: number
): BlunderBreakdownSummary {
  const buckets = BLUNDER_ORDER.map((cat) => ({
    ...byCategory[cat],
    marksImpact: Number(byCategory[cat].marksImpact.toFixed(2)),
  }));
  const normalized = {} as Record<BlunderCategory, BlunderBucketStat>;
  for (const b of buckets) {
    normalized[b.category] = b;
  }
  return {
    targetPaceSec,
    totalTimedQuestions,
    hasTimingData: totalTimedQuestions > 0,
    buckets,
    byCategory: normalized,
  };
}

function getTimestampMs(ts: unknown): number {
  if (!ts) return 0;
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts) {
    return (ts as { seconds: number }).seconds * 1000;
  }
  const parsed = new Date(String(ts)).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatShortDate(ts: unknown): string {
  const ms = getTimestampMs(ts);
  if (!ms) return 'Recent';
  return new Date(ms).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

const DIFFICULTY_ORDER = ['Easy', 'Moderate', 'Challenging'];

function getQuestionTypeInfo(q: Question): { key: string; label: string } {
  if (q.questionType === 'multi_mcq') return { key: 'multi_mcq', label: 'Multi-Correct' };
  if (q.questionType === 'numerical') return { key: 'numerical', label: 'Numerical' };
  return { key: 'mcq', label: 'Single MCQ' };
}

function getTimeBucketLabel(seconds: number): string {
  if (seconds < 30) return '0–30s';
  if (seconds < 60) return '30–60s';
  if (seconds < 120) return '1–2m';
  if (seconds < 180) return '2–3m';
  return '3m+';
}

const TIME_BUCKET_ORDER = ['0–30s', '30–60s', '1–2m', '2–3m', '3m+'];

function buildMasteryDistribution(chapters: ChapterPerformanceMetric[]): MasteryDistributionSlice[] {
  const counts: Record<ChapterMasteryStatus, number> = {
    Strong: 0,
    Developing: 0,
    Weak: 0,
    Unattempted: 0,
  };
  for (const ch of chapters) {
    counts[ch.status] += 1;
  }
  const palette: Record<ChapterMasteryStatus, string> = {
    Strong: '#107C10',
    Developing: '#BC4B09',
    Weak: '#C50F1F',
    Unattempted: '#9CA3AF',
  };
  return (['Strong', 'Developing', 'Weak', 'Unattempted'] as ChapterMasteryStatus[])
    .map((name) => ({ name, value: counts[name], color: palette[name] }))
    .filter((s) => s.value > 0);
}

function createEmptyTimeBuckets(): Map<string, TimeBucketMetric> {
  const map = new Map<string, TimeBucketMetric>();
  for (const bucket of TIME_BUCKET_ORDER) {
    map.set(bucket, { bucket, correct: 0, incorrect: 0, unanswered: 0, total: 0 });
  }
  return map;
}

function finalizeDifficultyMap(
  map: Map<
    string,
    {
      difficulty: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >
): DifficultyPerformanceMetric[] {
  return Array.from(map.values())
    .map((d) => {
      const attempted = d.correct + d.incorrect;
      return {
        difficulty: d.difficulty,
        total: d.total,
        correct: d.correct,
        incorrect: d.incorrect,
        unanswered: d.unanswered,
        attempted,
        accuracy: attempted > 0 ? Math.round((d.correct / attempted) * 100) : 0,
        score: Number(d.score.toFixed(2)),
        maxScore: d.maxScore,
        avgTimeSec: d.total > 0 ? Math.round(d.totalTimeSec / d.total) : 0,
      };
    })
    .sort((a, b) => {
      const ai = DIFFICULTY_ORDER.indexOf(a.difficulty);
      const bi = DIFFICULTY_ORDER.indexOf(b.difficulty);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
}

function finalizeQuestionTypeMap(
  map: Map<
    string,
    {
      typeKey: string;
      label: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >
): QuestionTypePerformanceMetric[] {
  const order = ['mcq', 'multi_mcq', 'numerical'];
  return Array.from(map.values())
    .map((t) => {
      const attempted = t.correct + t.incorrect;
      return {
        typeKey: t.typeKey,
        label: t.label,
        total: t.total,
        correct: t.correct,
        incorrect: t.incorrect,
        unanswered: t.unanswered,
        attempted,
        accuracy: attempted > 0 ? Math.round((t.correct / attempted) * 100) : 0,
        score: Number(t.score.toFixed(2)),
        maxScore: t.maxScore,
        avgTimeSec: t.total > 0 ? Math.round(t.totalTimeSec / t.total) : 0,
      };
    })
    .sort((a, b) => order.indexOf(a.typeKey) - order.indexOf(b.typeKey));
}

export function buildCumulativeScoreCurve(
  orderedQuestions: Question[],
  answers: Record<string, number | string>
): CumulativeScorePoint[] {
  let running = 0;
  let maxSoFar = 0;
  return orderedQuestions.map((q, idx) => {
    const pos = getQuestionPositiveMarks(q);
    const neg = getQuestionNegativeMarks(q);
    maxSoFar += pos;
    const chosen = answers[q.id];
    let outcome: QuestionOutcome = 'unanswered';
    let marksAwarded = 0;
    if (q.isDropped) {
      outcome = 'correct';
      marksAwarded = pos;
    } else if (isQuestionAnswered(chosen)) {
      if (isAnswerCorrect(q, chosen)) {
        outcome = 'correct';
        marksAwarded = pos;
      } else {
        outcome = 'incorrect';
        marksAwarded = -neg;
      }
    }
    running = Number((running + marksAwarded).toFixed(2));
    return {
      index: idx + 1,
      label: `Q${idx + 1}`,
      subject: q.subject || q.section || 'General',
      chapter: q.chapter || 'General Concepts',
      outcome,
      marksAwarded,
      runningScore: running,
      maxPossibleSoFar: maxSoFar,
    };
  });
}

export function analyzeAttemptPerformance(
  attempt: TestAttempt,
  test: ExamTest | undefined,
  testQuestions: Question[]
): AttemptPerformanceAnalysis {
  let grossPositiveMarks = 0;
  let negativeMarksLost = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let computedMaxScore = 0;

  let correctTimeSum = 0;
  let wrongTimeSum = 0;
  let skippedTimeSum = 0;
  let totalTrackedTime = 0;

  const subjectMap = new Map<
    string,
    {
      subject: string;
      score: number;
      maxScore: number;
      grossPositiveMarks: number;
      negativeMarksLost: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      totalTimeSec: number;
    }
  >();

  const chapterMap = new Map<
    string,
    {
      key: string;
      subject: string;
      chapter: string;
      syllabusUnit: string;
      syllabusTrack: SyllabusTrack;
      classLevel: string;
      score: number;
      maxScore: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      totalTimeSec: number;
    }
  >();

  const questionTimings: QuestionTimingPoint[] = [];
  const cumulativeScoreCurve: CumulativeScorePoint[] = [];
  let runningCumulativeScore = 0;
  const difficultyMap = new Map<
    string,
    {
      difficulty: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >();
  const questionTypeMap = new Map<
    string,
    {
      typeKey: string;
      label: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >();
  const timeBucketMap = createEmptyTimeBuckets();
  const blunderMap = createEmptyBlunderMap();
  const totalPaperQuestions =
    testQuestions.length || attempt.correctCount + attempt.incorrectCount + attempt.unansweredCount || 1;
  const targetPaceSec =
    test && test.durationMinutes > 0
      ? Math.max(40, Math.round((test.durationMinutes * 60) / totalPaperQuestions))
      : 120;
  let timedQuestionCount = 0;

  testQuestions.forEach((q, idx) => {
    const pos = getQuestionPositiveMarks(q, test);
    const neg = getQuestionNegativeMarks(q, test);
    computedMaxScore += pos;

    const chosen = attempt.answers[q.id];
    const timeSec = Math.max(0, Math.round(attempt.questionTimes[q.id] || 0));
    totalTrackedTime += timeSec;

    let outcome: QuestionOutcome;
    let marksAwarded = 0;

    if (!isQuestionAnswered(chosen)) {
      if (q.isDropped) {
        outcome = 'correct';
        marksAwarded = pos;
        grossPositiveMarks += pos;
        correctCount += 1;
        correctTimeSum += timeSec;
      } else {
        outcome = 'unanswered';
        marksAwarded = 0;
        unansweredCount += 1;
        skippedTimeSum += timeSec;
      }
    } else if (isAnswerCorrect(q, chosen)) {
      outcome = 'correct';
      marksAwarded = pos;
      grossPositiveMarks += pos;
      correctCount += 1;
      correctTimeSum += timeSec;
    } else {
      outcome = 'incorrect';
      marksAwarded = -neg;
      negativeMarksLost += neg;
      incorrectCount += 1;
      wrongTimeSum += timeSec;
    }

    const subjKey = q.subject || q.section || 'General';
    const subjRow = subjectMap.get(subjKey) || {
      subject: subjKey,
      score: 0,
      maxScore: 0,
      grossPositiveMarks: 0,
      negativeMarksLost: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      totalTimeSec: 0,
    };
    subjRow.score += marksAwarded;
    subjRow.maxScore += pos;
    if (outcome === 'correct') {
      subjRow.correct += 1;
      subjRow.grossPositiveMarks += pos;
    } else if (outcome === 'incorrect') {
      subjRow.incorrect += 1;
      subjRow.negativeMarksLost += neg;
    } else {
      subjRow.unanswered += 1;
    }
    subjRow.totalTimeSec += timeSec;
    subjectMap.set(subjKey, subjRow);

    const chapName = q.chapter || 'General Concepts';
    const chapKey = `${subjKey}::${chapName}`;
    const existingChap = chapterMap.get(chapKey);
    if (existingChap) {
      existingChap.score += marksAwarded;
      existingChap.maxScore += pos;
      if (outcome === 'correct') existingChap.correct += 1;
      else if (outcome === 'incorrect') existingChap.incorrect += 1;
      else existingChap.unanswered += 1;
      existingChap.totalTimeSec += timeSec;
    } else {
      const isBitsatQ =
        q.examId.toLowerCase().includes('bitsat') || q.syllabusTrack === 'BITSAT';
      const syl = isBitsatQ
        ? resolveBitsatSyllabusUnit({
            subject: subjKey,
            chapter: chapName,
            topic: q.topic,
            explicitUnit: q.syllabusUnit,
            explicitClassLevel: q.classLevel,
          })
        : resolveSyllabusMapping({
            subject: subjKey,
            chapter: chapName,
            topic: q.topic,
            examId: q.examId,
            explicitTrack: q.syllabusTrack,
            explicitUnit: q.syllabusUnit,
            explicitClassLevel: q.classLevel,
          });
      chapterMap.set(chapKey, {
        key: chapKey,
        subject: subjKey,
        chapter: chapName,
        syllabusUnit: `${syl.unitCode}: ${syl.unitName}`,
        syllabusTrack: syl.track,
        classLevel: syl.classLevel,
        score: marksAwarded,
        maxScore: pos,
        correct: outcome === 'correct' ? 1 : 0,
        incorrect: outcome === 'incorrect' ? 1 : 0,
        unanswered: outcome === 'unanswered' ? 1 : 0,
        totalTimeSec: timeSec,
      });
    }

    const blunderCategory = classifyQuestionBlunder(outcome, timeSec, targetPaceSec);
    if (timeSec > 0) timedQuestionCount += 1;
    blunderMap[blunderCategory].count += 1;
    blunderMap[blunderCategory].totalTimeSec += timeSec;
    blunderMap[blunderCategory].marksImpact += marksAwarded;

    questionTimings.push({
      index: idx + 1,
      label: `Q${idx + 1}`,
      questionId: q.id,
      subject: subjKey,
      chapter: chapName,
      topic: q.topic || chapName,
      difficulty: q.difficulty,
      outcome,
      marksAwarded,
      seconds: timeSec,
      blunderCategory,
    });

    runningCumulativeScore = Number((runningCumulativeScore + marksAwarded).toFixed(2));
    cumulativeScoreCurve.push({
      index: idx + 1,
      label: `Q${idx + 1}`,
      subject: subjKey,
      chapter: chapName,
      outcome,
      marksAwarded,
      runningScore: runningCumulativeScore,
      maxPossibleSoFar: computedMaxScore,
    });

    const diffKey = q.difficulty || 'Moderate';
    const dRow = difficultyMap.get(diffKey) || {
      difficulty: diffKey,
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      score: 0,
      maxScore: 0,
      totalTimeSec: 0,
    };
    dRow.total += 1;
    dRow.score += marksAwarded;
    dRow.maxScore += pos;
    dRow.totalTimeSec += timeSec;
    if (outcome === 'correct') dRow.correct += 1;
    else if (outcome === 'incorrect') dRow.incorrect += 1;
    else dRow.unanswered += 1;
    difficultyMap.set(diffKey, dRow);

    const qtInfo = getQuestionTypeInfo(q);
    const tRow = questionTypeMap.get(qtInfo.key) || {
      typeKey: qtInfo.key,
      label: qtInfo.label,
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      score: 0,
      maxScore: 0,
      totalTimeSec: 0,
    };
    tRow.total += 1;
    tRow.score += marksAwarded;
    tRow.maxScore += pos;
    tRow.totalTimeSec += timeSec;
    if (outcome === 'correct') tRow.correct += 1;
    else if (outcome === 'incorrect') tRow.incorrect += 1;
    else tRow.unanswered += 1;
    questionTypeMap.set(qtInfo.key, tRow);

    const bucketLabel = getTimeBucketLabel(timeSec);
    const bRow = timeBucketMap.get(bucketLabel);
    if (bRow) {
      bRow.total += 1;
      if (outcome === 'correct') bRow.correct += 1;
      else if (outcome === 'incorrect') bRow.incorrect += 1;
      else bRow.unanswered += 1;
    }
  });

  const totalQuestions = testQuestions.length || attempt.correctCount + attempt.incorrectCount + attempt.unansweredCount;
  const effectiveMaxScore = computedMaxScore > 0 ? computedMaxScore : Math.max(1, attempt.maxScore);
  const netScore = testQuestions.length > 0 ? Number((grossPositiveMarks - negativeMarksLost).toFixed(2)) : attempt.score;
  const effCorrect = testQuestions.length > 0 ? correctCount : attempt.correctCount;
  const effIncorrect = testQuestions.length > 0 ? incorrectCount : attempt.incorrectCount;
  const effUnanswered = testQuestions.length > 0 ? unansweredCount : attempt.unansweredCount;
  const attemptedTotal = effCorrect + effIncorrect;
  const accuracy = attemptedTotal > 0 ? Number(((effCorrect / attemptedTotal) * 100).toFixed(1)) : 0;
  const attemptRate = totalQuestions > 0 ? Number(((attemptedTotal / totalQuestions) * 100).toFixed(1)) : 0;
  const scorePercent = Number(((netScore / effectiveMaxScore) * 100).toFixed(1));

  const effectiveElapsed = Math.max(attempt.elapsedSeconds, totalTrackedTime);
  const avgTimePerQuestion =
    totalQuestions > 0 ? Math.round(effectiveElapsed / totalQuestions) : 0;
  const avgTimeCorrect = effCorrect > 0 ? Math.round(correctTimeSum / effCorrect) : 0;
  const avgTimeWrong = effIncorrect > 0 ? Math.round(wrongTimeSum / effIncorrect) : 0;
  const wastedTimeSeconds = wrongTimeSum + skippedTimeSum;

  const timedQuestions = questionTimings.filter((qt) => qt.seconds > 0);
  const fastestQuestion =
    timedQuestions.length > 0
      ? timedQuestions.reduce((min, cur) => (cur.seconds < min.seconds ? cur : min))
      : null;
  const slowestQuestion =
    timedQuestions.length > 0
      ? timedQuestions.reduce((max, cur) => (cur.seconds > max.seconds ? cur : max))
      : null;

  const subjectOrder = ['Physics', 'Chemistry', 'Mathematics', 'English Proficiency', 'Logical Reasoning'];
  const subjects: SubjectPerformanceMetric[] = Array.from(subjectMap.values())
    .map((row) => {
      const attempted = row.correct + row.incorrect;
      const total = attempted + row.unanswered;
      return {
        subject: row.subject,
        score: Number(row.score.toFixed(2)),
        maxScore: row.maxScore,
        scorePercent: row.maxScore > 0 ? Number(((row.score / row.maxScore) * 100).toFixed(1)) : 0,
        grossPositiveMarks: Number(row.grossPositiveMarks.toFixed(2)),
        negativeMarksLost: Number(row.negativeMarksLost.toFixed(2)),
        correct: row.correct,
        incorrect: row.incorrect,
        unanswered: row.unanswered,
        attempted,
        total,
        accuracy: attempted > 0 ? Math.round((row.correct / attempted) * 100) : 0,
        totalTimeSec: row.totalTimeSec,
        avgTimeSec: total > 0 ? Math.round(row.totalTimeSec / total) : 0,
      };
    })
    .sort((a, b) => {
      const ai = subjectOrder.indexOf(a.subject);
      const bi = subjectOrder.indexOf(b.subject);
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return a.subject.localeCompare(b.subject);
    });

  const chapters: ChapterPerformanceMetric[] = Array.from(chapterMap.values())
    .map((c) => {
      const attempted = c.correct + c.incorrect;
      const total = attempted + c.unanswered;
      const acc = attempted > 0 ? Math.round((c.correct / attempted) * 100) : 0;
      return {
        ...c,
        score: Number(c.score.toFixed(2)),
        attempted,
        total,
        accuracy: acc,
        avgTimeSec: total > 0 ? Math.round(c.totalTimeSec / total) : 0,
        status: classifyChapterMastery(attempted, acc),
      };
    })
    .sort((a, b) => {
      // Sort weakest attempted chapters first, then developing, then strong, then unattempted
      const rankOrder: Record<ChapterMasteryStatus, number> = {
        Weak: 0,
        Developing: 1,
        Strong: 2,
        Unattempted: 3,
      };
      if (rankOrder[a.status] !== rankOrder[b.status]) {
        return rankOrder[a.status] - rankOrder[b.status];
      }
      return a.accuracy - b.accuracy || b.incorrect - a.incorrect;
    });

  const weakChapters = chapters
    .filter((c) => c.status === 'Weak' || (c.status === 'Developing' && c.incorrect > 0))
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

  const strongChapters = chapters
    .filter((c) => c.status === 'Strong')
    .sort((a, b) => b.accuracy - a.accuracy || b.correct - a.correct);

  return {
    summary: {
      netScore,
      grossPositiveMarks: Number(grossPositiveMarks.toFixed(2)),
      negativeMarksLost: Number(negativeMarksLost.toFixed(2)),
      maxScore: effectiveMaxScore,
      scorePercent,
      accuracy,
      attemptRate,
      correctCount: effCorrect,
      incorrectCount: effIncorrect,
      unansweredCount: effUnanswered,
      totalQuestions,
      elapsedSeconds: attempt.elapsedSeconds,
      avgTimePerQuestion,
      avgTimeCorrect,
      avgTimeWrong,
      wastedTimeSeconds,
      fastestQuestion,
      slowestQuestion,
    },
    subjects,
    chapters,
    weakChapters,
    strongChapters,
    questionTimings,
    difficultyBreakdown: finalizeDifficultyMap(difficultyMap),
    questionTypeBreakdown: finalizeQuestionTypeMap(questionTypeMap),
    cumulativeScoreCurve,
    timeBuckets: TIME_BUCKET_ORDER.map((b) => timeBucketMap.get(b)!),
    masteryDistribution: buildMasteryDistribution(chapters),
    blunderBreakdown: finalizeBlunderBreakdown(blunderMap, targetPaceSec, timedQuestionCount),
  };
}

export function analyzeOverallPerformance(
  attempts: TestAttempt[],
  tests: ExamTest[],
  questions: Question[],
  exams: Exam[]
): OverallPerformanceAnalysis {
  const completed = attempts
    .filter((a) => a.status === 'completed')
    .sort((a, b) => getTimestampMs(a.updatedAt ?? a.createdAt) - getTimestampMs(b.updatedAt ?? b.createdAt));

  const examNameMap = new Map(exams.map((e) => [e.id, e.shortName || e.name]));
  const testMap = new Map(tests.map((t) => [t.id, t]));

  const subjectAgg = new Map<
    string,
    {
      subject: string;
      score: number;
      maxScore: number;
      grossPositiveMarks: number;
      negativeMarksLost: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      totalTimeSec: number;
    }
  >();

  const chapterAgg = new Map<
    string,
    {
      key: string;
      subject: string;
      chapter: string;
      syllabusUnit: string;
      syllabusTrack: SyllabusTrack;
      classLevel: string;
      score: number;
      maxScore: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      totalTimeSec: number;
    }
  >();

  const progressSeries: AttemptProgressPoint[] = [];
  const overallDifficultyMap = new Map<
    string,
    {
      difficulty: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >();
  const overallTypeMap = new Map<
    string,
    {
      typeKey: string;
      label: string;
      total: number;
      correct: number;
      incorrect: number;
      unanswered: number;
      score: number;
      maxScore: number;
      totalTimeSec: number;
    }
  >();
  const overallTimeBucketMap = createEmptyTimeBuckets();
  const overallBlunderMap = createEmptyBlunderMap();
  let overallTimedQuestions = 0;
  let paceWeightedSum = 0;
  let paceWeightCount = 0;

  let totalQuestionsSeen = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalUnanswered = 0;
  let totalNegativeLost = 0;
  let totalStudySeconds = 0;
  let totalCorrectTime = 0;
  let totalWrongTime = 0;
  let totalSkippedTime = 0;

  completed.forEach((att, idx) => {
    const test = testMap.get(att.testId);
    const testQs = test ? getQuestionsForTest(test, questions) : [];
    const analysis = analyzeAttemptPerformance(att, test, testQs);

    totalQuestionsSeen += analysis.summary.totalQuestions;
    totalCorrect += analysis.summary.correctCount;
    totalIncorrect += analysis.summary.incorrectCount;
    totalUnanswered += analysis.summary.unansweredCount;
    totalNegativeLost += analysis.summary.negativeMarksLost;
    totalStudySeconds += att.elapsedSeconds;

    for (const qt of analysis.questionTimings) {
      if (qt.outcome === 'correct') totalCorrectTime += qt.seconds;
      else if (qt.outcome === 'incorrect') totalWrongTime += qt.seconds;
      else totalSkippedTime += qt.seconds;
    }

    for (const d of analysis.difficultyBreakdown) {
      const cur = overallDifficultyMap.get(d.difficulty) || {
        difficulty: d.difficulty,
        total: 0,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        score: 0,
        maxScore: 0,
        totalTimeSec: 0,
      };
      cur.total += d.total;
      cur.correct += d.correct;
      cur.incorrect += d.incorrect;
      cur.unanswered += d.unanswered;
      cur.score += d.score;
      cur.maxScore += d.maxScore;
      cur.totalTimeSec += d.avgTimeSec * d.total;
      overallDifficultyMap.set(d.difficulty, cur);
    }

    for (const t of analysis.questionTypeBreakdown) {
      const cur = overallTypeMap.get(t.typeKey) || {
        typeKey: t.typeKey,
        label: t.label,
        total: 0,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        score: 0,
        maxScore: 0,
        totalTimeSec: 0,
      };
      cur.total += t.total;
      cur.correct += t.correct;
      cur.incorrect += t.incorrect;
      cur.unanswered += t.unanswered;
      cur.score += t.score;
      cur.maxScore += t.maxScore;
      cur.totalTimeSec += t.avgTimeSec * t.total;
      overallTypeMap.set(t.typeKey, cur);
    }

    for (const tb of analysis.timeBuckets) {
      const cur = overallTimeBucketMap.get(tb.bucket);
      if (cur) {
        cur.correct += tb.correct;
        cur.incorrect += tb.incorrect;
        cur.unanswered += tb.unanswered;
        cur.total += tb.total;
      }
    }

    overallTimedQuestions += analysis.blunderBreakdown.totalTimedQuestions;
    if (analysis.summary.totalQuestions > 0) {
      paceWeightedSum += analysis.blunderBreakdown.targetPaceSec * analysis.summary.totalQuestions;
      paceWeightCount += analysis.summary.totalQuestions;
    }
    for (const b of analysis.blunderBreakdown.buckets) {
      overallBlunderMap[b.category].count += b.count;
      overallBlunderMap[b.category].totalTimeSec += b.totalTimeSec;
      overallBlunderMap[b.category].marksImpact += b.marksImpact;
    }

    for (const s of analysis.subjects) {
      const cur = subjectAgg.get(s.subject) || {
        subject: s.subject,
        score: 0,
        maxScore: 0,
        grossPositiveMarks: 0,
        negativeMarksLost: 0,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        totalTimeSec: 0,
      };
      cur.score += s.score;
      cur.maxScore += s.maxScore;
      cur.grossPositiveMarks += s.grossPositiveMarks;
      cur.negativeMarksLost += s.negativeMarksLost;
      cur.correct += s.correct;
      cur.incorrect += s.incorrect;
      cur.unanswered += s.unanswered;
      cur.totalTimeSec += s.totalTimeSec;
      subjectAgg.set(s.subject, cur);
    }

    for (const c of analysis.chapters) {
      const cur = chapterAgg.get(c.key) || {
        key: c.key,
        subject: c.subject,
        chapter: c.chapter,
        syllabusUnit: c.syllabusUnit,
        syllabusTrack: c.syllabusTrack,
        classLevel: c.classLevel,
        score: 0,
        maxScore: 0,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        totalTimeSec: 0,
      };
      cur.score += c.score;
      cur.maxScore += c.maxScore;
      cur.correct += c.correct;
      cur.incorrect += c.incorrect;
      cur.unanswered += c.unanswered;
      cur.totalTimeSec += c.totalTimeSec;
      chapterAgg.set(c.key, cur);
    }

    progressSeries.push({
      attemptId: att.id,
      label: `#${idx + 1}`,
      shortDate: formatShortDate(att.updatedAt ?? att.createdAt),
      testTitle: att.testTitle,
      examName: examNameMap.get(att.examId) || att.examId,
      score: analysis.summary.netScore,
      maxScore: analysis.summary.maxScore,
      scorePercent: analysis.summary.scorePercent,
      accuracy: analysis.summary.accuracy,
      avgTimePerQuestion: analysis.summary.avgTimePerQuestion,
      elapsedSeconds: att.elapsedSeconds,
      negativeMarksLost: analysis.summary.negativeMarksLost,
    });
  });

  const totalAttempted = totalCorrect + totalIncorrect;
  const overallAccuracy =
    totalAttempted > 0 ? Number(((totalCorrect / totalAttempted) * 100).toFixed(1)) : 0;

  const avgScorePercent =
    progressSeries.length > 0
      ? Number(
          (
            progressSeries.reduce((acc, p) => acc + p.scorePercent, 0) / progressSeries.length
          ).toFixed(1)
        )
      : 0;

  const bestScorePercent =
    progressSeries.length > 0
      ? Math.max(...progressSeries.map((p) => p.scorePercent))
      : 0;

  const avgTimePerQuestion =
    totalQuestionsSeen > 0 ? Math.round(totalStudySeconds / totalQuestionsSeen) : 0;

  let scoreTrendDelta: number | null = null;
  let accuracyTrendDelta: number | null = null;
  if (progressSeries.length >= 2) {
    const latest = progressSeries[progressSeries.length - 1];
    const prev = progressSeries[progressSeries.length - 2];
    scoreTrendDelta = Number((latest.scorePercent - prev.scorePercent).toFixed(1));
    accuracyTrendDelta = Number((latest.accuracy - prev.accuracy).toFixed(1));
  }

  const subjectOrder = ['Physics', 'Chemistry', 'Mathematics', 'English Proficiency', 'Logical Reasoning'];
  const subjectPerformance: SubjectPerformanceMetric[] = Array.from(subjectAgg.values())
    .map((row) => {
      const attempted = row.correct + row.incorrect;
      const total = attempted + row.unanswered;
      return {
        subject: row.subject,
        score: Number(row.score.toFixed(2)),
        maxScore: row.maxScore,
        scorePercent: row.maxScore > 0 ? Number(((row.score / row.maxScore) * 100).toFixed(1)) : 0,
        grossPositiveMarks: Number(row.grossPositiveMarks.toFixed(2)),
        negativeMarksLost: Number(row.negativeMarksLost.toFixed(2)),
        correct: row.correct,
        incorrect: row.incorrect,
        unanswered: row.unanswered,
        attempted,
        total,
        accuracy: attempted > 0 ? Math.round((row.correct / attempted) * 100) : 0,
        totalTimeSec: row.totalTimeSec,
        avgTimeSec: total > 0 ? Math.round(row.totalTimeSec / total) : 0,
      };
    })
    .sort((a, b) => {
      const ai = subjectOrder.indexOf(a.subject);
      const bi = subjectOrder.indexOf(b.subject);
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return a.subject.localeCompare(b.subject);
    });

  const allChapters: ChapterPerformanceMetric[] = Array.from(chapterAgg.values())
    .map((c) => {
      const attempted = c.correct + c.incorrect;
      const total = attempted + c.unanswered;
      const acc = attempted > 0 ? Math.round((c.correct / attempted) * 100) : 0;
      return {
        ...c,
        score: Number(c.score.toFixed(2)),
        attempted,
        total,
        accuracy: acc,
        avgTimeSec: total > 0 ? Math.round(c.totalTimeSec / total) : 0,
        status: classifyChapterMastery(attempted, acc),
      };
    })
    .sort((a, b) => {
      const rankOrder: Record<ChapterMasteryStatus, number> = {
        Weak: 0,
        Developing: 1,
        Strong: 2,
        Unattempted: 3,
      };
      if (rankOrder[a.status] !== rankOrder[b.status]) {
        return rankOrder[a.status] - rankOrder[b.status];
      }
      return a.accuracy - b.accuracy || b.attempted - a.attempted;
    });

  const weakChapters = allChapters
    .filter((c) => c.status === 'Weak')
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

  const developingChapters = allChapters
    .filter((c) => c.status === 'Developing')
    .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted);

  const strongChapters = allChapters
    .filter((c) => c.status === 'Strong')
    .sort((a, b) => b.accuracy - a.accuracy || b.correct - a.correct);

  return {
    overall: {
      completedTests: completed.length,
      totalQuestionsSeen,
      totalQuestionsAttempted: totalAttempted,
      totalCorrect,
      totalIncorrect,
      totalUnanswered,
      overallAccuracy,
      avgScorePercent,
      bestScorePercent,
      totalNegativeLost: Number(totalNegativeLost.toFixed(2)),
      avgTimePerQuestion,
      totalStudySeconds,
      scoreTrendDelta,
      accuracyTrendDelta,
    },
    progressSeries,
    subjectPerformance,
    allChapters,
    weakChapters,
    developingChapters,
    strongChapters,
    pacing: {
      overallAvgSec: avgTimePerQuestion,
      avgCorrectSec: totalCorrect > 0 ? Math.round(totalCorrectTime / totalCorrect) : 0,
      avgWrongSec: totalIncorrect > 0 ? Math.round(totalWrongTime / totalIncorrect) : 0,
      avgSkippedSec: totalUnanswered > 0 ? Math.round(totalSkippedTime / totalUnanswered) : 0,
      wastedTimeSec: totalWrongTime + totalSkippedTime,
    },
    difficultyBreakdown: finalizeDifficultyMap(overallDifficultyMap),
    questionTypeBreakdown: finalizeQuestionTypeMap(overallTypeMap),
    timeBuckets: TIME_BUCKET_ORDER.map((b) => overallTimeBucketMap.get(b)!),
    masteryDistribution: buildMasteryDistribution(allChapters),
    blunderBreakdown: finalizeBlunderBreakdown(
      overallBlunderMap,
      paceWeightCount > 0 ? Math.round(paceWeightedSum / paceWeightCount) : 120,
      overallTimedQuestions
    ),
  };
}
