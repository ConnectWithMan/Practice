import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  FileText,
  Lock,
  Play,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TestMetadataStrip } from '../components/MetadataBar';
import { EnrollModal } from '../components/EnrollModal';
import { getQuestionsForTest } from '../data/seedCatalog';
import { resolveSyllabusMapping } from '../data/jeeSyllabus';
import { resolveTestMetadata } from '../utils/examMetadata';
import type { ExamTest, TestSeries } from '../types/exam';

interface ExamDetailPageProps {
  examId: string;
  initialTab?: 'mocks' | 'series' | 'pyqs' | 'practice';
}

const SUBJECT_RANK: Record<string, number> = {
  Physics: 0,
  Chemistry: 1,
  Mathematics: 2,
};

export function ExamDetailPage({ examId, initialTab = 'mocks' }: ExamDetailPageProps) {
  const {
    exams,
    tests,
    questions,
    navigate,
    isTestSaved,
    toggleSaveTest,
    hasTestAccess,
    getSeriesForTest,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'mocks' | 'series' | 'pyqs' | 'practice'>(
    initialTab
  );
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [subjectMockFilter, setSubjectMockFilter] = useState<string>('All');
  const [enrollingSeries, setEnrollingSeries] = useState<TestSeries | null>(null);

  const exam = exams.find((e) => e.id === examId) || exams[0];

  const examFullMocks = useMemo(
    () =>
      tests
        .filter((t) => t.examId === exam?.id && t.type !== 'pyq' && t.type !== 'mock_subject')
        .sort((a, b) => (a.mockPaperNumber ?? 999) - (b.mockPaperNumber ?? 999)),
    [tests, exam?.id]
  );
  const examSubjectMocks = useMemo(
    () =>
      tests
        .filter((t) => t.examId === exam?.id && t.type === 'mock_subject')
        .sort((a, b) => {
          const rankA = SUBJECT_RANK[a.subject || ''] ?? 99;
          const rankB = SUBJECT_RANK[b.subject || ''] ?? 99;
          if (rankA !== rankB) return rankA - rankB;
          return (a.mockPaperNumber ?? 999) - (b.mockPaperNumber ?? 999);
        }),
    [tests, exam?.id]
  );
  const filteredSubjectMocks = useMemo(
    () =>
      subjectMockFilter === 'All'
        ? examSubjectMocks
        : examSubjectMocks.filter((t) => t.subject === subjectMockFilter),
    [examSubjectMocks, subjectMockFilter]
  );
  const examPyqs = useMemo(
    () =>
      tests
        .filter((t) => t.examId === exam?.id && t.type === 'pyq')
        .sort((a, b) => (b.year || 0) - (a.year || 0)),
    [tests, exam?.id]
  );
  const examQuestions = useMemo(
    () => questions.filter((q) => q.examId === exam?.id),
    [questions, exam?.id]
  );

  const chaptersBySubject = useMemo(() => {
    const map = new Map<
      string,
      {
        subject: string;
        chapter: string;
        count: number;
        topics: Set<string>;
        syllabusUnit: string;
        syllabusTrack: string;
        classLevel: string;
      }
    >();
    for (const q of examQuestions) {
      if (selectedSubject !== 'All' && q.subject !== selectedSubject) continue;
      const key = `${q.subject}::${q.chapter}`;
      const prev = map.get(key);
      if (prev) {
        prev.count += 1;
        if (q.topic) prev.topics.add(q.topic);
      } else {
        const syl = resolveSyllabusMapping({
          subject: q.subject,
          chapter: q.chapter,
          topic: q.topic,
          examId: q.examId,
        });
        const topics = new Set<string>();
        if (q.topic) topics.add(q.topic);
        map.set(key, {
          subject: q.subject,
          chapter: q.chapter,
          count: 1,
          topics,
          syllabusUnit: `${syl.unitCode}: ${syl.unitName}`,
          syllabusTrack: syl.track,
          classLevel: syl.classLevel,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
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

  const starterMock = examFullMocks[0] || examSubjectMocks[0];

  const renderMockRow = (test: ExamTest) => {
    const saved = isTestSaved(test.id);
    const canAttempt = hasTestAccess(test);
    const requiredSeries = getSeriesForTest(test);
    const tQs = getQuestionsForTest(test, questions);
    const meta = resolveTestMetadata(test, exams, tQs);
    return (
      <div
        key={test.id}
        className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/50 transition-colors"
      >
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
            <span>{meta.testTypeLabel}</span>
            <span>·</span>
            <span>
              {canAttempt
                ? 'Unlocked · Series'
                : `Series Required (₹${(requiredSeries?.price ?? 299).toLocaleString()})`}
            </span>
            <span>·</span>
            <span className="font-mono tabular-nums">{meta.questionCount} questions</span>
          </div>
          <h2 className="text-sm sm:text-base font-semibold text-[#242424] dark:text-white">
            {test.title}
          </h2>
          <TestMetadataStrip meta={meta} durationMinutes={test.durationMinutes} compact />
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
          {test.questionIds && test.questionIds.length > 0 && (
            <button
              type="button"
              onClick={() => navigate({ view: 'mock-paper', testId: test.id })}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Question Paper</span>
            </button>
          )}
          {canAttempt ? (
            <button
              type="button"
              onClick={() => navigate({ view: 'test-runner', testId: test.id })}
              className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Attempt Mock
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                requiredSeries
                  ? setEnrollingSeries(requiredSeries)
                  : navigate({ view: 'test-series' })
              }
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Unlock · ₹{(requiredSeries?.price ?? 299).toLocaleString()}</span>
            </button>
          )}
        </div>
      </div>
    );
  };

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
            {starterMock &&
              (hasTestAccess(starterMock) ? (
                <button
                  type="button"
                  onClick={() => navigate({ view: 'test-runner', testId: starterMock.id })}
                  className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Mock Test</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const req = getSeriesForTest(starterMock);
                    if (req) setEnrollingSeries(req);
                    else navigate({ view: 'test-series' });
                  }}
                  className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    Unlock Series · ₹
                    {(getSeriesForTest(starterMock)?.price ?? 299).toLocaleString()}
                  </span>
                </button>
              ))}
            <button
              type="button"
              onClick={() => navigate({ view: 'practice', examId: exam.id })}
              className="fluent-btn-secondary px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Question Bank
            </button>
          </div>
        </div>

        {/* Fluent 2 Pivot Tabs */}
        <div className="flex items-center gap-6 border-t border-[#E0E0E0] dark:border-[#383838] overflow-x-auto">
          {(
            [
              { id: 'mocks', label: `Full Mock Tests (${examFullMocks.length})` },
              { id: 'series', label: `Subject Mock Tests (${examSubjectMocks.length})` },
              { id: 'pyqs', label: `PYQ Papers (${examPyqs.length})` },
              { id: 'practice', label: `Question Bank (${examQuestions.length})` },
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
          {examFullMocks.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
              No full mock tests published for {exam.shortName} yet.
            </div>
          ) : (
            <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
              {examFullMocks.map((test) => renderMockRow(test))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'series' && (
        <div className="space-y-4">
          {examSubjectMocks.length > 0 && (
            <div className="flex items-center gap-5 border-b border-[#E0E0E0] dark:border-[#383838] overflow-x-auto">
              {['All', ...exam.subjects].map((sub) => {
                const active = subjectMockFilter === sub;
                const count =
                  sub === 'All'
                    ? examSubjectMocks.length
                    : examSubjectMocks.filter((t) => t.subject === sub).length;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubjectMockFilter(sub)}
                    className={`relative pb-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                        : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                    }`}
                  >
                    {sub} ({count})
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
          )}
          <div className="fluent-card overflow-hidden">
            {filteredSubjectMocks.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
                No subject mock tests published for {exam.shortName} yet.
              </div>
            ) : (
              <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {filteredSubjectMocks.map((test) => renderMockRow(test))}
              </div>
            )}
          </div>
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
              {examPyqs.map((paper) => {
                const pQs = getQuestionsForTest(paper, questions);
                const meta = resolveTestMetadata(paper, exams, pQs);
                const canAttempt = hasTestAccess(paper);
                const requiredSeries = getSeriesForTest(paper);
                return (
                  <div
                    key={paper.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/50"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <h2 className="text-sm sm:text-base font-semibold text-[#242424] dark:text-white">
                        {paper.title}
                      </h2>
                      <TestMetadataStrip meta={meta} durationMinutes={paper.durationMinutes} compact />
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
                      {canAttempt ? (
                        <button
                          type="button"
                          onClick={() => navigate({ view: 'test-runner', testId: paper.id })}
                          className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Solve Paper
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            requiredSeries
                              ? setEnrollingSeries(requiredSeries)
                              : navigate({ view: 'test-series' })
                          }
                          className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Unlock · ₹{(requiredSeries?.price ?? 299).toLocaleString()}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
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
              <span>Open Question Bank</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chaptersBySubject.map((item) => (
              <button
                key={`${item.subject}-${item.chapter}`}
                type="button"
                onClick={() =>
                  navigate({
                    view: 'practice',
                    examId: exam.id,
                    subject: item.subject,
                    chapter: item.chapter,
                  })
                }
                className="fluent-card-interactive text-left p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                    <span className="font-semibold text-[#242424] dark:text-[#E0E0E0]">
                      {item.subject}
                    </span>{' '}
                    · <span className="font-mono">{item.count} Qs</span> ·{' '}
                    <span className="font-mono">{item.topics.size} topics</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#242424] dark:text-white">
                    {item.chapter}
                  </p>
                  <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                    <span className="font-medium text-[#0F6CBD] dark:text-[#479EF5]">
                      {item.syllabusTrack}
                    </span>{' '}
                    · {item.syllabusUnit} ({item.classLevel})
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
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
