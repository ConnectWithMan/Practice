import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getQuestionsForTest } from '../data/seedCatalog';
import { TestMetadataStrip } from '../components/MetadataBar';
import { resolveTestMetadata } from '../utils/examMetadata';
import type { ExamTest, TestAttempt } from '../types/exam';

interface MockTestsPageProps {
  initialExamId?: string;
}

type StatusTab = 'all' | 'not_attempted' | 'in_progress' | 'completed' | 'saved';
type FormatFilter = 'all' | 'mock_full' | 'mock_subject';

function formatElapsed(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins <= 0) return `${secs}s`;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
}

export function MockTestsPage({ initialExamId }: MockTestsPageProps) {
  const {
    exams,
    tests,
    questions,
    attempts,
    navigate,
    isTestSaved,
    toggleSaveTest,
    hasTestAccess,
    openPackageModal,
  } = useApp();

  const [examFilter, setExamFilter] = useState<string>(initialExamId || 'all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [statusTab, setStatusTab] = useState<StatusTab>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (initialExamId) {
      setExamFilter(initialExamId);
    }
  }, [initialExamId]);

  const attemptsByTestId = useMemo(() => {
    const map = new Map<
      string,
      {
        inProgress: TestAttempt | null;
        completed: TestAttempt[];
        bestAttempt: TestAttempt | null;
      }
    >();

    for (const attempt of attempts) {
      const existing = map.get(attempt.testId) || {
        inProgress: null,
        completed: [],
        bestAttempt: null,
      };
      if (attempt.status === 'in_progress') {
        if (!existing.inProgress) {
          existing.inProgress = attempt;
        }
      } else if (attempt.status === 'completed') {
        existing.completed.push(attempt);
        if (!existing.bestAttempt || attempt.score > existing.bestAttempt.score) {
          existing.bestAttempt = attempt;
        }
      }
      map.set(attempt.testId, existing);
    }

    return map;
  }, [attempts]);

  const allMocks = useMemo(() => {
    return tests
      .filter((t) => t.type !== 'pyq')
      .sort((a, b) => {
        // Order JEE Main first, then JEE Advanced, then BITSAT, then others
        const examRank = (examId: string) =>
          examId === 'jee-main'
            ? 0
            : examId === 'jee-advanced'
            ? 1
            : examId === 'bitsat'
            ? 2
            : 3;
        const rankDiff = examRank(a.examId) - examRank(b.examId);
        if (rankDiff !== 0) return rankDiff;

        // Full syllabus mocks before subject drills
        const typeRank = (type: ExamTest['type']) => (type === 'mock_full' ? 0 : 1);
        const typeDiff = typeRank(a.type) - typeRank(b.type);
        if (typeDiff !== 0) return typeDiff;

        // Group subject drills cleanly by Physics -> Chemistry -> English -> LR -> Mathematics
        if (a.type === 'mock_subject' && b.type === 'mock_subject') {
          const subRank = (sub?: string) =>
            sub === 'Physics'
              ? 0
              : sub === 'Chemistry'
              ? 1
              : sub === 'Mathematics'
              ? 2
              : sub === 'English Proficiency'
              ? 3
              : sub === 'Logical Reasoning'
              ? 4
              : 5;
          const subDiff = subRank(a.subject) - subRank(b.subject);
          if (subDiff !== 0) return subDiff;
        }

        // Numbered mocks in order 1..N
        if (a.mockPaperNumber && b.mockPaperNumber) {
          return a.mockPaperNumber - b.mockPaperNumber;
        }
        return a.title.localeCompare(b.title);
      })
      .map((mock) => {
        const mockQuestions = getQuestionsForTest(mock, questions);
        const meta = resolveTestMetadata(mock, exams, mockQuestions);
        const attemptSummary = attemptsByTestId.get(mock.id) || {
          inProgress: null,
          completed: [],
          bestAttempt: null,
        };
        return { mock, mockQuestions, meta, attemptSummary };
      });
  }, [tests, questions, exams, attemptsByTestId]);

  // Base filters (exam, format, search) applied before status tabs so tab counts stay accurate
  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMocks.filter(({ mock, meta }) => {
      if (examFilter !== 'all' && mock.examId !== examFilter) return false;
      if (formatFilter !== 'all' && mock.type !== formatFilter) return false;
      if (q) {
        const haystack = [
          mock.title,
          meta.examName,
          meta.subjectSummary,
          meta.chapterSummary,
          mock.sections.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allMocks, examFilter, formatFilter, searchQuery]);

  const tabCounts = useMemo(() => {
    let notAttempted = 0;
    let inProgress = 0;
    let completed = 0;
    let saved = 0;

    for (const item of baseFiltered) {
      if (item.attemptSummary.inProgress) inProgress += 1;
      if (item.attemptSummary.completed.length > 0) completed += 1;
      if (!item.attemptSummary.inProgress && item.attemptSummary.completed.length === 0) {
        notAttempted += 1;
      }
      if (isTestSaved(item.mock.id)) saved += 1;
    }

    return {
      all: baseFiltered.length,
      not_attempted: notAttempted,
      in_progress: inProgress,
      completed,
      saved,
    };
  }, [baseFiltered, isTestSaved]);

  const visibleMocks = useMemo(() => {
    return baseFiltered.filter(({ mock, attemptSummary }) => {
      switch (statusTab) {
        case 'not_attempted':
          return !attemptSummary.inProgress && attemptSummary.completed.length === 0;
        case 'in_progress':
          return Boolean(attemptSummary.inProgress);
        case 'completed':
          return attemptSummary.completed.length > 0;
        case 'saved':
          return isTestSaved(mock.id);
        default:
          return true;
      }
    });
  }, [baseFiltered, statusTab, isTestSaved]);

  // Readiness KPIs strictly scoped to mock tests
  const mockKpis = useMemo(() => {
    const mockIds = new Set(allMocks.map((m) => m.mock.id));
    const completedMockAttempts = attempts.filter(
      (a) => a.status === 'completed' && mockIds.has(a.testId)
    );
    const activeMockAttempt = attempts.find(
      (a) => a.status === 'in_progress' && mockIds.has(a.testId)
    );
    const uniqueCompletedCount = new Set(completedMockAttempts.map((a) => a.testId)).size;

    let bestAttempt: TestAttempt | null = null;
    for (const a of completedMockAttempts) {
      if (
        !bestAttempt ||
        a.score / Math.max(1, a.maxScore) > bestAttempt.score / Math.max(1, bestAttempt.maxScore)
      ) {
        bestAttempt = a;
      }
    }

    const avgAccuracy =
      completedMockAttempts.length > 0
        ? Number(
            (
              completedMockAttempts.reduce((acc, a) => acc + a.accuracy, 0) /
              completedMockAttempts.length
            ).toFixed(1)
          )
        : null;

    return {
      totalMocks: allMocks.length,
      fullSyllabusCount: allMocks.filter((m) => m.mock.type === 'mock_full').length,
      uniqueCompletedCount,
      completedAttemptsCount: completedMockAttempts.length,
      bestAttempt,
      avgAccuracy,
      activeMockAttempt,
    };
  }, [allMocks, attempts]);

  const resetFilters = () => {
    setExamFilter('all');
    setFormatFilter('all');
    setStatusTab('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            JEE &amp; BITSAT 2027 Mock Tests
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Attempt full-length and subject-wise mock tests for JEE Main, JEE Advanced, and BITSAT under timed CBT conditions with official marking rules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mock tests..."
              aria-label="Search mock tests"
              className="fluent-input h-9 pl-8 pr-3 w-48 sm:w-56 text-xs"
            />
          </div>

          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            aria-label="Filter mock tests by exam"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Exams</option>
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.shortName}
              </option>
            ))}
          </select>

          <select
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value as FormatFilter)}
            aria-label="Filter mock tests by format"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Formats</option>
            <option value="mock_full">Full Syllabus</option>
            <option value="mock_subject">Subject Drills</option>
          </select>
        </div>
      </div>

      {/* 4-Column Readiness Overview Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Available Mocks</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {mockKpis.totalMocks}
          </p>
          <p className="mt-0.5 text-xs text-[#616161] dark:text-[#9E9E9E] tabular-nums">
            {mockKpis.fullSyllabusCount} full-syllabus papers
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Completed Mocks</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {mockKpis.uniqueCompletedCount}
            <span className="text-sm font-normal text-[#616161] dark:text-[#9E9E9E]">
              /{mockKpis.totalMocks}
            </span>
          </p>
          <p className="mt-0.5 text-xs text-[#616161] dark:text-[#9E9E9E] tabular-nums">
            {mockKpis.completedAttemptsCount}{' '}
            {mockKpis.completedAttemptsCount === 1 ? 'submission' : 'submissions'} total
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Best Mock Score</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {mockKpis.bestAttempt
              ? `${mockKpis.bestAttempt.score}/${mockKpis.bestAttempt.maxScore}`
              : '—'}
          </p>
          <p className="mt-0.5 text-xs text-[#616161] dark:text-[#9E9E9E] truncate">
            {mockKpis.bestAttempt
              ? mockKpis.bestAttempt.testTitle
              : 'Complete a mock to record score'}
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Average Accuracy</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {mockKpis.avgAccuracy !== null ? `${mockKpis.avgAccuracy}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-[#616161] dark:text-[#9E9E9E]">
            Across submitted mock tests
          </p>
        </div>
      </section>

      {/* Active In-Progress Mock Resume Bar */}
      {mockKpis.activeMockAttempt && (() => {
        const activeMockObj = tests.find((t) => t.id === mockKpis.activeMockAttempt!.testId);
        const canResume = activeMockObj ? hasTestAccess(activeMockObj) : false;
        return (
          <section className="fluent-card p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F5F9FE] dark:bg-[#162536] border-[#B4D6FA] dark:border-[#244A73]">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                In-Progress Attempt Saved
              </p>
              <h2 className="mt-0.5 text-sm sm:text-base font-semibold text-[#242424] dark:text-white truncate">
                {mockKpis.activeMockAttempt.testTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {Object.keys(mockKpis.activeMockAttempt.answers || {}).length} answered · Elapsed{' '}
                {formatElapsed(mockKpis.activeMockAttempt.elapsedSeconds || 0)}
              </p>
            </div>
            {canResume ? (
              <button
                type="button"
                onClick={() =>
                  navigate({
                    view: 'test-runner',
                    testId: mockKpis.activeMockAttempt!.testId,
                    resumeAttemptId: mockKpis.activeMockAttempt!.id,
                  })
                }
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Resume CBT</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPackageModal({ test: activeMockObj })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock</span>
              </button>
            )}
          </section>
        );
      })()}

      {/* Fluent 2 Status Pivot Bar */}
      <div
        role="tablist"
        aria-label="Filter mock tests by attempt status"
        className="flex items-center gap-6 border-b border-[#E0E0E0] dark:border-[#383838] overflow-x-auto"
      >
        {(
          [
            { id: 'all', label: `All Mocks (${tabCounts.all})` },
            { id: 'not_attempted', label: `Not Attempted (${tabCounts.not_attempted})` },
            { id: 'in_progress', label: `In Progress (${tabCounts.in_progress})` },
            { id: 'completed', label: `Completed (${tabCounts.completed})` },
            { id: 'saved', label: `Saved (${tabCounts.saved})` },
          ] as const
        ).map((tab) => {
          const active = statusTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusTab(tab.id)}
              className={`relative pb-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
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

      {/* Mock Test Cards */}
      {visibleMocks.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No mock tests match your current filters
          </p>
          <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
            Try switching tabs or clearing your exam and format filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Show All Mock Tests
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMocks.map(({ mock, meta, attemptSummary }) => {
            const saved = isTestSaved(mock.id);
            const canAttempt = hasTestAccess(mock);
            const hasQuestionPaper = Boolean(mock.questionIds && mock.questionIds.length > 0);
            const activeAttempt = attemptSummary.inProgress;
            const latestCompleted = attemptSummary.completed[0] || null;
            const bestCompleted = attemptSummary.bestAttempt;

            return (
              <article key={mock.id} className="fluent-card p-5 space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    {/* Unboxed inline metadata kicker */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                      <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                        {meta.examName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.testTypeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          mock.isFree
                            ? 'font-semibold text-[#107C10] dark:text-[#54B054]'
                            : ''
                        }
                      >
                        {mock.isFree
                          ? 'Free Sample'
                          : canAttempt
                          ? 'Unlocked · Series'
                          : 'Series Required'}
                      </span>
                      {activeAttempt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#BC4B09] dark:text-[#F4A261]">
                            <Clock className="w-3 h-3" />
                            <span>
                              In Progress ({Object.keys(activeAttempt.answers || {}).length} answered)
                            </span>
                          </span>
                        </>
                      )}
                      {!activeAttempt && bestCompleted && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#107C10] dark:text-[#54B054] font-mono tabular-nums">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>
                              Best: {bestCompleted.score}/{bestCompleted.maxScore} (
                              {bestCompleted.accuracy}%)
                            </span>
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-base font-semibold text-[#242424] dark:text-white">
                      {mock.title}
                    </h2>

                    <p className="text-xs text-[#616161] dark:text-[#ADADAD] tabular-nums">
                      {meta.questionCount} questions · {mock.durationMinutes} min · {mock.totalMarks}{' '}
                      marks · {meta.markingRuleDetailed}
                    </p>
                  </div>

                  {/* Single-line Action Controls */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void toggleSaveTest(mock)}
                      aria-label={saved ? 'Remove saved mock test' : 'Save mock test'}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded border transition-colors cursor-pointer ${
                        saved
                          ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                          : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>

                    {hasQuestionPaper && (
                      <button
                        type="button"
                        onClick={() =>
                          canAttempt
                            ? navigate({ view: 'mock-paper', testId: mock.id })
                            : openPackageModal({ test: mock })
                        }
                        className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {canAttempt ? (
                          <FileText className="w-3.5 h-3.5" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )}
                        <span>Question Paper</span>
                      </button>
                    )}

                    {latestCompleted && (
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'results', attemptId: latestCompleted.id })}
                        className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>View Result</span>
                      </button>
                    )}

                    {!canAttempt ? (
                      <button
                        type="button"
                        onClick={() => openPackageModal({ test: mock })}
                        className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Lock className="w-3 h-3" />
                        <span>Unlock</span>
                      </button>
                    ) : activeAttempt ? (
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            view: 'test-runner',
                            testId: mock.id,
                            resumeAttemptId: activeAttempt.id,
                          })
                        }
                        className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Resume CBT</span>
                      </button>
                    ) : latestCompleted ? (
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'test-runner', testId: mock.id })}
                        className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reattempt</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'test-runner', testId: mock.id })}
                        className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{mock.isFree ? 'Start Free Mock' : 'Start CBT'}</span>
                      </button>
                    )}
                  </div>
                </div>

                <TestMetadataStrip meta={meta} durationMinutes={mock.durationMinutes} />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
