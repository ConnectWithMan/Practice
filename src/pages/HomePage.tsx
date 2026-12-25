import React, { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, Bookmark, Check, Clock, Lock, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSeriesCoveredExamIds, getSeriesExamBadgeLabel } from '../data/seedCatalog';
import { ExamCardGraphic, HomeHeroGraphic } from '../components/FeatureGraphics';
import { StudentDashboardPage } from './StudentDashboardPage';

interface HomePageProps {
  initialTab?: 'overview' | 'saved';
}

export function HomePage({ initialTab }: HomePageProps) {
  const {
    exams,
    tests,
    testSeries,
    questions,
    attempts,
    user,
    profile,
    navigate,
    isTestSaved,
    toggleSaveTest,
    isSeriesEnrolled,
    hasTestAccess,
    openPackageModal,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(exams.map((e) => e.category)));
    return ['All', ...unique];
  }, [exams]);

  const filteredExams = useMemo(() => {
    if (selectedCategory === 'All') return exams;
    return exams.filter((e) => e.category === selectedCategory);
  }, [exams, selectedCategory]);

  const popularTests = useMemo(() => {
    const freeSamples = tests.filter((t) => t.isFree);
    const otherPopular = tests.filter((t) => !t.isFree && t.isPopular);
    return [...freeSamples, ...otherPopular].slice(0, 6);
  }, [tests]);
  const featuredSeries = useMemo(() => testSeries.filter((s) => s.featured).slice(0, 3), [testSeries]);
  const starterTest =
    tests.find((t) => t.isFree && t.type === 'mock_full') ||
    tests.find((t) => t.isFree) ||
    popularTests[0] ||
    tests[0];

  const completedAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'completed'),
    [attempts]
  );
  const ongoingAttempt = useMemo(
    () => attempts.find((a) => a.status === 'in_progress'),
    [attempts]
  );
  const avgAccuracy = useMemo(() => {
    if (completedAttempts.length === 0) return null;
    const sum = completedAttempts.reduce((acc, a) => acc + a.accuracy, 0);
    return Number((sum / completedAttempts.length).toFixed(1));
  }, [completedAttempts]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Command Header + Editorial Focus Banner */}
      <section className="fluent-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                Practice. Prepare. Perform. · JEE &amp; BITSAT 2027
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white leading-tight max-w-xl">
                {user
                  ? `${profile?.displayName || user.displayName || 'Student'}’s Exam Preparation Hub`
                  : 'Structured JEE & BITSAT 2027 mock tests, official PYQs, and precision score analytics.'}
              </h1>
              <p className="mt-3 text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed max-w-xl">
                Built for engineering aspirants — launch timed CBT exams for JEE Main, JEE Advanced, and BITSAT, practice official 2017–2026 PYQs with step-by-step solutions, and monitor your accuracy and pacing in one place.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {ongoingAttempt ? (
                  <button
                    type="button"
                    onClick={() => {
                      const ongoingTest = tests.find((t) => t.id === ongoingAttempt.testId);
                      if (ongoingTest && !hasTestAccess(ongoingTest)) {
                        openPackageModal({ test: ongoingTest });
                        return;
                      }
                      navigate({
                        view: 'test-runner',
                        testId: ongoingAttempt.testId,
                        resumeAttemptId: ongoingAttempt.id,
                      });
                    }}
                    className="fluent-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Resume: {ongoingAttempt.testTitle.slice(0, 28)}</span>
                  </button>
                ) : starterTest && hasTestAccess(starterTest) ? (
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'test-runner', testId: starterTest.id })}
                    className="fluent-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{starterTest.isFree ? 'Attempt Free Mock' : 'Start Mock Test'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openPackageModal({ test: starterTest })}
                    className="fluent-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlock Mock Series</span>
                  </button>
                )}

                {user && (
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'performance' })}
                    className="fluent-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                    <span>Performance</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => navigate({ view: 'practice' })}
                  className="fluent-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Question Bank</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#616161] dark:text-[#ADADAD]">
              <span>JEE Main 2027</span>
              <span>JEE Advanced 2027</span>
              <span>BITSAT 2027</span>
              <span>PCM</span>
              <span>English &amp; LR</span>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[240px] lg:min-h-0 bg-[#F3F7FC] dark:bg-[#161D26] border-t lg:border-t-0 lg:border-l border-[#E0E0E0] dark:border-[#383838]">
            <HomeHeroGraphic className="w-full h-full" />
          </div>
        </div>
      </section>

      {user ? (
        <section className="space-y-4">
          <StudentDashboardPage mode="home" embedded initialTab={initialTab} />
        </section>
      ) : (
        /* 4-Column Fluent 2 KPI Tiles */
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="fluent-card p-4 sm:p-5">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Exam Categories</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
              {exams.length}
            </p>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#9E9E9E]">
              Active syllabus tracks
            </p>
          </div>

          <div className="fluent-card p-4 sm:p-5">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Mock Tests & PYQs</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
              {tests.length}
            </p>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#9E9E9E]">
              Timed CBT papers ready
            </p>
          </div>

          <div className="fluent-card p-4 sm:p-5">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Question Bank</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
              {questions.length}+
            </p>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#9E9E9E]">
              Verified answer keys & solutions
            </p>
          </div>

          <div className="fluent-card p-4 sm:p-5">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              {avgAccuracy !== null ? 'Your Avg. Accuracy' : 'Test Series'}
            </p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
              {avgAccuracy !== null ? `${avgAccuracy}%` : testSeries.length}
            </p>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#9E9E9E]">
              {avgAccuracy !== null
                ? `${completedAttempts.length} completed ${completedAttempts.length === 1 ? 'test' : 'tests'}`
                : 'Structured exam bundles'}
            </p>
          </div>
        </section>
      )}

      {/* Section 1: Exam Tracks with Fluent 2 Pivot Underline Tabs */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#383838] pb-3">
          <div>
            <h2 className="text-lg font-semibold text-[#242424] dark:text-white">
              Exam Tracks
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Select an exam track for mocks, test series, PYQs, and chapter drills.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter exam tracks"
            className="flex items-center gap-5 overflow-x-auto -mb-[13px]"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative pb-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                  }`}
                >
                  {cat}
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

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExams.map((exam) => {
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
                <div className="aspect-[16/9] overflow-hidden border-b border-[#E0E0E0] dark:border-[#383838]">
                  <ExamCardGraphic
                    examId={exam.id}
                    examName={exam.name}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      {exam.category} · {exam.subjects.length} subjects ·{' '}
                      <span className="font-mono tabular-nums">{examTestsCount} papers</span>
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#242424] dark:text-white group-hover:text-[#0F6CBD] dark:group-hover:text-[#479EF5] transition-colors">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] line-clamp-2 leading-relaxed">
                      {exam.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {examSeriesCount} test series
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Popular Mock Tests & Official PYQs (Fluent 2 DataGrid) */}
      <section className="fluent-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#242424] dark:text-white">
              Popular Mock Tests & Previous-Year Papers
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              High-frequency timed tests ready for immediate CBT launch.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'mock-tests' })}
              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              All mock tests
            </button>
            <span className="text-xs text-[#D1D1D1] dark:text-[#474747]" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => navigate({ view: 'pyqs' })}
              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              All PYQ papers
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] text-xs text-[#616161] dark:text-[#ADADAD]">
                <th className="text-left px-5 py-2.5 font-medium">Test Paper</th>
                <th className="text-left px-4 py-2.5 font-medium">Exam & Type</th>
                <th className="text-right px-4 py-2.5 font-medium">Duration</th>
                <th className="text-right px-4 py-2.5 font-medium">Marks</th>
                <th className="text-right px-5 py-2.5 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
              {popularTests.map((test) => {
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
                  <tr
                    key={test.id}
                    className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]/60 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <p className="text-sm font-medium text-[#242424] dark:text-white">
                        {test.title}
                      </p>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                        {test.sections.join(', ')} · {test.difficulty}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                      <span>
                        {exam?.shortName || test.examId} · {typeLabel}
                      </span>
                      {test.isFree && (
                        <span className="ml-1.5 font-semibold text-[#107C10] dark:text-[#54B054]">
                          · Free Sample
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD]" />
                        {test.durationMinutes}m
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                      {test.totalMarks}
                    </td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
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
                        {canAttempt ? (
                          <button
                            type="button"
                            onClick={() => navigate({ view: 'test-runner', testId: test.id })}
                            className="fluent-btn-primary px-3 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                          >
                            Start Test
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPackageModal({ test })}
                            className="fluent-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                          >
                            <Lock className="w-3 h-3" />
                            <span>Unlock</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Featured Test Series */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-[#242424] dark:text-white">
              Featured Test Series
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Exam-wise mock series with percentile projections and complete solution archives.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'test-series' })}
            className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            All series
          </button>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            featuredSeries.length >= 3 ? 'lg:grid-cols-3' : ''
          } gap-4`}
        >
          {featuredSeries.map((series) => {
            const coveredExams = getSeriesCoveredExamIds(series);
            const examBadge = getSeriesExamBadgeLabel(series, exams);
            const isCombo = coveredExams.length > 1;
            const enrolled = isSeriesEnrolled(series.id);
            return (
              <div
                key={series.id}
                className="fluent-card p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    {examBadge} ·{' '}
                    <span className="font-mono tabular-nums">{series.totalTests} tests</span> ·{' '}
                    {series.isFree ? 'Free Plan' : isCombo ? 'Combined Pass' : 'Season Pass'}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#242424] dark:text-white">
                    {series.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                    {series.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {series.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#424242] dark:text-[#D6D6D6]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white">
                      {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
                    </span>
                    <p className="text-[11px] text-[#616161] dark:text-[#9E9E9E]">
                      {series.isFree ? 'Open access' : '1-Year Access'}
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
                      className="px-3.5 py-1.5 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer whitespace-nowrap"
                    >
                      Enrolled · Open
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPackageModal({ series })}
                      className="fluent-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                    >
                      {series.isFree ? 'Enroll Free' : 'Buy Package'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
