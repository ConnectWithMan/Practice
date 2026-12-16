import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Lock,
  Play,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COMBO_SERIES_ID,
  getSeriesCoveredExamIds,
  getSeriesExamBadgeLabel,
} from '../data/seedCatalog';
import { formatAccessDate } from '../utils/access';

export function TestSeriesPage() {
  const {
    exams,
    tests,
    questions,
    attempts,
    testSeries,
    navigate,
    isSeriesEnrolled,
    getSeriesAccessExpiry,
    hasTestAccess,
    openPackageModal,
  } = useApp();
  const [examFilter, setExamFilter] = useState<string>('all');
  const [expandedSeriesId, setExpandedSeriesId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return testSeries.filter((s) => {
      if (examFilter !== 'all' && !getSeriesCoveredExamIds(s).includes(examFilter)) return false;
      return true;
    });
  }, [testSeries, examFilter]);

  const questionCountByTestId = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of questions) {
      if (q.testId) {
        counts.set(q.testId, (counts.get(q.testId) || 0) + 1);
      }
    }
    return counts;
  }, [questions]);

  const completedTestIds = useMemo(() => {
    const ids = new Set<string>();
    for (const att of attempts) {
      if (att.status === 'completed') {
        ids.add(att.testId);
      }
    }
    return ids;
  }, [attempts]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header + Fluent Command Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            JEE 2027 Test Series
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Full-season JEE 2027 structured test series with percentile analytics and detailed 2017–2026 solution archives.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            aria-label="Filter test series by exam"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Exams</option>
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No test series match these filters
          </p>
          <button
            type="button"
            onClick={() => setExamFilter('all')}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Show All Test Series
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            filtered.length >= 3 ? 'lg:grid-cols-3' : ''
          } gap-4 items-stretch`}
        >
          {filtered.map((series) => {
            const coveredExams = getSeriesCoveredExamIds(series);
            const examBadge = getSeriesExamBadgeLabel(series, exams);
            const isCombo = series.id === COMBO_SERIES_ID || coveredExams.length > 1;
            const enrolled = isSeriesEnrolled(series.id);
            const accessExpiry = getSeriesAccessExpiry(series.id);
            const isExpanded = expandedSeriesId === series.id;

            const coveredTests = tests.filter((t) => coveredExams.includes(t.examId));
            const fullMocks = coveredTests.filter((t) => t.type === 'mock_full');
            const subjectMocks = coveredTests.filter((t) => t.type === 'mock_subject');
            const pyqPapers = coveredTests.filter((t) => t.type === 'pyq');

            const totalQuestions = coveredTests.reduce(
              (sum, t) => sum + (t.questionIds?.length || questionCountByTestId.get(t.id) || 0),
              0
            );

            const completedCount = coveredTests.filter((t) => completedTestIds.has(t.id)).length;
            const completionPct =
              coveredTests.length > 0
                ? Math.min(100, Math.round((completedCount / coveredTests.length) * 100))
                : 0;

            const sampleTests = [
              ...fullMocks.slice(0, 2),
              ...subjectMocks.slice(0, 1),
              ...pyqPapers
                .slice()
                .sort((a, b) => (b.year || 0) - (a.year || 0))
                .slice(0, 2),
            ];

            const patternLabel = isCombo
              ? 'NTA (+4/−1) & IIT (+4/−2) CBT'
              : series.examId === 'jee-advanced'
              ? 'IIT Multi-Correct & Numerical'
              : 'NTA JEE Main Pattern (+4/−1)';

            return (
              <div
                key={series.id}
                className={`fluent-card p-5 flex flex-col justify-between transition-shadow hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_4px_16px_rgba(0,0,0,0.32)] ${
                  enrolled
                    ? 'border-t-2 border-t-[#107C10] dark:border-t-[#54B054]'
                    : isCombo
                    ? 'border-t-2 border-t-[#0F6CBD] dark:border-t-[#479EF5]'
                    : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Card Top Status & Exam Header */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                        {examBadge} · {isCombo ? 'Combined Pass' : 'Single Track'}
                      </p>
                      {enrolled ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#107C10] dark:text-[#54B054]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Active</span>
                        </span>
                      ) : isCombo ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Best Value · Save ₹99</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-[#616161] dark:text-[#9E9E9E]">
                          JEE 2027 Season
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1.5 text-base font-semibold text-[#242424] dark:text-white">
                      {series.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                      {series.description}
                    </p>
                  </div>

                  {/* 4-Cell Content Breakdown */}
                  <div className="grid grid-cols-4 gap-2 rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] p-2.5 text-center">
                    <div>
                      <p className="font-mono tabular-nums text-sm font-bold text-[#242424] dark:text-white">
                        {fullMocks.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Full Mocks</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-sm font-bold text-[#242424] dark:text-white">
                        {subjectMocks.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Subject</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-sm font-bold text-[#242424] dark:text-white">
                        {pyqPapers.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">PYQs</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-sm font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                        {totalQuestions > 0 ? totalQuestions.toLocaleString() : series.totalTests}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Questions</p>
                    </div>
                  </div>

                  {/* Highlights Checklist */}
                  <ul className="space-y-2">
                    {series.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-[#424242] dark:text-[#D6D6D6]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Included Platform Capabilities */}
                  <div className="pt-3 border-t border-[#EBEBEB] dark:border-[#333333] space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#616161] dark:text-[#ADADAD]">
                      <span>Subjects: Physics · Chemistry · Maths</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 text-xs text-[#424242] dark:text-[#D6D6D6]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
                        <span>{patternLabel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
                        <span>Printable Question Papers &amp; Official Answer Keys</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BarChart3 className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
                        <span>Scorecard, Time-per-Question &amp; Chapter Analytics</span>
                      </div>
                    </div>
                  </div>

                  {/* Enrolled Progress OR Sample Test Preview Toggle */}
                  {enrolled && coveredTests.length > 0 && (
                    <div className="rounded-md bg-[#F1FAF1] dark:bg-[#133213]/60 border border-[#9FD89F] dark:border-[#245A24] p-3">
                      <div className="flex items-center justify-between text-xs font-medium text-[#107C10] dark:text-[#54B054]">
                        <span>Your Series Progress</span>
                        <span className="font-mono tabular-nums">
                          {completedCount}/{coveredTests.length} completed ({completionPct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCEEDC] dark:bg-[#1E441E] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#107C10] dark:bg-[#54B054] transition-all"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Interactive Expandable Sample Papers & Quick Links */}
                  <div className="pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSeriesId((prev) => (prev === series.id ? null : series.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide included tests' : 'Preview included tests'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          isCombo
                            ? navigate({ view: 'mock-tests' })
                            : navigate({ view: 'exam-detail', examId: series.examId, tab: 'mocks' })
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                      >
                        <span>Browse tests</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {isExpanded && sampleTests.length > 0 && (
                      <div className="mt-3 space-y-1.5">
                        {sampleTests.map((t) => {
                          const canLaunch = hasTestAccess(t);
                          const qCount =
                            t.questionIds?.length || questionCountByTestId.get(t.id) || 0;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() =>
                                canLaunch
                                  ? navigate({ view: 'test-runner', testId: t.id })
                                  : openPackageModal({ series, test: t })
                              }
                              className="w-full text-left px-2.5 py-2 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] hover:bg-[#F0F6FC] dark:hover:bg-[#2A2A2A] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-[#242424] dark:text-white truncate">
                                  {t.title}
                                </p>
                                <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                                  {qCount} Qs · {t.durationMinutes}m · {t.totalMarks} marks
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
                                {canLaunch ? (
                                  <>
                                    <Play className="w-3 h-3 fill-current" />
                                    <span>Start</span>
                                  </>
                                ) : (
                                  <>
                                    <Lock className="w-3 h-3" />
                                    <span>Unlock</span>
                                  </>
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Price & Action */}
                <div className="mt-5 pt-4 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
                      {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
                    </p>
                    <p className="text-[11px] text-[#616161] dark:text-[#9E9E9E]">
                      {enrolled
                        ? accessExpiry
                          ? `Unlocked until ${formatAccessDate(accessExpiry)}`
                          : 'Full access unlocked'
                        : 'One-time · 1-Year Access (365 days)'}
                    </p>
                  </div>

                  {enrolled ? (
                    <button
                      type="button"
                      onClick={() =>
                        isCombo
                          ? navigate({ view: 'mock-tests' })
                          : navigate({ view: 'exam-detail', examId: series.examId, tab: 'mocks' })
                      }
                      className="px-3.5 py-2 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Enrolled · Open
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPackageModal({ series })}
                      className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {series.isFree ? 'Enroll Free' : 'Buy Package'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
