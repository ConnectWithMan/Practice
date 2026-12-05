import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  FileText,
  Play,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EnrollModal } from '../components/EnrollModal';
import type { TestSeries } from '../types/exam';

interface ExamDetailPageProps {
  examId: string;
  initialTab?: 'mocks' | 'series' | 'pyqs' | 'practice';
}

export function ExamDetailPage({ examId, initialTab = 'mocks' }: ExamDetailPageProps) {
  const {
    exams,
    tests,
    testSeries,
    questions,
    navigate,
    isTestSaved,
    toggleSaveTest,
    isSeriesEnrolled,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'mocks' | 'series' | 'pyqs' | 'practice'>(
    initialTab
  );
  const [enrollingSeries, setEnrollingSeries] = useState<TestSeries | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');

  const exam = exams.find((e) => e.id === examId) || exams[0];

  const examMocks = useMemo(
    () => tests.filter((t) => t.examId === exam?.id && t.type !== 'pyq'),
    [tests, exam?.id]
  );
  const examPyqs = useMemo(
    () =>
      tests
        .filter((t) => t.examId === exam?.id && t.type === 'pyq')
        .sort((a, b) => (b.year || 0) - (a.year || 0)),
    [tests, exam?.id]
  );
  const examSeries = useMemo(
    () => testSeries.filter((s) => s.examId === exam?.id),
    [testSeries, exam?.id]
  );
  const examQuestions = useMemo(
    () => questions.filter((q) => q.examId === exam?.id),
    [questions, exam?.id]
  );

  const chaptersBySubject = useMemo(() => {
    const map = new Map<string, { subject: string; chapter: string; count: number }>();
    for (const q of examQuestions) {
      if (selectedSubject !== 'All' && q.subject !== selectedSubject) continue;
      const key = `${q.subject}::${q.chapter}`;
      const prev = map.get(key);
      if (prev) prev.count += 1;
      else map.set(key, { subject: q.subject, chapter: q.chapter, count: 1 });
    }
    return Array.from(map.values());
  }, [examQuestions, selectedSubject]);

  if (!exam) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-sm text-[#616161] dark:text-[#ADADAD]">Exam not found.</p>
        <button
          type="button"
          onClick={() => navigate({ view: 'exams' })}
          className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
        >
          Back to Exams
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Fluent 2 Exam Workspace Header Card */}
      <section className="fluent-card px-6 pt-5 pb-0">
        <button
          type="button"
          onClick={() => navigate({ view: 'exams' })}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Exams</span>
        </button>

        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5">
          <div className="max-w-3xl">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              {exam.category} · {exam.subjects.join(' · ')}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white">
              {exam.name}
            </h1>
            <p className="mt-2 text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
              {exam.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {examMocks[0] && (
              <button
                type="button"
                onClick={() => navigate({ view: 'test-runner', testId: examMocks[0].id })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Mock Test</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate({ view: 'practice', examId: exam.id })}
              className="fluent-btn-secondary px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Topic Practice
            </button>
          </div>
        </div>

        {/* Fluent 2 Pivot Tabs */}
        <div className="flex items-center gap-6 border-t border-[#E0E0E0] dark:border-[#383838] overflow-x-auto">
          {(
            [
              { id: 'mocks', label: `Mock Tests (${examMocks.length})` },
              { id: 'series', label: `Test Series (${examSeries.length})` },
              { id: 'pyqs', label: `PYQ Papers (${examPyqs.length})` },
              { id: 'practice', label: `Practice Topics (${examQuestions.length})` },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-3 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
      </section>

      {/* Tab Content */}
      {activeTab === 'mocks' && (
        <div className="fluent-card overflow-hidden">
          {examMocks.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
              No mock tests published for {exam.shortName} yet.
            </div>
          ) : (
            <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
              {examMocks.map((test) => {
                const saved = isTestSaved(test.id);
                return (
                  <div
                    key={test.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/50 transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        {test.type === 'mock_full' ? 'Full-Length Mock' : 'Subject-Wise Mock'} ·{' '}
                        {test.difficulty} · {test.isFree ? 'Free' : 'Series Access'}
                      </p>
                      <h2 className="mt-1 text-sm sm:text-base font-semibold text-[#242424] dark:text-white">
                        {test.title}
                      </h2>
                      <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {test.durationMinutes} min
                        </span>
                        <span>{test.totalMarks} marks</span>
                        <span>
                          {test.markingSummary || `+${test.positiveMarks} / -${test.negativeMarks}`}
                        </span>
                        <span className="font-sans">{test.sections.join(', ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void toggleSaveTest(test)}
                        aria-label={saved ? 'Remove saved test' : 'Save test'}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded border transition-colors cursor-pointer ${
                          saved
                            ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                            : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'test-runner', testId: test.id })}
                        className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Attempt Mock
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'series' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {examSeries.length === 0 ? (
            <div className="md:col-span-2 fluent-card p-10 text-center text-sm text-[#616161]">
              No test series available for {exam.shortName} yet.
            </div>
          ) : (
            examSeries.map((series) => {
              const enrolled = isSeriesEnrolled(series.id);
              return (
                <div
                  key={series.id}
                  className="fluent-card p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                      {series.totalTests} tests · {series.isFree ? 'Free' : 'Paid Series'}
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-[#242424] dark:text-white">
                      {series.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                      {series.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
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
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-4">
                    <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white">
                      {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
                    </span>
                    {enrolled ? (
                      <button
                        type="button"
                        onClick={() => setActiveTab('mocks')}
                        className="px-3.5 py-1.5 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer"
                      >
                        Enrolled · Open Tests
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEnrollingSeries(series)}
                        className="fluent-btn-primary px-4 py-1.5 text-xs cursor-pointer"
                      >
                        {series.isFree ? 'Enroll Free' : 'Enroll Now'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === 'pyqs' && (
        <div className="fluent-card overflow-hidden">
          {examPyqs.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#616161]">
              No previous-year papers uploaded for {exam.shortName} yet.
            </div>
          ) : (
            <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
              {examPyqs.map((paper) => (
                <div
                  key={paper.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/50"
                >
                  <div>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                      Official PYQ · {paper.year || 'Recent'} · {paper.durationMinutes} min ·{' '}
                      {paper.totalMarks} marks
                    </p>
                    <h2 className="mt-1 text-sm sm:text-base font-semibold text-[#242424] dark:text-white">
                      {paper.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                      Complete answer key and step-by-step explanations included.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'pyqs' })}
                      className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Answer Key</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'test-runner', testId: paper.id })}
                      className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Solve Paper
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'practice' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#383838] pb-2.5">
            <div className="flex items-center gap-5 overflow-x-auto -mb-[11px]">
              {['All', ...exam.subjects].map((sub) => {
                const active = selectedSubject === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    className={`relative pb-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                        : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                    }`}
                  >
                    {sub}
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
            <button
              type="button"
              onClick={() => navigate({ view: 'practice', examId: exam.id })}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
            >
              <span>Open Practice Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chaptersBySubject.map((item) => (
              <button
                key={`${item.subject}-${item.chapter}`}
                type="button"
                onClick={() => navigate({ view: 'practice', examId: exam.id })}
                className="fluent-card-interactive text-left p-4 cursor-pointer"
              >
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  {item.subject} ·{' '}
                  <span className="font-mono tabular-nums">{item.count} questions</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[#242424] dark:text-white">
                  {item.chapter}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                  <span>Start Chapter Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <EnrollModal series={enrollingSeries} onClose={() => setEnrollingSeries(null)} />
    </div>
  );
}
