import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Lock,
  MinusCircle,
  Printer,
  RotateCcw,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  getQuestionsForTest,
  isAnswerCorrect,
  isOptionCorrectKey,
  isOptionUserSelected,
  isQuestionAnswered,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import { QuestionMetadataStrip, TestMetadataStrip } from '../components/MetadataBar';
import { resolveQuestionMetadata, resolveTestMetadata } from '../utils/examMetadata';
import {
  analyzeAttemptPerformance,
  BlunderCategory,
  ChapterMasteryStatus,
  formatSecondsShort,
  getBlunderLabel,
  QuestionTimingPoint,
} from '../utils/performanceAnalytics';
import { BlunderBreakdownCard } from '../components/BlunderBreakdownCard';
import {
  ChapterQuadrantScatterChart,
  CumulativeScoreAreaChart,
  DifficultyComposedChart,
  MarksBreakdownChart,
  MasteryDistributionDonut,
  QuestionTypeBarChart,
  ResponseSplitDonut,
  SubjectRadarChart,
  TimeOutcomeBucketChart,
} from '../components/PerformanceCharts';
import { downloadScorecardPdf } from '../utils/scorecardPdf';
import { RetryMissedModal, type RetryScope } from '../components/RetryMissedModal';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface ResultsPageProps {
  attemptId: string;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function renderStatusBadge(status: ChapterMasteryStatus) {
  if (status === 'Strong') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>Strong</span>
      </span>
    );
  }
  if (status === 'Developing') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#BC4B09] dark:text-[#F4A261]">
        <TrendingUp className="w-3.5 h-3.5 shrink-0" />
        <span>Developing</span>
      </span>
    );
  }
  if (status === 'Weak') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B]">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        <span>Weak</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
      <MinusCircle className="w-3.5 h-3.5 shrink-0" />
      <span>Unattempted</span>
    </span>
  );
}

interface CustomTimingTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: QuestionTimingPoint }>;
}

function TimingTooltip({ active, payload }: CustomTimingTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;
  const outcomeLabel =
    pt.outcome === 'correct'
      ? 'Correct'
      : pt.outcome === 'incorrect'
      ? 'Incorrect'
      : 'Skipped';
  const outcomeColor =
    pt.outcome === 'correct'
      ? 'text-[#107C10] dark:text-[#54B054]'
      : pt.outcome === 'incorrect'
      ? 'text-[#C50F1F] dark:text-[#F1707B]'
      : 'text-[#616161] dark:text-[#ADADAD]';

  return (
    <div className="rounded border border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] px-3 py-2 shadow-md text-xs space-y-0.5 max-w-[240px]">
      <p className="font-semibold text-[#242424] dark:text-white">
        {pt.label} · {pt.subject}
      </p>
      <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] truncate">
        {pt.chapter}
      </p>
      <div className="pt-1 flex items-center justify-between gap-3 font-mono tabular-nums">
        <span className={`font-sans font-semibold ${outcomeColor}`}>{outcomeLabel}</span>
        <span className="font-semibold text-[#242424] dark:text-white">
          {formatSecondsShort(pt.seconds)}
        </span>
      </div>
      <p className="font-mono text-[11px] text-[#616161] dark:text-[#ADADAD]">
        Marks: {pt.marksAwarded > 0 ? `+${pt.marksAwarded}` : pt.marksAwarded} · {pt.difficulty}
      </p>
    </div>
  );
}

