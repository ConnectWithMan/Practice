import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  Layers,
  Lock,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSeriesCoveredExamIds } from '../data/seedCatalog';
import { ExamCardGraphic } from '../components/FeatureGraphics';
import { formatSecondsShort } from '../utils/performanceAnalytics';

interface HomePageProps {
  initialTab?: 'overview' | 'saved';
}

export function HomePage({ initialTab = 'overview' }: HomePageProps) {
  const {
    exams,
    tests,
    testSeries,
    questions,
    attempts,
    savedTests,
    user,
    profile,
    navigate,
    isTestSaved,
    toggleSaveTest,
    hasTestAccess,
    openPackageModal,
    updateTargetExam,
  } = useApp();

  const [listTab, setListTab] = useState<'popular' | 'saved'>(
    initialTab === 'saved' ? 'saved' : 'popular'
  );

  React.useEffect(() => {
    setListTab(initialTab === 'saved' ? 'saved' : 'popular');
  }, [initialTab]);

  const targetExamId = useMemo(() => {
    if (profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)) {
      return profile.targetExamId;
    }
    return exams[0]?.id || 'jee-main';
  }, [profile?.targetExamId, exams]);

  const ongoingAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'in_progress'),
    [attempts]
  );
  const completedAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'completed'),
    [attempts]
  );

  const avgStats = useMemo(() => {
    if (completedAttempts.length === 0) return null;
    const totalAcc = completedAttempts.reduce((acc, a) => acc + a.accuracy, 0);
    const totalQs = completedAttempts.reduce(
      (acc, a) => acc + a.correctCount + a.incorrectCount,
      0
    );
    const totalTime = completedAttempts.reduce((acc, a) => acc + (a.elapsedSeconds || 0), 0);
    return {
      avgAccuracy: Math.round((totalAcc / completedAttempts.length) * 10) / 10,
      avgTimeSec: totalQs > 0 ? Math.round(totalTime / totalQs) : 0,
    };
  }, [completedAttempts]);

  const popularTests = useMemo(() => {
    const targetFree = tests.filter((t) => t.isFree && t.examId === targetExamId);
    const targetPopular = tests.filter(
      (t) => !t.isFree && t.isPopular && t.examId === targetExamId
    );
    const targetRest = tests.filter(
      (t) => !t.isFree && !t.isPopular && t.examId === targetExamId
    );
    const otherFree = tests.filter((t) => t.isFree && t.examId !== targetExamId);
    const otherPopular = tests.filter(
      (t) => !t.isFree && t.isPopular && t.examId !== targetExamId
    );
    return [...targetFree, ...otherFree, ...targetPopular, ...targetRest, ...otherPopular].slice(
      0,
      5
    );
  }, [tests, targetExamId]);

  const latestCompleted = useMemo(() => {
    if (completedAttempts.length === 0) return null;
    const toMs = (value: unknown): number => {
      if (!value) return 0;
      if (typeof value === 'number') return value;
      if (typeof value === 'string') return Date.parse(value) || 0;
      if (value instanceof Date) return value.getTime();
      if (typeof value === 'object' && 'toMillis' in value && typeof (value as { toMillis?: unknown }).toMillis === 'function') {
        return (value as { toMillis: () => number }).toMillis();
      }
      if (typeof value === 'object' && 'seconds' in value && typeof (value as { seconds?: unknown }).seconds === 'number') {
        return (value as { seconds: number }).seconds * 1000;
      }
      return 0;
    };
    const sorted = [...completedAttempts].sort((a, b) => {
      const aTime = toMs(a.updatedAt) || toMs(a.createdAt);
      const bTime = toMs(b.updatedAt) || toMs(b.createdAt);
      return bTime - aTime;
    });
    return sorted[0];
  }, [completedAttempts]);

  const savedTestRows = useMemo(() => {
    return savedTests
      .map((st) => tests.find((t) => t.id === st.testId))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [savedTests, tests]);

  const starterTest =
    tests.find((t) => t.isFree && t.type === 'mock_full') ||
    tests.find((t) => t.isFree) ||
    popularTests[0] ||
    tests[0];

  const handleSelectListTab = (next: 'popular' | 'saved') => {
    setListTab(next);
    navigate({ view: 'home', tab: next === 'saved' ? 'saved' : 'overview' });
  };

  const primaryOngoing = ongoingAttempts[0];
  const visibleTests = listTab === 'saved' ? savedTestRows : popularTests;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Clean, Focused Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E0E0E0] dark:border-[#383838]">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white leading-tight">
            {user
              ? `Welcome back, ${profile?.displayName || user.displayName || 'Student'}`
              : 'JEE & BITSAT 2027 Preparation'}
          </h1>
          <p className="mt-1 text-sm text-[#616161] dark:text-[#ADADAD]">
            Timed CBT mocks, official 2017–2026 PYQs, and chapter-level analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {user && exams.length > 0 && (
            <select
              aria-label="Target exam track"
              value={targetExamId}
              onChange={(e) => void updateTargetExam(e.target.value)}
              className="fluent-input h-9 px-3 text-xs font-medium cursor-pointer"
            >
              {exams.map((e) => (
                <option key={e.id} value={e.id}>
                  Target: {e.shortName}
                </option>
              ))}
            </select>
          )}

          {primaryOngoing ? (
            <button
              type="button"
              onClick={() => {
                const ongoingTest = tests.find((t) => t.id === primaryOngoing.testId);
                if (ongoingTest && !hasTestAccess(ongoingTest)) {
                  openPackageModal({ test: ongoingTest });
                  return;
                }
                navigate({
                  view: 'test-runner',
                  testId: primaryOngoing.testId,
                  resumeAttemptId: primaryOngoing.id,
                });
              }}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Resume Test</span>
            </button>
          ) : starterTest && hasTestAccess(starterTest) ? (
            <button
              type="button"
              onClick={() => navigate({ view: 'test-runner', testId: starterTest.id })}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{starterTest.isFree ? 'Start Free Mock' : 'Start Mock Test'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openPackageModal({ test: starterTest })}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Unlock Mocks</span>
            </button>
          )}
        </div>
      </section>

      {/* Compact 4-Column Summary Strip */}
      <section className="fluent-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
        {user ? (
          <>
            <button
              type="button"
              onClick={() => navigate({ view: 'performance', tab: 'history' })}
              className="p-4 text-left hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40 transition-colors cursor-pointer"
            >
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Tests Completed</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {completedAttempts.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'performance', tab: 'analysis' })}
              className="p-4 text-left hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40 transition-colors cursor-pointer"
            >
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Avg. Accuracy</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {avgStats ? `${avgStats.avgAccuracy}%` : '—'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'performance', tab: 'analysis' })}
              className="p-4 text-left hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40 transition-colors cursor-pointer"
            >
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Avg. Time / Q</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {avgStats && avgStats.avgTimeSec > 0 ? formatSecondsShort(avgStats.avgTimeSec) : '—'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectListTab('saved')}
              className="p-4 text-left hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40 transition-colors cursor-pointer"
            >
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Saved Tests</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {savedTestRows.length}
              </p>
            </button>
          </>
        ) : (
          <>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Exam Tracks</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {exams.length}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Mock Tests &amp; PYQs</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {tests.length}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Question Bank</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {questions.length.toLocaleString()}+
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Test Series</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {testSeries.length}
              </p>
            </div>
          </>
        )}
      </section>

      {/* Single-Line Actionable Next Step (only for signed-in users with history) */}
      {user && latestCompleted && (
        <section className="fluent-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <RotateCcw className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
            <p className="text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] truncate">
              {latestCompleted.incorrectCount > 0 ? (
                <>
                  Last test:{' '}
                  <span className="font-semibold text-[#242424] dark:text-white">
                    {latestCompleted.incorrectCount} wrong
                  </span>{' '}
                  in {latestCompleted.testTitle}
                </>
              ) : (
                <>
                  Great run on{' '}
                  <span className="font-semibold text-[#242424] dark:text-white">
                    {latestCompleted.testTitle}
                  </span>{' '}
                  ({latestCompleted.accuracy}% accuracy)
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-xs">
            <button
              type="button"
              onClick={() => navigate({ view: 'notes' })}
              className="font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Study notes
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'results', attemptId: latestCompleted.id })}
              className="inline-flex items-center gap-1 font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>
                {latestCompleted.incorrectCount > 0 ? 'Review & retry wrong' : 'View scorecard'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* In-Progress Resume Bar (only when an attempt is paused) */}
      {ongoingAttempts.length > 0 && (
        <section className="fluent-card overflow-hidden">
          <div className="px-4 py-2.5 bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC4B09] dark:text-[#FAA06B]">
              <Clock className="w-3.5 h-3.5" />
              Continue where you left off
            </span>
            <span className="font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#ADADAD]">
              {ongoingAttempts.length} in progress
            </span>
          </div>
          <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
            {ongoingAttempts.slice(0, 3).map((att) => {
              const answered = Object.keys(att.answers || {}).length;
              const total = Math.max(
                answered,
                att.correctCount + att.incorrectCount + att.unansweredCount,
                1
              );
              const attTest = tests.find((t) => t.id === att.testId);
              const canResume = !attTest || hasTestAccess(attTest);
              return (
                <div
                  key={att.id}
                  className="px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#242424] dark:text-white truncate">
                      {att.testTitle}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {answered}/{total} answered
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      canResume
                        ? navigate({
                            view: 'test-runner',
                            testId: att.testId,
                            resumeAttemptId: att.id,
                          })
                        : openPackageModal({ test: attTest })
                    }
                    className="fluent-btn-primary h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {canResume ? 'Resume' : 'Unlock'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Exam Tracks (Compact Unclipped Banner Cards) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-[#242424] dark:text-white">
            Exam Tracks
          </h2>
          <button
            type="button"
            onClick={() => navigate({ view: 'exams' })}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
          >
            <span>All exams</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {exams.map((exam) => {
            const examTestsCount = tests.filter((t) => t.examId === exam.id).length;
            const examSeriesCount = testSeries.filter((s) =>
              getSeriesCoveredExamIds(s).includes(exam.id)
            ).length;
            return (
              <article
                key={exam.id}
                onClick={() => navigate({ view: 'exam-detail', examId: exam.id })}
                className="fluent-card-interactive overflow-hidden cursor-pointer flex flex-col group"
              >
                <div className="h-24 overflow-hidden border-b border-[#E0E0E0] dark:border-[#383838]">
                  <ExamCardGraphic
                    examId={exam.id}
                    examName={exam.name}
                    compact
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#242424] dark:text-white group-hover:text-[#0F6CBD] dark:group-hover:text-[#479EF5] transition-colors truncate">
                      {exam.name}
                    </h3>
                    <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {examTestsCount} papers · {examSeriesCount} series
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Launch Tests & Saved Tests */}
      <section className="fluent-card overflow-hidden">
        <div className="px-4 py-3 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5" role="tablist" aria-label="Home test list">
            <button
              type="button"
              role="tab"
              aria-selected={listTab === 'popular'}
              onClick={() => handleSelectListTab('popular')}
              className={`relative py-1 text-xs sm:text-sm transition-colors cursor-pointer ${
                listTab === 'popular'
                  ? 'font-semibold text-[#242424] dark:text-white'
                  : 'font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
              }`}
            >
              Quick Start Tests
              {listTab === 'popular' && (
                <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#0F6CBD] dark:bg-[#479EF5]" />
              )}
            </button>

            {user && (
              <button
                type="button"
                role="tab"
                aria-selected={listTab === 'saved'}
                onClick={() => handleSelectListTab('saved')}
                className={`relative py-1 text-xs sm:text-sm transition-colors cursor-pointer ${
                  listTab === 'saved'
                    ? 'font-semibold text-[#242424] dark:text-white'
                    : 'font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                }`}
              >
                Saved ({savedTestRows.length})
                {listTab === 'saved' && (
                  <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#0F6CBD] dark:bg-[#479EF5]" />
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => navigate({ view: 'mock-tests' })}
              className="font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
            >
              Mock tests
            </button>
            <span className="text-[#D1D1D1] dark:text-[#474747]" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => navigate({ view: 'pyqs' })}
              className="font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
            >
              PYQs
            </button>
            <span className="text-[#D1D1D1] dark:text-[#474747]" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => navigate({ view: 'practice' })}
              className="font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
            >
              Question bank
            </button>
          </div>
        </div>

        {visibleTests.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <Bookmark className="w-6 h-6 text-[#616161] dark:text-[#ADADAD] mx-auto" />
            <p className="mt-2 text-sm font-medium text-[#242424] dark:text-white">
              No saved tests yet
            </p>
            <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
              Bookmark any mock test or PYQ paper to access it quickly from here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
            {visibleTests.map((test) => {
              const exam = exams.find((e) => e.id === test.examId);
              const saved = isTestSaved(test.id);
              const canAttempt = hasTestAccess(test);
              const typeLabel =
                test.type === 'pyq'
                  ? `PYQ ${test.year || ''}`.trim()
                  : test.type === 'mock_subject'
                  ? 'Subject Mock'
                  : 'Full Mock';

              return (
                <div
                  key={test.id}
                  className="px-4 py-3 flex items-center justify-between gap-4 hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]/50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#242424] dark:text-white truncate">
                      {test.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                      {exam?.shortName || test.examId} · {typeLabel} · {test.durationMinutes}m ·{' '}
                      {test.totalMarks} marks
                      {test.isFree && (
                        <span className="font-sans font-semibold text-[#107C10] dark:text-[#54B054]">
                          {' '}
                          · Free
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void toggleSaveTest(test)}
                      aria-label={saved ? 'Unsave test' : 'Save test'}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded border transition-colors cursor-pointer ${
                        saved
                          ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                          : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        canAttempt
                          ? navigate({ view: 'test-runner', testId: test.id })
                          : openPackageModal({ test })
                      }
                      className="fluent-btn-primary inline-flex items-center gap-1 h-8 px-3 text-xs whitespace-nowrap cursor-pointer"
                    >
                      {!canAttempt && <Lock className="w-3 h-3" />}
                      <span>{canAttempt ? 'Start' : 'Unlock'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Subtle Single-Line Link to Test Series */}
      <section className="fluent-card px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Layers className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5] shrink-0" />
          <p className="text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6]">
            Looking for full-length JEE &amp; BITSAT 2027 bundles? Explore all{' '}
            <span className="font-semibold text-[#242424] dark:text-white">
              {testSeries.length} test series
            </span>{' '}
            with 1-year access.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ view: 'test-series' })}
          className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View Test Series</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>
    </div>
  );
}
