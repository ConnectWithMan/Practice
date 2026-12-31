import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MinusCircle,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import {
  formatOfficialAnswerKey,
  isAnswerCorrect,
  isOptionCorrectKey,
  isQuestionAnswered,
  parseMultiSelection,
  serializeMultiSelection,
} from '../data/seedCatalog';
import { MathText } from './MathText';
import { QuestionMedia } from './QuestionMedia';
import type { Question } from '../types/exam';

type AnswerValue = number | string;

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export type RetryScope = 'incorrect' | 'unanswered' | 'missed';

interface RetryMissedModalProps {
  open: boolean;
  onClose: () => void;
  testTitle: string;
  incorrectQuestions: Question[];
  unansweredQuestions: Question[];
  initialScope?: RetryScope;
  originalAnswers?: Record<string, AnswerValue>;
}

interface QuestionRetryState {
  answer?: AnswerValue;
  checked: boolean;
  correct?: boolean;
}

export function RetryMissedModal({
  open,
  onClose,
  testTitle,
  incorrectQuestions,
  unansweredQuestions,
  initialScope = 'incorrect',
  originalAnswers,
}: RetryMissedModalProps) {
  const resolveValidScope = (preferred: RetryScope): RetryScope => {
    if (preferred === 'incorrect' && incorrectQuestions.length > 0) return 'incorrect';
    if (preferred === 'unanswered' && unansweredQuestions.length > 0) return 'unanswered';
    if (preferred === 'missed' && incorrectQuestions.length + unansweredQuestions.length > 0) {
      return 'missed';
    }
    if (incorrectQuestions.length > 0) return 'incorrect';
    if (unansweredQuestions.length > 0) return 'unanswered';
    return 'missed';
  };

  const [scope, setScope] = useState<RetryScope>(() => resolveValidScope(initialScope));
  const [activeIds, setActiveIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [states, setStates] = useState<Record<string, QuestionRetryState>>({});
  const [showSummary, setShowSummary] = useState(false);

  const allMissedPool = useMemo(() => {
    const seen = new Set<string>();
    const combined: Question[] = [];
    for (const q of [...incorrectQuestions, ...unansweredQuestions]) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        combined.push(q);
      }
    }
    return combined;
  }, [incorrectQuestions, unansweredQuestions]);

  useEffect(() => {
    if (!open) return;
    setScope(resolveValidScope(initialScope));
    setActiveIds(null);
    setCurrentIndex(0);
    setStates({});
    setShowSummary(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialScope]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const activeQuestions = useMemo(() => {
    if (activeIds && activeIds.length > 0) {
      const byId = new Map(allMissedPool.map((q) => [q.id, q]));
      return activeIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q));
    }
    if (scope === 'incorrect') return incorrectQuestions;
    if (scope === 'unanswered') return unansweredQuestions;
    return allMissedPool;
  }, [activeIds, scope, incorrectQuestions, unansweredQuestions, allMissedPool]);

  if (!open || activeQuestions.length === 0) return null;

  const safeIndex = Math.min(currentIndex, activeQuestions.length - 1);
  const currentQ = activeQuestions[safeIndex];
  const currentState = states[currentQ.id] || { checked: false };
  const isMultiCorrect = currentQ.questionType === 'multi_mcq';
  const isNumerical = currentQ.questionType === 'numerical';
  const hasSelection = isQuestionAnswered(currentState.answer);

  const summary = activeQuestions.reduce(
    (acc, q) => {
      const st = states[q.id];
      if (!st?.checked) {
        acc.unattempted += 1;
      } else if (st.correct) {
        acc.correct += 1;
      } else {
        acc.incorrect += 1;
      }
      return acc;
    },
    { correct: 0, incorrect: 0, unattempted: 0 }
  );

  const checkedCount = summary.correct + summary.incorrect;
  const accuracy = checkedCount > 0 ? Math.round((summary.correct / checkedCount) * 100) : 0;
  const progressPct = Math.round((checkedCount / activeQuestions.length) * 100);

  const switchScope = (nextScope: RetryScope) => {
    setScope(nextScope);
    setActiveIds(null);
    setCurrentIndex(0);
    setStates({});
    setShowSummary(false);
  };

  const handleSelectSingle = (optIdx: number) => {
    if (currentState.checked) return;
    setStates((prev) => ({
      ...prev,
      [currentQ.id]: { ...prev[currentQ.id], answer: optIdx, checked: false },
    }));
  };

  const handleToggleMulti = (optIdx: number) => {
    if (currentState.checked) return;
    const prevArr = parseMultiSelection(currentState.answer);
    const nextArr = prevArr.includes(optIdx)
      ? prevArr.filter((i) => i !== optIdx)
      : [...prevArr, optIdx].sort((a, b) => a - b);
    setStates((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        answer: serializeMultiSelection(nextArr),
        checked: false,
      },
    }));
  };

  const handleNumericalChange = (val: string) => {
    if (currentState.checked) return;
    setStates((prev) => ({
      ...prev,
      [currentQ.id]: { ...prev[currentQ.id], answer: val, checked: false },
    }));
  };

  const handleCheckAnswer = () => {
    if (!hasSelection || currentState.checked) return;
    const correct = isAnswerCorrect(currentQ, currentState.answer);
    setStates((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        answer: currentState.answer,
        checked: true,
        correct,
      },
    }));
  };

  const handleNext = () => {
    if (safeIndex + 1 < activeQuestions.length) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRetryStillMissed = () => {
    const remainingIds = activeQuestions
      .filter((q) => !states[q.id]?.correct)
      .map((q) => q.id);
    if (remainingIds.length === 0) return;
    setActiveIds(remainingIds);
    setCurrentIndex(0);
    setStates({});
    setShowSummary(false);
  };

  const originalPick = originalAnswers?.[currentQ.id];
  const wasOriginalAnswered = isQuestionAnswered(originalPick);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="retry-missed-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="fluent-card w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden bg-white dark:bg-[#242424]">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              id="retry-missed-title"
              className="text-base font-bold text-[#242424] dark:text-white truncate"
            >
              Re-attempt Missed Questions
            </h2>
            <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD] truncate">
              {testTitle} · Focused drill without affecting your original attempt
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close retry drill"
            className="p-1.5 rounded hover:bg-[#F5F5F5] dark:hover:bg-[#333333] text-[#616161] dark:text-[#ADADAD] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope Selector & Progress */}
        <div className="px-5 py-2.5 border-b border-[#EBEBEB] dark:border-[#333333] bg-[#FAFAFA] dark:bg-[#1F1F1F] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {incorrectQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => switchScope('incorrect')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  scope === 'incorrect' && !activeIds
                    ? 'bg-[#0F6CBD] text-white'
                    : 'bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#3D3D3D] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                }`}
              >
                Wrong ({incorrectQuestions.length})
              </button>
            )}
            {unansweredQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => switchScope('unanswered')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  scope === 'unanswered' && !activeIds
                    ? 'bg-[#0F6CBD] text-white'
                    : 'bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#3D3D3D] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                }`}
              >
                Skipped ({unansweredQuestions.length})
              </button>
            )}
            {incorrectQuestions.length > 0 && unansweredQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => switchScope('missed')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  scope === 'missed' && !activeIds
                    ? 'bg-[#0F6CBD] text-white'
                    : 'bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#3D3D3D] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                }`}
              >
                All Missed ({allMissedPool.length})
              </button>
            )}
            {activeIds && (
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]">
                Round 2 · {activeQuestions.length} remaining
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
            <span className="text-[#107C10] dark:text-[#54B054] font-semibold">
              {summary.correct}✓
            </span>
            <span className="text-[#C50F1F] dark:text-[#F1707B] font-semibold">
              {summary.incorrect}✗
            </span>
            <span>
              {checkedCount}/{activeQuestions.length}
            </span>
            <div className="w-16 h-1.5 rounded-full bg-[#E0E0E0] dark:bg-[#383838] overflow-hidden">
              <div
                className="h-full bg-[#0F6CBD] dark:bg-[#479EF5] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {showSummary ? (
            <div className="py-4 space-y-5">
              <div className="text-center max-w-md mx-auto">
                <div
                  className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center ${
                    summary.incorrect === 0 && summary.unattempted === 0
                      ? 'bg-[#F1FAF1] dark:bg-[#133213] text-[#107C10] dark:text-[#54B054]'
                      : 'bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                  }`}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#242424] dark:text-white">
                  {summary.correct === activeQuestions.length
                    ? 'All missed questions mastered!'
                    : 'Retry session complete'}
                </h3>
                <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                  You answered {summary.correct} of {activeQuestions.length} questions correctly on
                  re-attempt{checkedCount > 0 ? ` (${accuracy}% accuracy)` : ''}.
                </p>
              </div>

              <div className="grid grid-cols-3 rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] divide-x divide-[#E0E0E0] dark:divide-[#383838] text-center">
                <div className="p-3.5">
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
                    {summary.correct}
                  </p>
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Mastered</p>
                </div>
                <div className="p-3.5">
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#C50F1F] dark:text-[#F1707B]">
                    {summary.incorrect}
                  </p>
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Still Wrong</p>
                </div>
                <div className="p-3.5">
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#616161] dark:text-[#ADADAD]">
                    {summary.unattempted}
                  </p>
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Skipped</p>
                </div>
              </div>

              <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333] border border-[#E0E0E0] dark:border-[#383838] rounded-md overflow-hidden">
                {activeQuestions.map((q, idx) => {
                  const st = states[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowSummary(false);
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                          Q{idx + 1} · {q.chapter}
                        </p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                          {q.subject} · {q.difficulty}
                        </p>
                      </div>
                      {st?.correct ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#107C10] dark:text-[#54B054] shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mastered
                        </span>
                      ) : st?.checked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] shrink-0">
                          <XCircle className="w-3.5 h-3.5" />
                          Review
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD] shrink-0">
                          <MinusCircle className="w-3.5 h-3.5" />
                          Skipped
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {/* Question Index Strip */}
              <div className="flex flex-wrap items-center gap-1.5">
                {activeQuestions.map((q, idx) => {
                  const st = states[q.id];
                  const isActive = idx === safeIndex;
                  let pillClass =
                    'border-[#E0E0E0] dark:border-[#3D3D3D] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD]';
                  if (st?.checked && st.correct) {
                    pillClass =
                      'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#107C10] dark:text-[#54B054]';
                  } else if (st?.checked && !st.correct) {
                    pillClass =
                      'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#C50F1F] dark:text-[#F1707B]';
                  } else if (isActive) {
                    pillClass =
                      'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-7 h-7 rounded border text-[11px] font-mono font-semibold cursor-pointer transition-colors ${pillClass} ${
                        isActive ? 'ring-1 ring-[#0F6CBD] dark:ring-[#479EF5]' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Meta line */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD] pb-2 border-b border-[#EBEBEB] dark:border-[#333333]">
                <span>
                  <span className="font-semibold text-[#242424] dark:text-white">
                    {currentQ.subject}
                  </span>{' '}
                  · {currentQ.chapter} · {currentQ.difficulty}
                </span>
                <span className="font-mono tabular-nums">
                  {isMultiCorrect
                    ? 'Multiple Correct'
                    : isNumerical
                    ? 'Numerical'
                    : 'Single Correct'}
                </span>
              </div>

              {/* Prompt & Media */}
              <div className="text-sm sm:text-[15px] font-medium text-[#242424] dark:text-white leading-relaxed">
                <MathText text={currentQ.prompt} />
              </div>

              <QuestionMedia question={currentQ} compact />

              {/* Options or Numerical Input */}
              {isNumerical ? (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6]">
                    Enter your numerical answer
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    disabled={currentState.checked}
                    value={typeof currentState.answer === 'string' ? currentState.answer : ''}
                    onChange={(e) => handleNumericalChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && hasSelection && !currentState.checked) {
                        handleCheckAnswer();
                      }
                    }}
                    placeholder="e.g. 42 or 3.14"
                    className="fluent-input h-10 px-3 w-full max-w-xs font-mono text-sm disabled:opacity-70"
                  />
                  {wasOriginalAnswered && !currentState.checked && (
                    <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                      Try solving fresh before checking the official key.
                    </p>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentQ.options.map((opt, oIdx) => {
                    const selected = isMultiCorrect
                      ? parseMultiSelection(currentState.answer).includes(oIdx)
                      : currentState.answer === oIdx;
                    const isCorrectOpt = isOptionCorrectKey(currentQ, oIdx);
                    const optImg = currentQ.optionImages?.[oIdx];

                    let cardClass =
                      'border-[#E0E0E0] dark:border-[#3D3D3D] bg-white dark:bg-[#1F1F1F] text-[#242424] dark:text-[#E0E0E0] hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/60';
                    if (currentState.checked) {
                      if (isCorrectOpt) {
                        cardClass =
                          'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                      } else if (selected && !isCorrectOpt) {
                        cardClass =
                          'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]';
                      } else {
                        cardClass =
                          'border-[#E0E0E0] dark:border-[#333333] bg-[#FAFAFA] dark:bg-[#1A1A1A] text-[#616161] dark:text-[#9E9E9E] opacity-80';
                      }
                    } else if (selected) {
                      cardClass =
                        'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-white font-medium';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={currentState.checked}
                        onClick={() =>
                          isMultiCorrect ? handleToggleMulti(oIdx) : handleSelectSingle(oIdx)
                        }
                        className={`text-left px-3 py-2.5 rounded-md border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${cardClass} ${
                          currentState.checked ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="font-mono text-xs font-bold shrink-0 mt-0.5">
                          {OPTION_LABELS[oIdx]}.
                        </span>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          {opt && <MathText text={opt} />}
                          {optImg && (
                            <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                              <img
                                src={optImg}
                                alt={`Option ${OPTION_LABELS[oIdx]}`}
                                className="max-h-[130px] w-auto max-w-full object-contain"
                              />
                            </div>
                          )}
                        </div>
                        {currentState.checked && isCorrectOpt && (
                          <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                        )}
                        {currentState.checked && selected && !isCorrectOpt && (
                          <XCircle className="w-4 h-4 text-[#C50F1F] dark:text-[#F1707B] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Feedback & Explanation */}
              {currentState.checked && (
                <div
                  className={`p-3.5 rounded-md border space-y-1.5 ${
                    currentState.correct
                      ? 'bg-[#F1FAF1] dark:bg-[#133213]/60 border-[#9FD89F] dark:border-[#245A24]'
                      : 'bg-[#FDF3F4] dark:bg-[#3D1B1F]/60 border-[#EEACB2] dark:border-[#7A2E37]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        currentState.correct
                          ? 'text-[#107C10] dark:text-[#54B054]'
                          : 'text-[#C50F1F] dark:text-[#F1707B]'
                      }`}
                    >
                      {currentState.correct ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct on re-attempt!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>Not quite — review the solution below</span>
                        </>
                      )}
                    </span>
                    <span className="font-mono font-semibold text-[#242424] dark:text-white">
                      Answer: {formatOfficialAnswerKey(currentQ)}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-[#424242] dark:text-[#E0E0E0] leading-relaxed pt-1">
                    <MathText text={currentQ.explanation} />
                  </div>
                  {currentQ.explanationImageUrl && (
                    <div className="mt-2 rounded border border-[#E0E0E0] dark:border-[#383838] bg-white p-2 flex justify-center">
                      <img
                        src={currentQ.explanationImageUrl}
                        alt={`Solution diagram for ${currentQ.chapter}`}
                        className="max-h-[220px] w-auto max-w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 py-3 border-t border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          {showSummary ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="fluent-btn-secondary px-3.5 py-2 text-xs cursor-pointer"
              >
                Back to Results
              </button>
              <div className="flex items-center gap-2">
                {summary.incorrect + summary.unattempted > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryStillMissed}
                    className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry Remaining ({summary.incorrect + summary.unattempted})</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs disabled:opacity-45 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {!currentState.checked ? (
                  <>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="fluent-btn-secondary px-3 py-1.5 text-xs cursor-pointer"
                    >
                      {safeIndex + 1 === activeQuestions.length ? 'Finish' : 'Skip'}
                    </button>
                    <button
                      type="button"
                      disabled={!hasSelection}
                      onClick={handleCheckAnswer}
                      className="fluent-btn-primary px-4 py-1.5 text-xs disabled:opacity-45 cursor-pointer"
                    >
                      Check Answer
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs cursor-pointer"
                  >
                    <span>
                      {safeIndex + 1 === activeQuestions.length ? 'View Summary' : 'Next Question'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