export function ResultsPage({ attemptId }: ResultsPageProps) {
  const {
    attempts,
    exams,
    tests,
    questions,
    user,
    profile,
    theme,
    signInWithGoogle,
    navigate,
    hasTestAccess,
    openPackageModal,
    showToast,
  } = useApp();
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'correct' | 'incorrect' | 'unanswered' | 'marked' | BlunderCategory
  >('all');
  const [chapterSubjectFilter, setChapterSubjectFilter] = useState<string>('All');
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [retryModal, setRetryModal] = useState<{ open: boolean; scope: RetryScope }>({
    open: false,
    scope: 'incorrect',
  });

  const attempt = attempts.find((a) => a.id === attemptId);
  const test = attempt ? tests.find((t) => t.id === attempt.testId) : undefined;
  const testQuestions = useMemo(
    () => (test ? getQuestionsForTest(test, questions) : []),
    [test, questions]
  );

  const testMeta = useMemo(
    () => (test ? resolveTestMetadata(test, exams, testQuestions) : null),
    [test, exams, testQuestions]
  );

  const analysis = useMemo(
    () => (attempt ? analyzeAttemptPerformance(attempt, test, testQuestions) : null),
    [attempt, test, testQuestions]
  );

  const timingByQuestionId = useMemo(() => {
    const map = new Map<string, QuestionTimingPoint>();
    if (!analysis) return map;
    for (const pt of analysis.questionTimings) {
      map.set(pt.questionId, pt);
    }
    return map;
  }, [analysis]);

  const incorrectQuestions = useMemo(() => {
    if (!attempt) return [];
    return testQuestions.filter((q) => {
      const chosen = attempt.answers[q.id];
      return isQuestionAnswered(chosen) && !isAnswerCorrect(q, chosen);
    });
  }, [attempt, testQuestions]);

  const unansweredQuestions = useMemo(() => {
    if (!attempt) return [];
    return testQuestions.filter((q) => !isQuestionAnswered(attempt.answers[q.id]) && !q.isDropped);
  }, [attempt, testQuestions]);

  const filteredQuestions = useMemo(() => {
    if (!attempt) return [];
    return testQuestions.filter((q) => {
      const chosen = attempt.answers[q.id];
      if (reviewFilter === 'correct') return isAnswerCorrect(q, chosen);
      if (reviewFilter === 'incorrect')
        return isQuestionAnswered(chosen) && !isAnswerCorrect(q, chosen);
      if (reviewFilter === 'unanswered') return !isQuestionAnswered(chosen) && !q.isDropped;
      if (reviewFilter === 'marked') return attempt.markedIds.includes(q.id);
      if (reviewFilter !== 'all') {
        const pt = timingByQuestionId.get(q.id);
        return pt?.blunderCategory === reviewFilter;
      }
      return true;
    });
  }, [attempt, testQuestions, reviewFilter, timingByQuestionId]);

  const chapterSubjects = useMemo(() => {
    if (!analysis) return ['All'];
    return ['All', ...Array.from(new Set(analysis.chapters.map((c) => c.subject)))];
  }, [analysis]);

  const visibleChapters = useMemo(() => {
    if (!analysis) return [];
    if (chapterSubjectFilter === 'All') return analysis.chapters;
    return analysis.chapters.filter((c) => c.subject === chapterSubjectFilter);
  }, [analysis, chapterSubjectFilter]);

  if (!attempt || !analysis) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="fluent-card p-8">
          <h1 className="text-lg font-bold text-[#242424] dark:text-white">
            Result report not found
          </h1>
          <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD]">
            Return to your performance page to inspect completed attempts.
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: 'performance' })}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Go to Performance
          </button>
        </div>
      </div>
    );
  }

  const {
    summary,
    subjects,
    weakChapters,
    strongChapters,
    questionTimings,
    difficultyBreakdown,
    questionTypeBreakdown,
    cumulativeScoreCurve,
    timeBuckets,
    masteryDistribution,
    blunderBreakdown,
  } = analysis;
  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#333333' : '#E0E0E0';
  const axisFill = isDark ? '#ADADAD' : '#616161';

  const canViewSolutions = test ? hasTestAccess(test) : true;
  const candidateName = profile?.displayName || user?.displayName || undefined;
  const candidateEmail = user?.email || undefined;

  const handleDownloadPdf = () => {
    if (!canViewSolutions) {
      openPackageModal({ test: test ?? null });
      return;
    }
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      downloadScorecardPdf({
        attempt,
        test,
        testMeta,
        testQuestions,
        analysis,
        candidateName,
        candidateEmail,
      });
      showToast('Formatted scorecard PDF downloaded.', 'success');
    } catch {
      showToast('Could not generate PDF. Try Print Scorecard instead.', 'error');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handlePrintScorecard = () => {
    window.print();
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header + Test Metadata */}
      <div className="fluent-card p-5 space-y-4 print-avoid-break">
        <div className="hidden print:flex items-center justify-between pb-2.5 border-b border-[#E0E0E0] text-xs">
          <span className="font-bold text-[#0F6CBD]">
            Famral Practice · Official Exam Scorecard
          </span>
          <span className="font-mono text-[#616161]">
            {candidateName ? `${candidateName} · ` : ''}
            {new Date().toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'performance', tab: 'analysis' })}
              className="print:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Performance &amp; Analysis</span>
            </button>
            <h1 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
              {attempt.testTitle}
            </h1>
            <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
              Completed in {formatDuration(attempt.elapsedSeconds)}
              {test ? ` of ${test.durationMinutes}m` : ''} · {summary.totalQuestions} questions ·{' '}
              {summary.attemptRate}% attempted
            </p>
          </div>

          <div className="print:hidden flex flex-wrap items-center gap-2 shrink-0">
            {!user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="fluent-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In to Save Report
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              {canViewSolutions ? (
                <Download className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                {!canViewSolutions
                  ? 'Unlock PDF & Key'
                  : isExportingPdf
                  ? 'Generating PDF...'
                  : 'Download PDF'}
              </span>
            </button>
            <button
              type="button"
              onClick={handlePrintScorecard}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Scorecard</span>
            </button>
            {canViewSolutions && incorrectQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => setRetryModal({ open: true, scope: 'incorrect' })}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer border-[#C50F1F]/35 dark:border-[#F1707B]/40 text-[#C50F1F] dark:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Re-attempt Wrong ({incorrectQuestions.length})</span>
              </button>
            )}
            {!test || hasTestAccess(test) ? (
              <button
                type="button"
                onClick={() => navigate({ view: 'test-runner', testId: attempt.testId })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Re-attempt Test</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPackageModal({ test })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock</span>
              </button>
            )}
          </div>
        </div>

        {test && testMeta && (
          <TestMetadataStrip meta={testMeta} durationMinutes={test.durationMinutes} />
        )}
      </div>

      {/* 1. Test Scores & Accuracy KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3 print-avoid-break" aria-label="Score and accuracy metrics">
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Net Score</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {summary.netScore}
            <span className="text-xs font-normal text-[#616161] dark:text-[#ADADAD]">
              {' '}
              / {summary.maxScore}
            </span>
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            {summary.scorePercent}% · <span className="text-[#107C10] dark:text-[#54B054]">+{summary.grossPositiveMarks}</span>
            {' / '}
            <span className="text-[#C50F1F] dark:text-[#F1707B]">-{summary.negativeMarksLost}</span>
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Accuracy</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
            {summary.accuracy}%
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            {summary.correctCount} right of {summary.correctCount + summary.incorrectCount} attempted
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Response Split</p>
          <p className="mt-1 font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white">
            <span className="text-[#107C10] dark:text-[#54B054]">{summary.correctCount}✓</span>
            {' · '}
            <span className="text-[#C50F1F] dark:text-[#F1707B]">{summary.incorrectCount}✗</span>
            {' · '}
            <span className="text-[#616161] dark:text-[#ADADAD]">{summary.unansweredCount}–</span>
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            {summary.attemptRate}% attempt rate
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Avg Time / Question</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {formatSecondsShort(summary.avgTimePerQuestion)}
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            Total {formatDuration(summary.elapsedSeconds)}
          </p>
        </div>

        <div className="fluent-card p-4 col-span-2 lg:col-span-1">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Est. Percentile &amp; Rank</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {attempt.percentile}%ile
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            AIR #{attempt.rank.toLocaleString()} (est.)
          </p>
        </div>
      </section>

      {/* 1B. Visual Score Overview: Response Donut + Cumulative Score Curve */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 print-avoid-break">
        <div className="lg:col-span-4 fluent-card p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Response Distribution
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Share of correct, incorrect, and skipped questions with net accuracy.
            </p>
          </div>
          <ResponseSplitDonut
            correct={summary.correctCount}
            incorrect={summary.incorrectCount}
            unanswered={summary.unansweredCount}
          />
        </div>

        <div className="lg:col-span-8 fluent-card p-5 space-y-3 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Cumulative Score Curve (Q1 to Q{summary.totalQuestions})
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Track where your score climbed steadily and where negative marks caused dips.
            </p>
          </div>
          <CumulativeScoreAreaChart data={cumulativeScoreCurve} height={260} />
        </div>
      </section>

      {/* 1C. Subject Balance Radar + Marks Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 print-avoid-break">
        <div className="lg:col-span-5 fluent-card p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Subject Balance Profile
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Compare accuracy, score %, and attempt rate side by side across subjects.
            </p>
          </div>
          <SubjectRadarChart subjects={subjects} height={250} />
        </div>

        <div className="lg:col-span-7 fluent-card p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Marks Earned vs Lost vs Unscored
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              See positive marks earned, negative penalties lost, and remaining score potential.
            </p>
          </div>
          <MarksBreakdownChart subjects={subjects} height={250} />
        </div>
      </section>

      {/* 2. Subject-Wise Performance & 3. Time Spent per Question */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Subject-Wise Performance */}
        <div className="lg:col-span-6 fluent-card p-5 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Subject-Wise Performance
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Correct, incorrect, and skipped counts alongside net score and average time per subject.
            </p>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjects} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="subject" tick={{ fontSize: 11, fill: axisFill }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: axisFill }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 6,
                    border: `1px solid ${isDark ? '#424242' : '#D1D1D1'}`,
                    backgroundColor: isDark ? '#242424' : '#FFFFFF',
                    color: isDark ? '#FFFFFF' : '#242424',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="correct" name="Correct" fill="#107C10" radius={[3, 3, 0, 0]} />
                <Bar dataKey="incorrect" name="Incorrect" fill="#C50F1F" radius={[3, 3, 0, 0]} />
                <Bar dataKey="unanswered" name="Skipped" fill="#A0A0A0" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto border-t border-[#EBEBEB] dark:border-[#333333] pt-3">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-[#616161] dark:text-[#ADADAD] border-b border-[#EBEBEB] dark:border-[#333333]">
                  <th className="py-2 pr-2 font-semibold">Subject</th>
                  <th className="py-2 px-2 font-semibold text-right">Score</th>
                  <th className="py-2 px-2 font-semibold text-right">Accuracy</th>
                  <th className="py-2 px-2 font-semibold text-right">Neg. Lost</th>
                  <th className="py-2 pl-2 font-semibold text-right">Avg / Q</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0] dark:divide-[#2E2E2E] font-mono tabular-nums">
                {subjects.map((row) => (
                  <tr key={row.subject}>
                    <td className="py-2 pr-2 font-sans font-semibold text-[#242424] dark:text-white">
                      {row.subject}
                      <span className="block font-mono text-[10px] font-normal text-[#616161] dark:text-[#ADADAD]">
                        {row.correct}✓ · {row.incorrect}✗ · {row.unanswered}–
                      </span>
                    </td>
                    <td className="py-2 px-2 text-right font-semibold text-[#242424] dark:text-white">
                      {row.score}/{row.maxScore}
                      <span className="block text-[10px] font-normal text-[#616161] dark:text-[#ADADAD]">
                        {row.scorePercent}%
                      </span>
                    </td>
                    <td className="py-2 px-2 text-right font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                      {row.accuracy}%
                    </td>
                    <td className="py-2 px-2 text-right text-[#C50F1F] dark:text-[#F1707B]">
                      {row.negativeMarksLost > 0 ? `-${row.negativeMarksLost}` : '0'}
                    </td>
                    <td className="py-2 pl-2 text-right text-[#424242] dark:text-[#D6D6D6]">
                      {formatSecondsShort(row.avgTimeSec)}
                      <span className="block text-[10px] text-[#616161] dark:text-[#ADADAD]">
                        {formatSecondsShort(row.totalTimeSec)} tot
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Time Spent per Question + Pacing Audit */}
        <div className="lg:col-span-6 fluent-card p-5 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Time Spent per Question
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Color-coded by outcome (Green = Correct, Red = Wrong, Gray = Skipped) with avg line.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#616161] dark:text-[#ADADAD]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#107C10]" />
                Correct
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#C50F1F]" />
                Wrong
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#A0A0A0]" />
                Skipped
              </span>
            </div>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={questionTimings}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10, fill: axisFill }}
                  interval={questionTimings.length > 30 ? 4 : 'preserveStartEnd'}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: axisFill }}
                  unit="s"
                />
                <Tooltip content={<TimingTooltip />} />
                {summary.avgTimePerQuestion > 0 && (
                  <ReferenceLine
                    y={summary.avgTimePerQuestion}
                    stroke="#0F6CBD"
                    strokeDasharray="4 4"
                    label={{
                      value: `Avg ${summary.avgTimePerQuestion}s`,
                      position: 'insideTopRight',
                      fill: '#0F6CBD',
                      fontSize: 10,
                    }}
                  />
                )}
                <Bar dataKey="seconds" name="Time (s)" radius={[2, 2, 0, 0]}>
                  {questionTimings.map((entry) => (
                    <Cell
                      key={entry.questionId}
                      fill={
                        entry.outcome === 'correct'
                          ? '#107C10'
                          : entry.outcome === 'incorrect'
                          ? '#C50F1F'
                          : '#A0A0A0'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pacing Efficiency Audit */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#EBEBEB] dark:border-[#333333] tabular-nums">
            <div>
              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Avg on Correct</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#107C10] dark:text-[#54B054]">
                {formatSecondsShort(summary.avgTimeCorrect)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Avg on Wrong</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#C50F1F] dark:text-[#F1707B]">
                {formatSecondsShort(summary.avgTimeWrong)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Wasted Time</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#BC4B09] dark:text-[#F4A261]">
                {formatSecondsShort(summary.wastedTimeSeconds)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Slowest Q</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#242424] dark:text-white">
                {summary.slowestQuestion
                  ? `${summary.slowestQuestion.label} (${formatSecondsShort(summary.slowestQuestion.seconds)})`
                  : '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. Difficulty Breakdown, Time Buckets & Question Format */}
      <section
        className={`grid grid-cols-1 ${
          questionTypeBreakdown.length > 1 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
        } gap-5 print-avoid-break`}
      >
        <div className="fluent-card p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Difficulty-Wise Accuracy
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Stacked outcomes with accuracy % curve across Easy, Moderate, and Challenging.
            </p>
          </div>
          <DifficultyComposedChart data={difficultyBreakdown} height={240} />
        </div>

        <div className="fluent-card p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Time-to-Outcome Distribution
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Spot if rushing under 30s or stalling past 3m causes more wrong answers.
            </p>
          </div>
          <TimeOutcomeBucketChart data={timeBuckets} height={240} />
        </div>

        {questionTypeBreakdown.length > 1 && (
          <div className="fluent-card p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Question Format Accuracy
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Compare accuracy across Single MCQ, Multi-Correct, and Numerical items.
              </p>
            </div>
            <QuestionTypeBarChart data={questionTypeBreakdown} height={240} />
          </div>
        )}
      </section>

      {/* 3B-2. Time-Spent & Blunder Breakdown */}
      <BlunderBreakdownCard
        breakdown={blunderBreakdown}
        subtitle={`Click any category to filter the question review below (target ${formatSecondsShort(blunderBreakdown.targetPaceSec)}/Q).`}
        activeCategory={
          reviewFilter !== 'all' &&
          reviewFilter !== 'correct' &&
          reviewFilter !== 'incorrect' &&
          reviewFilter !== 'unanswered' &&
          reviewFilter !== 'marked'
            ? reviewFilter
            : null
        }
        onSelectCategory={(cat) => {
          setReviewFilter((prev) => (prev === cat ? 'all' : cat));
          const el = document.getElementById('question-review-section');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* 3C. Chapter Mastery Donut + Speed vs Accuracy Quadrant */}
      {analysis.chapters.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 print-avoid-break">
          <div className="lg:col-span-4 fluent-card p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Chapter Mastery Mix
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Proportion of strong, developing, weak, and unattempted chapters.
              </p>
            </div>
            <MasteryDistributionDonut slices={masteryDistribution} height={220} />
          </div>

          <div className="lg:col-span-8 fluent-card p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Chapter Speed vs Accuracy Matrix
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Hover any chapter bubble to inspect accuracy, time per question, and status.
              </p>
            </div>
            <ChapterQuadrantScatterChart
              chapters={analysis.chapters}
              avgTimeBenchmarkSec={summary.avgTimePerQuestion}
              height={250}
            />
          </div>
        </section>
      )}

      {/* 4. Weak & Strong Chapters Diagnostic */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Weak / Priority Revision Chapters */}
          <div className="fluent-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Weak Chapters &amp; Priority Revision
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  Chapters below 75% accuracy where targeted practice recovers the most marks.
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B]">
                {weakChapters.length} chapters
              </span>
            </div>

            {weakChapters.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
                No weak chapters detected in this attempt — every attempted chapter scored 75% or higher.
              </p>
            ) : (
              <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {weakChapters.slice(0, 6).map((ch) => (
                  <div
                    key={ch.key}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#242424] dark:text-white truncate">
                          {ch.chapter}
                        </p>
                        {renderStatusBadge(ch.status)}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                        {ch.subject} · {ch.syllabusTrack} ({ch.classLevel}) · {ch.correct}/{ch.attempted}{' '}
                        right ({ch.accuracy}%) · Avg {formatSecondsShort(ch.avgTimeSec)}/Q
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          view: 'practice',
                          examId: attempt.examId,
                          subject: ch.subject,
                          chapter: ch.chapter,
                        })
                      }
                      className="print:hidden inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Drill Chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Strong Chapters */}
          <div className="fluent-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Strong Chapters
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  Chapters with 75%+ accuracy — reliable scoring pillars for exam day.
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                {strongChapters.length} chapters
              </span>
            </div>

            {strongChapters.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
                Complete and master chapters at 75%+ accuracy to build your strong-chapter base.
              </p>
            ) : (
              <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {strongChapters.slice(0, 6).map((ch) => (
                  <div
                    key={ch.key}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#242424] dark:text-white truncate">
                          {ch.chapter}
                        </p>
                        {renderStatusBadge(ch.status)}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                        {ch.subject} · {ch.syllabusTrack} ({ch.classLevel}) · {ch.correct}/{ch.attempted}{' '}
                        right ({ch.accuracy}%) · Avg {formatSecondsShort(ch.avgTimeSec)}/Q
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-bold text-[#107C10] dark:text-[#54B054] shrink-0">
                      {ch.score > 0 ? `+${ch.score}` : ch.score} / {ch.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Complete Chapter-Wise Performance Table */}
        {analysis.chapters.length > 0 && (
          <div className="fluent-card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#EBEBEB] dark:border-[#333333] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Chapter-Wise Mastery Breakdown
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  Every chapter in this paper mapped to its official{' '}
                  {attempt.examId === 'bitsat' ? 'BITSAT' : 'JEE'} syllabus unit.
                </p>
              </div>
              <div className="print:hidden flex items-center gap-1.5">
                {chapterSubjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setChapterSubjectFilter(sub)}
                    className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                      chapterSubjectFilter === sub
                        ? 'bg-[#0F6CBD] text-white'
                        : 'bg-[#F5F5F5] dark:bg-[#292929] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#EBEBEB] dark:hover:bg-[#333333]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] border-b border-[#EBEBEB] dark:border-[#333333]">
                    <th className="px-4 py-2.5 font-semibold">Chapter &amp; Syllabus Unit</th>
                    <th className="px-3 py-2.5 font-semibold">Subject</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Questions</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Score</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Accuracy</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Avg Time</th>
                    <th className="px-3 py-2.5 font-semibold">Mastery</th>
                    <th className="print:hidden px-4 py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                  {visibleChapters.map((ch) => (
                    <tr key={ch.key} className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40">
                      <td className="px-4 py-2.5">
                        <p className="font-semibold text-[#242424] dark:text-white">{ch.chapter}</p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                          {ch.syllabusTrack} · {ch.syllabusUnit}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 text-[#424242] dark:text-[#D6D6D6]">{ch.subject}</td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                        {ch.correct}✓ · {ch.incorrect}✗ · {ch.unanswered}–
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                        {ch.score}/{ch.maxScore}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                        {ch.attempted > 0 ? `${ch.accuracy}%` : '—'}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                        {formatSecondsShort(ch.avgTimeSec)}
                      </td>
                      <td className="px-3 py-2.5">{renderStatusBadge(ch.status)}</td>
                      <td className="print:hidden px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              view: 'practice',
                              examId: attempt.examId,
                              subject: ch.subject,
                              chapter: ch.chapter,
                            })
                          }
                          className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                        >
                          Practice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* 5. Question-by-Question Review & Solutions */}
      <section id="question-review-section" className="space-y-4 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E0E0E0] dark:border-[#383838] pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#242424] dark:text-white">
                Question-by-Question Review &amp; Solutions
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Full question metadata, syllabus mapping, time spent, blunder tags, and verified explanations.
              </p>
            </div>
            {canViewSolutions && (incorrectQuestions.length > 0 || unansweredQuestions.length > 0) && (
              <button
                type="button"
                onClick={() =>
                  setRetryModal({
                    open: true,
                    scope:
                      reviewFilter === 'unanswered' && unansweredQuestions.length > 0
                        ? 'unanswered'
                        : incorrectQuestions.length > 0
                        ? 'incorrect'
                        : 'unanswered',
                  })
                }
                className="print:hidden fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                <span>
                  {reviewFilter === 'unanswered' && unansweredQuestions.length > 0
                    ? `Practice Skipped (${unansweredQuestions.length})`
                    : incorrectQuestions.length > 0
                    ? `Practice Wrong (${incorrectQuestions.length})`
                    : `Practice Skipped (${unansweredQuestions.length})`}
                </span>
              </button>
            )}
          </div>

          <div className="print:hidden flex items-center gap-4 overflow-x-auto -mb-[11px]">
            {(
              [
                { id: 'all', label: `All (${testQuestions.length})` },
                { id: 'correct', label: `Correct (${summary.correctCount})` },
                { id: 'incorrect', label: `Incorrect (${summary.incorrectCount})` },
                { id: 'unanswered', label: `Skipped (${summary.unansweredCount})` },
                { id: 'marked', label: `Marked (${attempt.markedIds.length})` },
                ...(blunderBreakdown.byCategory.rush_blunder.count > 0
                  ? [
                      {
                        id: 'rush_blunder' as const,
                        label: `Rush Blunder (${blunderBreakdown.byCategory.rush_blunder.count})`,
                      },
                    ]
                  : []),
                ...(blunderBreakdown.byCategory.time_trap.count > 0
                  ? [
                      {
                        id: 'time_trap' as const,
                        label: `Time Trap (${blunderBreakdown.byCategory.time_trap.count})`,
                      },
                    ]
                  : []),
                ...(blunderBreakdown.byCategory.overtime_correct.count > 0
                  ? [
                      {
                        id: 'overtime_correct' as const,
                        label: `Overtime (${blunderBreakdown.byCategory.overtime_correct.count})`,
                      },
                    ]
                  : []),
                ...(blunderBreakdown.byCategory.skipped_drain.count > 0
                  ? [
                      {
                        id: 'skipped_drain' as const,
                        label: `Time Drain (${blunderBreakdown.byCategory.skipped_drain.count})`,
                      },
                    ]
                  : []),
              ] as const
            ).map((tab) => {
              const active = reviewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`relative pb-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {!canViewSolutions ? (
          <div className="fluent-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#EBF3FC] dark:bg-[#0E2A47] border border-[#B4D6FA] dark:border-[#1E4B7A] flex items-center justify-center text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Purchase Required to View Paper Answers &amp; Solutions
                </h3>
                <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                  Active Test Series access is required to inspect the full question paper, official answer keys, and step-by-step explanations.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openPackageModal({ test: test ?? null })}
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Buy Package to Unlock</span>
            </button>
          </div>
        ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const origIndex = testQuestions.findIndex((item) => item.id === q.id);
            const chosen = attempt.answers[q.id];
            const answered = isQuestionAnswered(chosen);
            const isCorrect = isAnswerCorrect(q, chosen);
            const timeSpent = attempt.questionTimes[q.id] || 0;
            const isNumerical = q.questionType === 'numerical';
            const qPos = getQuestionPositiveMarks(q, test);
            const qNeg = getQuestionNegativeMarks(q, test);
            const marksAwarded = q.isDropped
              ? qPos
              : !answered
              ? 0
              : isCorrect
              ? qPos
              : -qNeg;
            const qMeta = resolveQuestionMetadata(q, exams, tests);

            return (
              <article key={q.id} className="fluent-card p-5 print-avoid-break">
                <div className="pb-3 border-b border-[#EBEBEB] dark:border-[#333333]">
                  <QuestionMetadataStrip
                    meta={qMeta}
                    extraRight={
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums">
                        <span className="font-bold text-[#242424] dark:text-white">
                          Q{origIndex + 1}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#616161] dark:text-[#ADADAD]">
                          <Clock className="w-3.5 h-3.5" />
                          {formatSecondsShort(timeSpent)}
                        </span>
                        {(() => {
                          const timing = timingByQuestionId.get(q.id);
                          if (!timing || !blunderBreakdown.hasTimingData) return null;
                          if (timing.blunderCategory === 'fast_correct' || timing.blunderCategory === 'skipped_quick') {
                            return null;
                          }
                          const isDanger =
                            timing.blunderCategory === 'rush_blunder' ||
                            timing.blunderCategory === 'time_trap';
                          return (
                            <span
                              className={`font-sans text-[11px] font-semibold ${
                                isDanger
                                  ? 'text-[#C50F1F] dark:text-[#F1707B]'
                                  : timing.blunderCategory === 'skipped_drain'
                                  ? 'text-[#0F6CBD] dark:text-[#479EF5]'
                                  : 'text-[#BC4B09] dark:text-[#F4A261]'
                              }`}
                            >
                              {getBlunderLabel(timing.blunderCategory)}
                            </span>
                          );
                        })()}
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 font-sans font-semibold text-[#107C10] dark:text-[#54B054]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {q.isDropped ? `Dropped (+${qPos})` : `Correct (+${qPos})`}
                            </span>
                          </span>
                        ) : answered ? (
                          <span className="inline-flex items-center gap-1 font-sans font-semibold text-[#C50F1F] dark:text-[#F1707B]">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Incorrect ({marksAwarded})</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-sans font-medium text-[#616161] dark:text-[#ADADAD]">
                            <MinusCircle className="w-3.5 h-3.5" />
                            <span>Skipped (0)</span>
                          </span>
                        )}
                      </div>
                    }
                  />
                </div>

                <div className="mt-3 text-sm sm:text-base font-medium text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                {isNumerical ? (
                  <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                    <div
                      className={`px-3 py-2 rounded border font-mono ${
                        isCorrect
                          ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F]'
                          : answered
                          ? 'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]'
                          : 'border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD]'
                      }`}
                    >
                      Your Answer: <span className="font-bold">{answered ? String(chosen) : 'Not Attempted'}</span>
                    </div>
                    <div className="px-3 py-2 rounded border border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-mono">
                      Official Key: <span className="font-bold">{formatOfficialAnswerKey(q)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isAnswer = isOptionCorrectKey(q, oIdx);
                      const isUserPick = isOptionUserSelected(q, chosen, oIdx);
                      const optImg = q.optionImages?.[oIdx];

                      let style =
                        'border-[#E0E0E0] dark:border-[#383838] bg-white dark:bg-[#1F1F1F] text-[#424242] dark:text-[#D6D6D6]';
                      if (isAnswer) {
                        style =
                          'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                      } else if (isUserPick && !isAnswer) {
                        style =
                          'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]';
                      }

                      return (
                        <div
                          key={oIdx}
                          className={`px-3 py-2 rounded border text-xs sm:text-sm flex items-start gap-2 ${style}`}
                        >
                          <span className="font-mono text-xs font-semibold shrink-0 mt-0.5">
                            {OPTION_LABELS[oIdx]}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-1.5">
                            {opt && <MathText text={opt} />}
                            {optImg && (
                              <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                <img
                                  src={optImg}
                                  alt={`Option ${OPTION_LABELS[oIdx]} graph`}
                                  loading="lazy"
                                  className="max-h-[150px] w-auto max-w-full object-contain"
                                />
                              </div>
                            )}
                          </div>
                          {isAnswer && (
                            <span className="text-[11px] font-semibold shrink-0">Correct</span>
                          )}
                          {isUserPick && !isAnswer && (
                            <span className="text-[11px] font-semibold shrink-0">Your pick</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3.5 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                  <p className="text-xs font-semibold text-[#242424] dark:text-white">
                    Solution · Official Answer Key: {formatOfficialAnswerKey(q)}
                  </p>
                  <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                    <MathText text={q.explanation} />
                  </div>
                  {q.explanationImageUrl && (
                    <div className="mt-2.5 rounded-lg border border-[#E0E0E0] dark:border-[#383838] bg-white p-2.5 flex justify-center overflow-x-auto">
                      <img
                        src={q.explanationImageUrl}
                        alt={`Solution diagram for ${q.chapter}`}
                        loading="lazy"
                        className="max-h-[280px] w-auto max-w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        )}
      </section>

      <RetryMissedModal
        open={retryModal.open}
        onClose={() => setRetryModal((prev) => ({ ...prev, open: false }))}
        testTitle={attempt.testTitle}
        incorrectQuestions={incorrectQuestions}
        unansweredQuestions={unansweredQuestions}
        initialScope={retryModal.scope}
        originalAnswers={attempt.answers}
      />
    </div>
  );
}
