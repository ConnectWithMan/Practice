import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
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
    coupons,
  } = useApp();
  const [examFilter, setExamFilter] = useState<string>('all');
  const [expandedSeriesId, setExpandedSeriesId] = useState<string | null>(null);

  const comboSeries = useMemo(
    () =>
      testSeries.find(
        (s) => s.id === COMBO_SERIES_ID || getSeriesCoveredExamIds(s).length > 1
      ) || null,
    [testSeries]
  );

  const liveCheckoutCoupons = useMemo(
    () => coupons.filter((c) => c.showInCheckout !== false).slice(0, 2),
    [coupons]
  );

  const scrollToCompare = () => {
    document.getElementById('compare-plans-section')?.scrollIntoView({ behavior: 'smooth' });
  };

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
            JEE &amp; BITSAT 2027 Test Series
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Structured JEE Main, JEE Advanced, and BITSAT 2027 test series with full-length mocks, subject drills, percentile analytics, and 2017–2026 PYQ archives.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filtered.length >= 2 && (
            <button
              type="button"
              onClick={scrollToCompare}
              className="fluent-btn-secondary h-9 px-3 text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              Compare Plans
            </button>
          )}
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
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            filtered.length >= 4
              ? 'xl:grid-cols-4 lg:grid-cols-3'
              : filtered.length === 3
              ? 'lg:grid-cols-3'
              : ''
          } gap-3.5 items-stretch`}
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
              : series.examId === 'bitsat'
              ? 'BITSAT CBT (+3/−1)'
              : series.examId === 'jee-advanced'
              ? 'IIT Multi-Correct & Numerical'
              : 'NTA JEE Main (+4/−1)';

            const subjectsLabel =
              series.examId === 'bitsat'
                ? 'PCM, English & LR'
                : 'Physics, Chemistry & Maths';

            const visibleHighlights = isExpanded
              ? series.highlights
              : series.highlights.slice(0, 3);

            return (
              <div
                key={series.id}
                className={`fluent-card p-4 flex flex-col justify-between transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_4px_14px_rgba(0,0,0,0.3)] ${
                  enrolled
                    ? 'border-t-2 border-t-[#107C10] dark:border-t-[#54B054]'
                    : isCombo
                    ? 'border-t-2 border-t-[#0F6CBD] dark:border-t-[#479EF5]'
                    : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Card Header */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] truncate">
                        {examBadge}
                      </p>
                      {enrolled ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#107C10] dark:text-[#54B054] shrink-0">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Active</span>
                        </span>
                      ) : isCombo ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
                          <Sparkles className="w-3 h-3" />
                          <span>Save ₹199</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-[#616161] dark:text-[#9E9E9E] shrink-0">
                          {series.examId === 'bitsat' ? 'BITSAT 2027' : 'JEE 2027'}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1 text-[15px] font-semibold leading-snug text-[#242424] dark:text-white">
                      {series.title}
                    </h2>
                    <p className="mt-1 text-[11.5px] text-[#616161] dark:text-[#ADADAD] leading-snug line-clamp-2">
                      {series.description}
                    </p>
                  </div>

                  {/* Compact 4-Cell Content Breakdown */}
                  <div className="grid grid-cols-4 rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] py-2 px-1 text-center">
                    <div>
                      <p className="font-mono tabular-nums text-xs font-bold text-[#242424] dark:text-white">
                        {fullMocks.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Mocks</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-xs font-bold text-[#242424] dark:text-white">
                        {subjectMocks.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Subject</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-xs font-bold text-[#242424] dark:text-white">
                        {pyqPapers.length}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">PYQs</p>
                    </div>
                    <div className="border-l border-[#E0E0E0] dark:border-[#383838]">
                      <p className="font-mono tabular-nums text-xs font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                        {totalQuestions > 0 ? totalQuestions.toLocaleString() : series.totalTests}
                      </p>
                      <p className="text-[10px] text-[#616161] dark:text-[#ADADAD]">Qs</p>
                    </div>
                  </div>

                  {/* Compact Pattern Line + Highlights */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] truncate">
                      {patternLabel} · {subjectsLabel}
                    </p>
                    <ul className="space-y-1">
                      {visibleHighlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-1.5 text-[11.5px] leading-snug text-[#424242] dark:text-[#D6D6D6]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0 mt-px" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Enrolled Progress */}
                  {enrolled && coveredTests.length > 0 && (
                    <div className="rounded bg-[#F1FAF1] dark:bg-[#133213]/60 border border-[#9FD89F] dark:border-[#245A24] px-2.5 py-2">
                      <div className="flex items-center justify-between text-[11px] font-medium text-[#107C10] dark:text-[#54B054]">
                        <span>Progress</span>
                        <span className="font-mono tabular-nums">
                          {completedCount}/{coveredTests.length} ({completionPct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 w-full rounded-full bg-[#DCEEDC] dark:bg-[#1E441E] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#107C10] dark:bg-[#54B054] transition-all"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Compact Expandable Sample Papers & Quick Links */}
                  <div className="pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSeriesId((prev) => (prev === series.id ? null : series.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide details' : 'Preview tests'}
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
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                      >
                        <span>Browse</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-2.5 space-y-2">
                        {/* Inline Plan Comparison */}
                        <div className="rounded border border-[#D4E4F7] dark:border-[#244A73] bg-[#F5F9FE] dark:bg-[#0E2A47]/45 px-2.5 py-2 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                              {isCombo ? 'Combo Value' : 'Plan Comparison'}
                            </span>
                            {filtered.length >= 2 && (
                              <button
                                type="button"
                                onClick={scrollToCompare}
                                className="text-[10.5px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                              >
                                Full table ↓
                              </button>
                            )}
                          </div>
                          {isCombo ? (
                            <p className="text-[11px] leading-snug text-[#424242] dark:text-[#D6D6D6]">
                              Saves <span className="font-mono font-bold text-[#107C10] dark:text-[#54B054]">₹199</span> vs buying JEE Main (₹499) + Advanced (₹499) separately.
                            </p>
                          ) : comboSeries && getSeriesCoveredExamIds(comboSeries).includes(series.examId) ? (
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] leading-snug text-[#424242] dark:text-[#D6D6D6]">
                                Add <span className="font-semibold">₹{Math.max(0, comboSeries.price - series.price)}</span> for{' '}
                                <span className="font-semibold">Combined</span> (save ₹199)
                              </p>
                              <button
                                type="button"
                                onClick={() => openPackageModal({ series: comboSeries })}
                                className="text-[10.5px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline shrink-0 cursor-pointer"
                              >
                                View
                              </button>
                            </div>
                          ) : (
                            <p className="text-[11px] leading-snug text-[#424242] dark:text-[#D6D6D6]">
                              Includes all {fullMocks.length} full mocks, {subjectMocks.length} subject tests &amp; {pyqPapers.length} PYQs for 1 year.
                            </p>
                          )}
                        </div>

                        {sampleTests.length > 0 && (
                          <div className="space-y-1.5">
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
                                  className="w-full text-left px-2 py-1.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] hover:bg-[#F0F6FC] dark:hover:bg-[#2A2A2A] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                                >
                                  <div className="min-w-0">
                                    <p className="text-[11.5px] font-medium text-[#242424] dark:text-white truncate">
                                      {t.title}
                                    </p>
                                    <p className="text-[10.5px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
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
                    )}
                  </div>
                </div>

                {/* Compact Card Footer */}
                <div className="mt-3 pt-3 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white leading-tight">
                      {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
                    </p>
                    <p className="text-[10.5px] text-[#616161] dark:text-[#9E9E9E]">
                      {enrolled
                        ? accessExpiry
                          ? `Until ${formatAccessDate(accessExpiry)}`
                          : 'Unlocked'
                        : '1-Year Access'}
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
                      className="px-3 py-1.5 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Open
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPackageModal({ series })}
                      className="fluent-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* Side-by-Side Plan Comparison Table */}
      {filtered.length >= 2 && (
        <section id="compare-plans-section" className="fluent-card overflow-hidden scroll-mt-20">
          <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-[#242424] dark:text-white">
                Compare Plans
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                All packages include 1-year access, step-by-step solutions, and full performance analytics.
              </p>
            </div>
            {liveCheckoutCoupons.length > 0 && (
              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                Available codes:{' '}
                {liveCheckoutCoupons.map((c, idx) => (
                  <React.Fragment key={c.code}>
                    {idx > 0 && ' or '}
                    <span className="font-mono font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                      {c.code}
                    </span>
                  </React.Fragment>
                ))}{' '}
                at checkout.
              </p>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
                  <th className="px-4 py-3 font-semibold text-[#616161] dark:text-[#ADADAD] min-w-[160px]">
                    Feature
                  </th>
                  {filtered.map((s) => {
                    const isComboCol =
                      s.id === COMBO_SERIES_ID || getSeriesCoveredExamIds(s).length > 1;
                    return (
                      <th
                        key={s.id}
                        className={`px-4 py-3 font-semibold text-[#242424] dark:text-white min-w-[165px] ${
                          isComboCol ? 'bg-[#F5F9FE] dark:bg-[#0E2A47]/40' : ''
                        }`}
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="leading-snug">{s.title.replace(' 2027 ', ' ')}</span>
                          {isComboCol && (
                            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                              <Sparkles className="w-3 h-3" />
                              Save ₹199
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {(() => {
                  const seriesStats = filtered.map((s) => {
                    const coveredExams = getSeriesCoveredExamIds(s);
                    const coveredTests = tests.filter((t) => coveredExams.includes(t.examId));
                    const fullCount = coveredTests.filter((t) => t.type === 'mock_full').length;
                    const subCount = coveredTests.filter((t) => t.type === 'mock_subject').length;
                    const pyqCount = coveredTests.filter((t) => t.type === 'pyq').length;
                    const totalQs = coveredTests.reduce(
                      (sum, t) => sum + (t.questionIds?.length || questionCountByTestId.get(t.id) || 0),
                      0
                    );
                    const isComboCol = s.id === COMBO_SERIES_ID || coveredExams.length > 1;
                    return {
                      s,
                      isComboCol,
                      examLabel: getSeriesExamBadgeLabel(s, exams),
                      fullCount,
                      subCount,
                      pyqCount,
                      totalTests: coveredTests.length || s.totalTests,
                      totalQs,
                      pattern: isComboCol
                        ? 'NTA & IIT CBT'
                        : s.examId === 'bitsat'
                        ? 'BITSAT (+3/−1)'
                        : s.examId === 'jee-advanced'
                        ? 'IIT Multi & Num.'
                        : 'NTA (+4/−1)',
                    };
                  });

                  const colCls = (isComboCol: boolean) =>
                    `px-4 py-2.5 ${isComboCol ? 'bg-[#F5F9FE]/70 dark:bg-[#0E2A47]/25' : ''}`;

                  return (
                    <>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Price (1-Year)
                        </td>
                        {seriesStats.map(({ s, isComboCol }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} font-mono tabular-nums font-bold text-[#242424] dark:text-white`}
                          >
                            {s.isFree ? 'Free' : `₹${s.price.toLocaleString()}`}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Exams Covered
                        </td>
                        {seriesStats.map(({ s, isComboCol, examLabel }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} text-[#424242] dark:text-[#D6D6D6]`}
                          >
                            {examLabel}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Full-Length Mocks
                        </td>
                        {seriesStats.map(({ s, isComboCol, fullCount }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} font-mono tabular-nums text-[#242424] dark:text-white`}
                          >
                            {fullCount}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Subject Mocks
                        </td>
                        {seriesStats.map(({ s, isComboCol, subCount }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} font-mono tabular-nums text-[#242424] dark:text-white`}
                          >
                            {subCount}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Official PYQ Papers
                        </td>
                        {seriesStats.map(({ s, isComboCol, pyqCount }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} font-mono tabular-nums text-[#242424] dark:text-white`}
                          >
                            {pyqCount}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Total Questions
                        </td>
                        {seriesStats.map(({ s, isComboCol, totalQs }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} font-mono tabular-nums font-semibold text-[#0F6CBD] dark:text-[#479EF5]`}
                          >
                            {totalQs > 0 ? `${totalQs.toLocaleString()}+` : '—'}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Pattern
                        </td>
                        {seriesStats.map(({ s, isComboCol, pattern }) => (
                          <td
                            key={s.id}
                            className={`${colCls(isComboCol)} text-[#424242] dark:text-[#D6D6D6]`}
                          >
                            {pattern}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Solutions &amp; PDF Scorecard
                        </td>
                        {seriesStats.map(({ s, isComboCol }) => (
                          <td key={s.id} className={colCls(isComboCol)}>
                            <Check className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-[#616161] dark:text-[#ADADAD]">
                          Retry Wrong Questions
                        </td>
                        {seriesStats.map(({ s, isComboCol }) => (
                          <td key={s.id} className={colCls(isComboCol)}>
                            <Check className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#616161] dark:text-[#ADADAD]" />
                        {seriesStats.map(({ s, isComboCol }) => {
                          const enrolled = isSeriesEnrolled(s.id);
                          return (
                            <td key={s.id} className={`${colCls(isComboCol)} py-3`}>
                              {enrolled ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    isComboCol
                                      ? navigate({ view: 'mock-tests' })
                                      : navigate({ view: 'exam-detail', examId: s.examId, tab: 'mocks' })
                                  }
                                  className="px-3 py-1.5 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer whitespace-nowrap"
                                >
                                  Active · Open
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => openPackageModal({ series: s })}
                                  className={`${
                                    isComboCol ? 'fluent-btn-primary' : 'fluent-btn-secondary'
                                  } px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer`}
                                >
                                  Buy ₹{s.price.toLocaleString()}
                                </button>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    </>
                  );
                })()}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
