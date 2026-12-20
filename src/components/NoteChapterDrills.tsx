import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  isAnswerCorrect,
  isOptionCorrectKey,
  isOptionUserSelected,
  isQuestionAnswered,
  parseMultiSelection,
  serializeMultiSelection,
} from '../data/seedCatalog';
import { MathText } from './MathText';
import { QuestionMedia } from './QuestionMedia';
import { findQuestionsForChapterNote } from '../utils/noteQuestionMatcher';
import type { JeeChapterNote } from '../data/jeeNotesData';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface NoteChapterDrillsProps {
  note: JeeChapterNote;
}

export function NoteChapterDrills({ note }: NoteChapterDrillsProps) {
  const {
    questions,
    hasQuestionAccess,
    getSeriesForExam,
    openPackageModal,
    requireAuth,
    openQuizBuilder,
    navigate,
  } = useApp();

  const [limitCount, setLimitCount] = useState<number>(5);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLimitCount(5);
    setSelectedAnswers({});
    setCheckedIds({});
  }, [note.id]);

  const { matched, totalMatchedCount, bestBankChapter } = useMemo(
    () => findQuestionsForChapterNote(note, questions, hasQuestionAccess, limitCount),
    [note, questions, hasQuestionAccess, limitCount]
  );

  const drillStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const q of matched) {
      if (checkedIds[q.id] && hasQuestionAccess(q)) {
        attempted += 1;
        if (isAnswerCorrect(q, selectedAnswers[q.id])) correct += 1;
      }
    }
    return { attempted, correct };
  }, [checkedIds, hasQuestionAccess, matched, selectedAnswers]);

  const handleOpenBank = () => {
    navigate({
      view: 'practice',
      examId: 'all',
      subject: note.subject,
      chapter: bestBankChapter,
    });
  };

  return (
    <section
      id="note-practice-drills"
      className="mt-8 pt-7 border-t border-[#E0E0E0] dark:border-[#383838] scroll-mt-20 space-y-4 print:hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            Chapter-Matched JEE PYQs &amp; Mocks
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#242424] dark:text-white mt-0.5">
            Practice Drills: {note.title}
          </h3>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-1 tabular-nums">
            {totalMatchedCount > 0
              ? `${totalMatchedCount} matched JEE Main & Advanced questions available · Free sample PYQs unlocked automatically`
              : `Open the Question Bank to browse ${note.subject} practice sets`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {drillStats.attempted > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedAnswers({});
                setCheckedIds({});
              }}
              className="fluent-btn-secondary h-8 px-2.5 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {drillStats.correct}/{drillStats.attempted} Correct · Reset
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              openQuizBuilder({
                subject: note.subject,
                chapter: bestBankChapter,
              })
            }
            className="fluent-btn-primary h-8 px-3 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Timed Quiz</span>
          </button>
          <button
            type="button"
            onClick={handleOpenBank}
            className="fluent-btn-secondary h-8 px-3 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
            <span>Open Chapter in Bank</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {matched.length === 0 ? (
        <div className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#424242] dark:text-[#D6D6D6]">
            Explore full {note.subject} chapter drills and PYQs inside the Question Bank.
          </p>
          <button
            type="button"
            onClick={handleOpenBank}
            className="fluent-btn-primary h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse {note.subject} Questions
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {matched.map((q, idx) => {
            const canViewAnswer = hasQuestionAccess(q);
            const isChecked = canViewAnswer && Boolean(checkedIds[q.id]);
            const selected = selectedAnswers[q.id];
            const isNumerical = q.questionType === 'numerical';
            const isMulti = q.questionType === 'multi_mcq';
            const isCorrect = isChecked && isAnswerCorrect(q, selected);

            return (
              <div
                key={q.id}
                className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono font-semibold text-[#242424] dark:text-white tabular-nums">
                      Drill {idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.source || (q.year ? `JEE ${q.year}` : q.chapter)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.difficulty}</span>
                  </div>
                  <span
                    className={`font-semibold ${
                      canViewAnswer
                        ? 'text-[#107C10] dark:text-[#54B054]'
                        : 'text-[#0F6CBD] dark:text-[#479EF5]'
                    }`}
                  >
                    {canViewAnswer ? 'Unlocked Sample' : 'Series Required'}
                  </span>
                </div>

                <div className="text-sm font-medium text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                {isNumerical ? (
                  <div className="pt-1 max-w-xs space-y-1.5">
                    <label
                      htmlFor={`note-drill-num-${q.id}`}
                      className="block text-xs font-medium text-[#616161] dark:text-[#ADADAD]"
                    >
                      Numerical Value Answer
                    </label>
                    <input
                      id={`note-drill-num-${q.id}`}
                      type="text"
                      inputMode="decimal"
                      value={typeof selected === 'string' ? selected : ''}
                      disabled={isChecked || !canViewAnswer}
                      onChange={(e) => {
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: e.target.value,
                        }));
                      }}
                      placeholder={canViewAnswer ? 'Enter numerical value' : 'Unlock series to answer'}
                      className="fluent-input w-full h-9 px-3 text-sm font-mono tabular-nums"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {q.options.map((opt, oIdx) => {
                      const chosen = isOptionUserSelected(q, selected, oIdx);
                      const isRightOption = isOptionCorrectKey(q, oIdx);
                      const optImg = q.optionImages?.[oIdx];

                      let style =
                        'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#242424] dark:text-[#E5E5E5] hover:border-[#0F6CBD] dark:hover:border-[#479EF5]';
                      if (isChecked) {
                        if (isRightOption) {
                          style =
                            'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                        } else if (chosen) {
                          style =
                            'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3B181C] text-[#A80000] dark:text-[#F6B8BE]';
                        } else {
                          style =
                            'border-[#EBEBEB] dark:border-[#333333] bg-[#F5F5F5] dark:bg-[#1A1A1A] text-[#616161] dark:text-[#8E8E8E]';
                        }
                      } else if (chosen) {
                        style =
                          'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#90C5F8] font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isChecked || !canViewAnswer}
                          onClick={() => {
                            if (isMulti) {
                              const current = parseMultiSelection(selected);
                              const next = current.includes(oIdx)
                                ? current.filter((x) => x !== oIdx)
                                : [...current, oIdx];
                              const serialized = serializeMultiSelection(next);
                              setSelectedAnswers((prev) => {
                                const copy = { ...prev };
                                if (serialized === undefined) delete copy[q.id];
                                else copy[q.id] = serialized;
                                return copy;
                              });
                            } else {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                            }
                          }}
                          className={`text-left px-3 py-2.5 rounded border text-xs sm:text-sm transition-colors flex items-start gap-2 cursor-pointer disabled:cursor-default ${style}`}
                        >
                          <span className="font-mono text-xs font-semibold shrink-0 mt-0.5">
                            {OPTION_LABELS[oIdx]}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-1">
                            {opt && <MathText text={opt} />}
                            {optImg && (
                              <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                <img
                                  src={optImg}
                                  alt={`Option ${OPTION_LABELS[oIdx]} figure`}
                                  loading="lazy"
                                  className="max-h-[120px] w-auto max-w-full object-contain"
                                />
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {!canViewAnswer ? (
                    <button
                      type="button"
                      onClick={() => openPackageModal({ series: getSeriesForExam(q.examId) })}
                      className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                      <span>Unlock Series to Check Answer</span>
                    </button>
                  ) : !isChecked ? (
                    <button
                      type="button"
                      disabled={!isQuestionAnswered(selected)}
                      onClick={() => {
                        if (!requireAuth('check answers and track your chapter drill')) return;
                        setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
                      }}
                      className="fluent-btn-primary h-8 px-3.5 text-xs disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect
                          ? 'text-[#107C10] dark:text-[#54B054]'
                          : 'text-[#C50F1F] dark:text-[#F1707B]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Correct ({formatOfficialAnswerKey(q)})</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 shrink-0" />
                          <span>Incorrect · Answer: {formatOfficialAnswerKey(q)}</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                {isChecked && canViewAnswer && (
                  <div className="p-3.5 rounded bg-white dark:bg-[#242424] border border-[#E0E0E0] dark:border-[#383838]">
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
                          alt={`Solution figure for ${q.chapter}`}
                          loading="lazy"
                          className="max-h-[240px] w-auto max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {totalMatchedCount > matched.length && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setLimitCount((c) => c + 5)}
                className="fluent-btn-secondary h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                Load More Drills ({totalMatchedCount - matched.length} remaining)
              </button>
              <button
                type="button"
                onClick={handleOpenBank}
                className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Practice all {totalMatchedCount} questions in Question Bank
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
