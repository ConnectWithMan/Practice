import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Moon,
  PauseCircle,
  Send,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  getQuestionsForTest,
  isAnswerCorrect,
  isQuestionAnswered,
} from '../data/seedCatalog';
import type { TestAttempt } from '../types/exam';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface TestRunnerPageProps {
  testId: string;
  resumeAttemptId?: string;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TestRunnerPage({ testId, resumeAttemptId }: TestRunnerPageProps) {
  const {
    tests,
    questions,
    attempts,
    user,
    theme,
    toggleTheme,
    navigate,
    saveOrUpdateAttempt,
    showToast,
  } = useApp();

  const test = tests.find((t) => t.id === testId);
  const testQuestions = useMemo(
    () => (test ? getQuestionsForTest(test, questions) : []),
    [test, questions]
  );

  const resumedAttempt = useMemo(
    () =>
      resumeAttemptId
        ? attempts.find((a) => a.id === resumeAttemptId && a.status === 'in_progress')
        : undefined,
    [attempts, resumeAttemptId]
  );

  const totalDurationSeconds = (test?.durationMinutes || 30) * 60;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>(
    () => resumedAttempt?.answers || {}
  );
  const [markedIds, setMarkedIds] = useState<string[]>(
    () => resumedAttempt?.markedIds || []
  );
  const [visitedIds, setVisitedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (testQuestions[0]) initial[testQuestions[0].id] = true;
    if (resumedAttempt) {
      Object.keys(resumedAttempt.answers || {}).forEach((id) => {
        initial[id] = true;
      });
    }
    return initial;
  });
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>(
    () => resumedAttempt?.questionTimes || {}
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    () => resumedAttempt?.elapsedSeconds || 0
  );
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const attemptIdRef = useRef<string>(resumedAttempt?.id || '');
  const isNewAttemptRef = useRef<boolean>(!resumedAttempt);
  const submittedRef = useRef<boolean>(false);

  const currentQuestion = testQuestions[currentIndex];
  const remainingSeconds = Math.max(0, totalDurationSeconds - elapsedSeconds);
  const isLowTime = remainingSeconds <= 300;

  useEffect(() => {
    if (currentQuestion) {
      setVisitedIds((prev) =>
        prev[currentQuestion.id] ? prev : { ...prev, [currentQuestion.id]: true }
      );
    }
  }, [currentQuestion]);

  const computeAttemptPayload = useCallback(
    (status: 'in_progress' | 'completed'): TestAttempt => {
      const pos = test?.positiveMarks ?? 4;
      const neg = test?.negativeMarks ?? 1;
      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;

      for (const q of testQuestions) {
        const chosen = answers[q.id];
        if (!isQuestionAnswered(chosen)) unansweredCount += 1;
        else if (isAnswerCorrect(q, chosen)) correctCount += 1;
        else incorrectCount += 1;
      }

      const rawScore = Number((correctCount * pos - incorrectCount * neg).toFixed(2));
      const maxScore = Math.max(1, testQuestions.length * pos);
      const attempted = correctCount + incorrectCount;
      const accuracy = attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(1)) : 0;

      const scoreRatio = Math.max(0, Math.min(1, rawScore / maxScore));
      const percentile = Number(
        Math.min(99.8, Math.max(12.5, 18 + scoreRatio * 81.2)).toFixed(1)
      );
      const cohortSize = 12400;
      const rank = Math.max(1, Math.round(cohortSize * (1 - percentile / 100)));

      return {
        id: attemptIdRef.current || `att_${Date.now()}`,
        userId: user?.uid || 'guest',
        testId: test?.id || testId,
        examId: test?.examId || 'general',
        testTitle: test?.title || 'Mock Test',
        testType: test?.type || 'mock_full',
        status,
        answers,
        markedIds,
        questionTimes,
        elapsedSeconds,
        score: rawScore,
        maxScore,
        correctCount,
        incorrectCount,
        unansweredCount,
        accuracy,
        percentile,
        rank,
      };
    },
    [test, testId, testQuestions, answers, markedIds, questionTimes, elapsedSeconds, user?.uid]
  );

  const handleSubmitTest = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSaving(true);
    try {
      const payload = computeAttemptPayload('completed');
      const saved = await saveOrUpdateAttempt(payload, isNewAttemptRef.current);
      attemptIdRef.current = saved.id;
      isNewAttemptRef.current = false;
      showToast('Test submitted. Generating performance report.', 'success');
      navigate({ view: 'results', attemptId: saved.id });
    } catch {
      submittedRef.current = false;
      showToast('Failed to submit test. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  }, [computeAttemptPayload, saveOrUpdateAttempt, navigate, showToast]);

  const handlePauseAndSave = useCallback(async () => {
    setIsSaving(true);
    try {
      const payload = computeAttemptPayload('in_progress');
      const saved = await saveOrUpdateAttempt(payload, isNewAttemptRef.current);
      attemptIdRef.current = saved.id;
      isNewAttemptRef.current = false;
      showToast('Progress saved. Resume anytime from your Dashboard.', 'info');
      navigate({ view: 'dashboard' });
    } catch {
      showToast('Could not save progress.', 'error');
    } finally {
      setIsSaving(false);
    }
  }, [computeAttemptPayload, saveOrUpdateAttempt, navigate, showToast]);

  useEffect(() => {
    if (!test || testQuestions.length === 0) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= totalDurationSeconds && !submittedRef.current) {
          void handleSubmitTest();
        }
        return next;
      });
      if (currentQuestion) {
        setQuestionTimes((prev) => ({
          ...prev,
          [currentQuestion.id]: (prev[currentQuestion.id] || 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [test, testQuestions.length, totalDurationSeconds, currentQuestion, handleSubmitTest]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitModalOpen || !currentQuestion) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (currentQuestion.questionType !== 'numerical' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
      } else if (e.key === 'ArrowRight' && currentIndex < testQuestions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitModalOpen, currentQuestion, currentIndex, testQuestions.length]);

  const sections = useMemo(() => {
    const list: string[] = [];
    for (const q of testQuestions) {
      if (!list.includes(q.section)) list.push(q.section);
    }
    return list;
  }, [testQuestions]);

  const paletteCounts = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let answeredMarked = 0;
    let notAnswered = 0;
    let notVisited = 0;

    for (const q of testQuestions) {
      const hasAnswer = isQuestionAnswered(answers[q.id]);
      const isMarked = markedIds.includes(q.id);
      const isVisited = Boolean(visitedIds[q.id]);

      if (hasAnswer && isMarked) answeredMarked += 1;
      else if (isMarked) marked += 1;
      else if (hasAnswer) answered += 1;
      else if (isVisited) notAnswered += 1;
      else notVisited += 1;
    }

    return { answered, marked, answeredMarked, notAnswered, notVisited };
  }, [testQuestions, answers, markedIds, visitedIds]);

  if (!test || testQuestions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] dark:bg-[#141414] p-6">
        <div className="fluent-card max-w-md w-full p-8 text-center">
          <h1 className="text-base font-bold text-[#242424] dark:text-white">
            Test paper unavailable
          </h1>
          <p className="mt-2 text-xs text-[#616161] dark:text-[#ADADAD]">
            This test does not have published questions yet.
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: 'exams' })}
            className="fluent-btn-primary mt-5 px-4 py-2 text-xs cursor-pointer"
          >
            Browse Exams
          </button>
        </div>
      </div>
    );
  }

  const isCurrentMarked = markedIds.includes(currentQuestion.id);
  const currentSelected = answers[currentQuestion.id];

  const toggleMarkForReview = () => {
    setMarkedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const handleMarkAndNext = () => {
    if (!markedIds.includes(currentQuestion.id)) {
      setMarkedIds((prev) => [...prev, currentQuestion.id]);
    }
    if (currentIndex < testQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSaveAndNext = () => {
    if (currentIndex < testQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setSubmitModalOpen(true);
    }
  };

  const handleClearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const jumpToSection = (sectionName: string) => {
    const idx = testQuestions.findIndex((q) => q.section === sectionName);
    if (idx !== -1) setCurrentIndex(idx);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] dark:bg-[#141414] text-[#242424] dark:text-white">
      {/* Fluent 2 Distraction-Free Exam Command Bar */}
      <header className="sticky top-0 z-30 h-14 bg-white dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#333333] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-6 h-6 rounded bg-[#0F6CBD] text-white font-display font-bold text-[10px] flex items-center justify-center shrink-0"
          >
            FP
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-[#242424] dark:text-white truncate">
              {test.title}
            </p>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums hidden sm:block">
              {testQuestions.length} Questions · +{test.positiveMarks} / -{test.negativeMarks}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`inline-flex items-center gap-2 h-9 px-3 rounded border font-mono tabular-nums text-xs sm:text-sm font-semibold ${
              isLowTime
                ? 'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#C50F1F] dark:text-[#F1707B]'
                : 'border-[#D1D1D1] dark:border-[#424242] bg-[#FAFAFA] dark:bg-[#292929] text-[#242424] dark:text-white'
            }`}
            aria-label="Time remaining"
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span>{formatTimer(remainingSeconds)}</span>
            {isLowTime && <span className="text-[11px] font-sans hidden sm:inline">Low Time</span>}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="fluent-btn-secondary inline-flex items-center justify-center w-9 h-9 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FAA06B]" />
            ) : (
              <Moon className="w-4 h-4 text-[#616161]" />
            )}
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handlePauseAndSave()}
            className="fluent-btn-secondary hidden sm:inline-flex items-center gap-1.5 h-9 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PauseCircle className="w-3.5 h-3.5" />
            <span>Pause & Save</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitModalOpen(true)}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Test</span>
          </button>
        </div>
      </header>

      {/* Fluent 2 Section Pivot Bar */}
      <div className="bg-white dark:bg-[#1B1B1B] border-b border-[#E0E0E0] dark:border-[#333333] px-4 sm:px-6">
        <div className="max-w-[1360px] mx-auto flex items-center gap-6 overflow-x-auto">
          {sections.map((sec) => {
            const isActive = currentQuestion.section === sec;
            const secCount = testQuestions.filter((q) => q.section === sec).length;
            const secAnswered = testQuestions.filter(
              (q) => q.section === sec && isQuestionAnswered(answers[q.id])
            ).length;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => jumpToSection(sec)}
                className={`relative py-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                    : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                }`}
              >
                {sec}{' '}
                <span className="font-mono tabular-nums opacity-80">
                  ({secAnswered}/{secCount})
                </span>
                {isActive && (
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

      {/* Main Split CBT Stage */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Question Viewport (Left 8 cols) */}
        <section className="lg:col-span-8 fluent-card flex flex-col overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3 bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="font-mono tabular-nums font-bold text-[#242424] dark:text-white">
                Question {currentIndex + 1} of {testQuestions.length}
              </span>
              <span className="text-[#D1D1D1] dark:text-[#474747]">|</span>
              <span className="text-xs text-[#616161] dark:text-[#ADADAD]">
                {currentQuestion.section} · {currentQuestion.chapter}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
              <span className="text-[#107C10] dark:text-[#54B054]">+{test.positiveMarks}</span>
              <span className="text-[#C50F1F] dark:text-[#F1707B]">-{test.negativeMarks}</span>
              <button
                type="button"
                onClick={toggleMarkForReview}
                className={`inline-flex items-center gap-1 font-sans font-medium cursor-pointer ${
                  isCurrentMarked
                    ? 'text-[#BC4B09] dark:text-[#FAA06B]'
                    : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                }`}
              >
                <Flag className={`w-3.5 h-3.5 ${isCurrentMarked ? 'fill-current' : ''}`} />
                <span>{isCurrentMarked ? 'Marked' : 'Mark'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 p-6">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#0F6CBD] dark:text-[#479EF5]">
              <span>
                {currentQuestion.questionType === 'numerical'
                  ? 'Section B · Numerical Value'
                  : 'Section A · Single Choice MCQ'}
              </span>
            </div>
            <p className="text-base font-medium text-[#242424] dark:text-white leading-relaxed">
              {currentQuestion.prompt}
            </p>

            {currentQuestion.questionType === 'numerical' ? (
              <div className="mt-6 max-w-md space-y-3">
                <label
                  htmlFor="numerical-answer-input"
                  className="block text-xs font-semibold text-[#424242] dark:text-[#D6D6D6]"
                >
                  Enter Numerical Answer (integer or decimal)
                </label>
                <input
                  id="numerical-answer-input"
                  type="text"
                  inputMode="decimal"
                  value={typeof currentSelected === 'string' ? currentSelected : ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^-?\d*\.?\d*$/.test(val) && val.length <= 20) {
                      setAnswers((prev) => {
                        if (val === '') {
                          const next = { ...prev };
                          delete next[currentQuestion.id];
                          return next;
                        }
                        return { ...prev, [currentQuestion.id]: val };
                      });
                    }
                  }}
                  placeholder="Type your numerical answer..."
                  className="fluent-input w-full h-11 px-3.5 font-mono text-base font-semibold"
                />
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  Enter only the numeric value without units (e.g., 34 or 2035).
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-2.5" role="radiogroup" aria-label="Answer options">
                {currentQuestion.options.map((opt, oIdx) => {
                  const selected = currentSelected === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: oIdx }))
                      }
                      className={`w-full text-left px-4 py-3 rounded border text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F548C] dark:text-[#CFE4FA] font-medium'
                          : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#1F1F1F] text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded font-mono text-xs font-semibold shrink-0 mt-0.5 border ${
                          selected
                            ? 'bg-[#0F6CBD] text-white border-[#0F6CBD]'
                            : 'bg-[#F5F5F5] dark:bg-[#292929] text-[#424242] dark:text-[#D6D6D6] border-[#D1D1D1] dark:border-[#474747]'
                        }`}
                      >
                        {OPTION_LABELS[oIdx]}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="px-5 py-3.5 border-t border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleMarkAndNext}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#BC4B09] dark:text-[#FAA06B] bg-[#FFF9F5] dark:bg-[#3A2212] border border-[#F7C7A5] dark:border-[#6B3B1B] rounded hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Mark for Review & Next</span>
              </button>
              <button
                type="button"
                disabled={!isQuestionAnswered(currentSelected)}
                onClick={handleClearResponse}
                className="fluent-btn-secondary px-3 py-2 text-xs disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear Response
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="fluent-btn-secondary inline-flex items-center gap-1 px-3 py-2 text-xs disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleSaveAndNext}
                className="fluent-btn-primary inline-flex items-center gap-1 px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {currentIndex === testQuestions.length - 1 ? 'Review & Submit' : 'Save & Next'}
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Question Palette Sidebar (Right 4 cols) */}
        <aside className="lg:col-span-4 fluent-card p-5 flex flex-col justify-between h-fit lg:sticky lg:top-20">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Question Palette
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-[#107C10] text-white font-mono tabular-nums flex items-center justify-center font-semibold">
                  {paletteCounts.answered}
                </span>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-[#C50F1F] text-white font-mono tabular-nums flex items-center justify-center font-semibold">
                  {paletteCounts.notAnswered}
                </span>
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-[#D83B01] text-white font-mono tabular-nums flex items-center justify-center font-semibold">
                  {paletteCounts.marked}
                </span>
                <span>Marked Review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-[#0F6CBD] text-white font-mono tabular-nums flex items-center justify-center font-semibold">
                  {paletteCounts.answeredMarked}
                </span>
                <span>Ans & Marked</span>
              </div>
              <div className="flex items-center gap-2 col-span-2">
                <span className="w-6 h-6 rounded bg-[#F0F0F0] dark:bg-[#2E2E2E] border border-[#D1D1D1] dark:border-[#474747] text-[#424242] dark:text-[#D6D6D6] font-mono tabular-nums flex items-center justify-center font-semibold">
                  {paletteCounts.notVisited}
                </span>
                <span>Not Visited</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E0E0E0] dark:border-[#383838] max-h-[380px] overflow-y-auto pr-1 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
              {testQuestions.map((q, idx) => {
                const hasAns = isQuestionAnswered(answers[q.id]);
                const isMark = markedIds.includes(q.id);
                const isVis = Boolean(visitedIds[q.id]);
                const isCurrent = idx === currentIndex;

                let cellClass =
                  'bg-[#F5F5F5] dark:bg-[#2E2E2E] text-[#242424] dark:text-[#D6D6D6] border-[#D1D1D1] dark:border-[#474747]';
                if (hasAns && isMark) cellClass = 'bg-[#0F6CBD] text-white border-[#0F6CBD]';
                else if (isMark) cellClass = 'bg-[#D83B01] text-white border-[#D83B01]';
                else if (hasAns) cellClass = 'bg-[#107C10] text-white border-[#107C10]';
                else if (isVis) cellClass = 'bg-[#C50F1F] text-white border-[#C50F1F]';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Jump to question ${idx + 1}`}
                    className={`h-9 rounded border font-mono tabular-nums text-xs font-semibold cursor-pointer ${cellClass} ${
                      isCurrent
                        ? 'ring-2 ring-offset-2 ring-[#0F6CBD] dark:ring-[#479EF5] dark:ring-offset-[#242424]'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E0E0E0] dark:border-[#383838] space-y-2.5">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void handlePauseAndSave()}
              className="sm:hidden fluent-btn-secondary w-full py-2 text-xs cursor-pointer"
            >
              Pause & Save Progress
            </button>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
              Shortcuts: keys <span className="font-mono">1–4</span> select options, arrow keys navigate.
            </p>
          </div>
        </aside>
      </main>

      {/* Fluent 2 Submit Dialog */}
      {submitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
        >
          <div className="w-full max-w-md bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_8px_16px_rgba(0,0,0,0.18)] p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#BC4B09] dark:text-[#FAA06B] shrink-0 mt-0.5" />
              <div>
                <h2
                  id="submit-confirm-title"
                  className="text-base font-semibold text-[#242424] dark:text-white"
                >
                  Submit this test now?
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
                  Your responses will be scored immediately and locked for performance analytics.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center py-4 border-y border-[#E0E0E0] dark:border-[#3D3D3D]">
              <div>
                <p className="font-mono tabular-nums text-xl font-bold text-[#107C10] dark:text-[#54B054]">
                  {paletteCounts.answered + paletteCounts.answeredMarked}
                </p>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">Answered</p>
              </div>
              <div>
                <p className="font-mono tabular-nums text-xl font-bold text-[#D83B01] dark:text-[#FAA06B]">
                  {paletteCounts.marked + paletteCounts.answeredMarked}
                </p>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">Marked</p>
              </div>
              <div>
                <p className="font-mono tabular-nums text-xl font-bold text-[#424242] dark:text-[#D6D6D6]">
                  {paletteCounts.notAnswered + paletteCounts.notVisited}
                </p>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">Unanswered</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSubmitModalOpen(false)}
                className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
              >
                Return to Test
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => void handleSubmitTest()}
                className="fluent-btn-primary px-4 py-2 text-xs disabled:opacity-60 cursor-pointer"
              >
                {isSaving ? 'Submitting...' : 'Confirm & View Results'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
