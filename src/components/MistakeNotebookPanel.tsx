import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
  Play,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionsForTest,
  isAnswerCorrect,
  isQuestionAnswered,
  parseMultiSelection,
} from '../data/seedCatalog';
import { MathText } from './MathText';
import { QuestionMedia } from './QuestionMedia';
import { findChapterNoteForQuestion } from '../utils/noteQuestionMatcher';
import type { CustomQuiz, ExamTest, Question, TestAttempt } from '../types/exam';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export type MistakeStatus = 'wrong' | 'skipped';

export interface MistakeEntry {
  question: Question;
  status: MistakeStatus;
  userAnswerLabel: string;
  sourceKind: 'attempt' | 'quiz';
  latestAttemptId: string;
  latestTestId: string;
  latestTestTitle: string;
  latestExamId: string;
  latestDate: unknown;
  timeSpentSeconds: number;
  wrongCount: number;
  skippedCount: number;
  totalOccurrences: number;
}

function getAttemptTimestamp(att: TestAttempt): number {
  const raw = att.updatedAt ?? att.createdAt;
  if (!raw) return 0;
  if (typeof raw === 'object' && raw !== null && 'seconds' in raw) {
    return (raw as { seconds: number }).seconds * 1000;
  }
  const parsed = new Date(String(raw)).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatAttemptDate(val: unknown): string {
  if (!val) return 'Recent';
  if (typeof val === 'object' && val !== null && 'seconds' in val) {
    return new Date((val as { seconds: number }).seconds * 1000).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  const d = new Date(String(val));
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatUserAnswer(q: Question, chosen: number | string | undefined): string {
  if (!isQuestionAnswered(chosen)) return 'Skipped';
  if (q.questionType === 'numerical') {
    return String(chosen).trim();
  }
  if (q.questionType === 'multi_mcq') {
    const picks = parseMultiSelection(chosen);
    if (picks.length === 0) return 'Skipped';
    return `Option${picks.length > 1 ? 's' : ''} ${picks
      .map((idx) => OPTION_LETTERS[idx])
      .filter(Boolean)
      .join(', ')}`;
  }
  if (typeof chosen === 'number' && OPTION_LETTERS[chosen]) {
    return `Option ${OPTION_LETTERS[chosen]}`;
  }
  return String(chosen);
}

export function extractStudentMistakes(
  completedAttempts: TestAttempt[],
  tests: ExamTest[],
  questions: Question[],
  completedQuizzes: CustomQuiz[] = []
): MistakeEntry[] {
  if (completedAttempts.length === 0 && completedQuizzes.length === 0) return [];

  const testById = new Map(tests.map((t) => [t.id, t]));
  const questionById = new Map(questions.map((q) => [q.id, q]));

  type UnifiedSource =
    | { kind: 'attempt'; ts: number; data: TestAttempt }
    | { kind: 'quiz'; ts: number; data: CustomQuiz };

  const sources: UnifiedSource[] = [
    ...completedAttempts.map((data) => ({
      kind: 'attempt' as const,
      ts: getAttemptTimestamp(data),
      data,
    })),
    ...completedQuizzes.map((data) => {
      const raw = data.updatedAt ?? data.createdAt;
      let ts = 0;
      if (raw && typeof raw === 'object' && 'seconds' in raw) {
        ts = (raw as { seconds: number }).seconds * 1000;
      } else if (raw) {
        const parsed = new Date(String(raw)).getTime();
        ts = Number.isNaN(parsed) ? 0 : parsed;
      }
      return { kind: 'quiz' as const, ts, data };
    }),
  ].sort((a, b) => b.ts - a.ts);

  const byQuestionId = new Map<string, MistakeEntry>();

  for (const src of sources) {
    let qList: Question[] = [];
    let answers: Record<string, number | string> = {};
    let qTimes: Record<string, number> = {};
    let refId = '';
    let testId = '';
    let title = '';
    let examId = '';
    let rawDate: unknown = null;

    if (src.kind === 'attempt') {
      const testObj = testById.get(src.data.testId);
      if (!testObj) continue;
      qList = getQuestionsForTest(testObj, questions);
      answers = src.data.answers || {};
      qTimes = src.data.questionTimes || {};
      refId = src.data.id;
      testId = src.data.testId;
      title = src.data.testTitle;
      examId = src.data.examId;
      rawDate = src.data.updatedAt ?? src.data.createdAt;
    } else {
      qList = src.data.questionIds
        .map((qid) => questionById.get(qid))
        .filter((q): q is Question => Boolean(q));
      answers = src.data.answers || {};
      qTimes = src.data.questionTimes || {};
      refId = src.data.id;
      testId = src.data.id;
      title = src.data.title;
      examId = src.data.examId;
      rawDate = src.data.updatedAt ?? src.data.createdAt;
    }

    for (const q of qList) {
      if (q.isDropped) continue;
      const chosen = answers[q.id];
      const answered = isQuestionAnswered(chosen);
      if (answered && isAnswerCorrect(q, chosen)) continue;

      const status: MistakeStatus = answered ? 'wrong' : 'skipped';
      const existing = byQuestionId.get(q.id);

      if (!existing) {
        byQuestionId.set(q.id, {
          question: q,
          status,
          userAnswerLabel: formatUserAnswer(q, chosen),
          sourceKind: src.kind,
          latestAttemptId: refId,
          latestTestId: testId,
          latestTestTitle: title,
          latestExamId: examId,
          latestDate: rawDate,
          timeSpentSeconds: qTimes[q.id] ?? 0,
          wrongCount: status === 'wrong' ? 1 : 0,
          skippedCount: status === 'skipped' ? 1 : 0,
          totalOccurrences: 1,
        });
      } else {
        existing.wrongCount += status === 'wrong' ? 1 : 0;
        existing.skippedCount += status === 'skipped' ? 1 : 0;
        existing.totalOccurrences += 1;
      }
    }
  }

  return Array.from(byQuestionId.values());
}

interface MistakeNotebookPanelProps {
  mistakes: MistakeEntry[];
  completedTestCount: number;
  targetExamId: string;
}

export function MistakeNotebookPanel({
  mistakes,
  completedTestCount,
  targetExamId,
}: MistakeNotebookPanelProps) {
  const { hasQuestionAccess, getSeriesForExam, openPackageModal, navigate } = useApp();

  const [statusFilter, setStatusFilter] = useState<'all' | MistakeStatus>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSolutionIds, setExpandedSolutionIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState<number>(15);

  const summary = useMemo(() => {
    let wrong = 0;
    let skipped = 0;
    const chapters = new Set<string>();
    for (const m of mistakes) {
      if (m.status === 'wrong') wrong += 1;
      else skipped += 1;
      chapters.add(`${m.question.subject}::${m.question.chapter}`);
    }
    return {
      total: mistakes.length,
      wrong,
      skipped,
      chaptersCount: chapters.size,
    };
  }, [mistakes]);

  const subjectOptions = useMemo(() => {
    const subs = Array.from(new Set(mistakes.map((m) => m.question.subject))).sort();
    return ['All', ...subs];
  }, [mistakes]);

  const filteredMistakes = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return mistakes.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (subjectFilter !== 'All' && m.question.subject !== subjectFilter) return false;
      if (qLower) {
        const hay = `${m.question.prompt} ${m.question.chapter} ${m.question.subject} ${m.latestTestTitle}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [mistakes, searchQuery, statusFilter, subjectFilter]);

  const visibleMistakes = useMemo(
    () => filteredMistakes.slice(0, visibleLimit),
    [filteredMistakes, visibleLimit]
  );

  const toggleSolution = (qId: string) => {
    setExpandedSolutionIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  if (completedTestCount === 0) {
    return (
      <div className="fluent-card p-10 sm:p-12 text-center space-y-3">
        <BookOpen className="w-8 h-8 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
        <h2 className="text-base font-semibold text-[#242424] dark:text-white">
          Your Mistake Notebook builds automatically after your first test
        </h2>
        <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] max-w-lg mx-auto">
          Every wrong or skipped question from your JEE Main &amp; Advanced mocks and PYQs is collected here with your answer vs official key, step-by-step solutions, and direct links to matching chapter notes.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ view: 'test-runner', testId: 'jee-main-full-mock-1' })}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Attempt Free Full Mock</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'notes' })}
            className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
            <span>Open JEE Study Notes</span>
          </button>
        </div>
      </div>
    );
  }

  if (mistakes.length === 0) {
    return (
      <div className="fluent-card p-10 sm:p-12 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-[#107C10] dark:text-[#54B054] mx-auto" />
        <h2 className="text-base font-semibold text-[#242424] dark:text-white">
          No wrong or skipped questions logged yet
        </h2>
        <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] max-w-md mx-auto">
          Great accuracy across your completed papers. Keep practicing full-syllabus mocks and chapter PYQs to stress-test your speed.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ view: 'pyqs' })}
            className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Solve 2026 PYQ Papers
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'practice', examId: targetExamId })}
            className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Question Bank
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* 4-Column Summary Strip */}
      <section className="fluent-card grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Questions to Review
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {summary.total}
          </p>
          <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
            Across {completedTestCount} completed test{completedTestCount === 1 ? '' : 's'}
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Wrong Answers
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#C50F1F] dark:text-[#F1707B]">
            {summary.wrong}
          </p>
          <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            Cost negative marks
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Skipped Questions
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#BC4B09] dark:text-[#F4A261]">
            {summary.skipped}
          </p>
          <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            Unattempted opportunities
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Chapters Needing Revision
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {summary.chaptersCount}
          </p>
          <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            Linked to JEE Study Notes
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="fluent-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All', count: summary.total },
              { id: 'wrong', label: 'Wrong Only', count: summary.wrong },
              { id: 'skipped', label: 'Skipped Only', count: summary.skipped },
            ] as const
          ).map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setStatusFilter(item.id);
                  setVisibleLimit(15);
                }}
                className={`h-8 px-3 rounded text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                  active
                    ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#90C5F8] font-semibold'
                    : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#424242] dark:text-[#D6D6D6] hover:border-[#0F6CBD]'
                }`}
              >
                <span>{item.label}</span>
                <span className="ml-1.5 font-mono tabular-nums text-[11px] opacity-80">
                  ({item.count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(15);
              }}
              placeholder="Search chapter, question, or test..."
              aria-label="Search mistake notebook"
              className="fluent-input h-8 pl-8 pr-3 text-xs w-56 sm:w-64"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setVisibleLimit(15);
            }}
            aria-label="Filter mistakes by subject"
            className="fluent-input h-8 px-2.5 text-xs cursor-pointer"
          >
            {subjectOptions.map((sub) => (
              <option key={sub} value={sub}>
                {sub === 'All' ? 'All Subjects' : sub}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Filtered List */}
      {filteredMistakes.length === 0 ? (
        <div className="fluent-card py-12 px-6 text-center space-y-3">
          <p className="text-sm text-[#616161] dark:text-[#ADADAD]">
            No logged questions match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setSubjectFilter('All');
              setSearchQuery('');
            }}
            className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleMistakes.map((entry, idx) => {
            const q = entry.question;
            const canViewSolution = hasQuestionAccess(q);
            const isExpanded = Boolean(expandedSolutionIds[q.id]);
            const matchedNote = findChapterNoteForQuestion(q);

            return (
              <article key={q.id} className="fluent-card p-5 space-y-3.5">
                {/* Metadata Header Row (Flat inline typography, zero pills) */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#616161] dark:text-[#ADADAD]">
                    <span className="font-mono font-semibold text-[#242424] dark:text-white tabular-nums">
                      #{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        entry.status === 'wrong'
                          ? 'text-[#C50F1F] dark:text-[#F1707B]'
                          : 'text-[#BC4B09] dark:text-[#F4A261]'
                      }`}
                    >
                      {entry.status === 'wrong' ? 'Wrong Answer' : 'Skipped'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#242424] dark:text-white">{q.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.chapter}</span>
                    {entry.totalOccurrences > 1 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-[#C50F1F] dark:text-[#F1707B]">
                          Missed {entry.totalOccurrences}×
                        </span>
                      </>
                    )}
                  </div>

                  <div className="text-[11px] text-[#616161] dark:text-[#ADADAD] flex flex-wrap items-center gap-x-2">
                    <span>{entry.latestTestTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatAttemptDate(entry.latestDate)}</span>
                  </div>
                </div>

                {/* Question Prompt & Media */}
                <div className="text-sm text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                {/* Side-by-Side Answer Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-3.5 py-2.5">
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Your Recorded Answer
                    </p>
                    <p
                      className={`mt-0.5 text-xs sm:text-sm font-semibold font-mono tabular-nums ${
                        entry.status === 'wrong'
                          ? 'text-[#C50F1F] dark:text-[#F1707B]'
                          : 'text-[#BC4B09] dark:text-[#F4A261]'
                      }`}
                    >
                      {entry.userAnswerLabel}
                    </p>
                  </div>

                  <div className="rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-3.5 py-2.5">
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Official Answer Key
                    </p>
                    {canViewSolution ? (
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold font-mono tabular-nums text-[#107C10] dark:text-[#54B054]">
                        {formatOfficialAnswerKey(q)}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs font-medium text-[#0F6CBD] dark:text-[#479EF5]">
                        Series unlock required to view key
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {canViewSolution ? (
                      <button
                        type="button"
                        onClick={() => toggleSolution(q.id)}
                        className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>{isExpanded ? 'Hide Solution' : 'Show Solution'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openPackageModal({ series: getSeriesForExam(q.examId) })}
                        className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                        <span>Unlock Solution</span>
                      </button>
                    )}

                    {matchedNote && (
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            view: 'notes',
                            subject: matchedNote.subject,
                            slug: matchedNote.slug,
                          })
                        }
                        className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Review Chapter Notes</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          view: 'practice',
                          examId: 'all',
                          subject: q.subject,
                          chapter: q.chapter,
                        })
                      }
                      className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Practice Chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      entry.sourceKind === 'quiz'
                        ? navigate({ view: 'custom-quiz', quizId: entry.latestAttemptId })
                        : navigate({ view: 'results', attemptId: entry.latestAttemptId })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{entry.sourceKind === 'quiz' ? 'Open Quiz Review' : 'Open Scorecard'}</span>
                  </button>
                </div>

                {/* Expandable Solution */}
                {isExpanded && canViewSolution && (
                  <div className="p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                    <p className="text-xs font-semibold text-[#242424] dark:text-white">
                      Step-by-Step Solution
                    </p>
                    <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                      <MathText text={q.explanation} />
                    </div>
                    {q.explanationImageUrl && (
                      <div className="mt-2.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-white p-2 flex justify-center overflow-x-auto">
                        <img
                          src={q.explanationImageUrl}
                          alt={`Solution diagram for ${q.chapter}`}
                          loading="lazy"
                          className="max-h-[240px] w-auto max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {filteredMistakes.length > visibleMistakes.length && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 15)}
                className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                Load More Mistakes ({filteredMistakes.length - visibleMistakes.length} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
