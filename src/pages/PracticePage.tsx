import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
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
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import type { DifficultyLevel } from '../types/exam';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface PracticePageProps {
  initialExamId?: string;
}

export function PracticePage({ initialExamId }: PracticePageProps) {
  const { exams, questions } = useApp();

  const [selectedExamId, setSelectedExamId] = useState<string>(initialExamId || 'all');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedChapter, setSelectedChapter] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | DifficultyLevel>('All');

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const examScopedQuestions = useMemo(() => {
    if (selectedExamId === 'all') return questions;
    return questions.filter((q) => q.examId === selectedExamId);
  }, [questions, selectedExamId]);

  const subjects = useMemo(() => {
    return ['All', ...Array.from(new Set(examScopedQuestions.map((q) => q.subject)))];
  }, [examScopedQuestions]);

  const chapters = useMemo(() => {
    const base =
      selectedSubject === 'All'
        ? examScopedQuestions
        : examScopedQuestions.filter((q) => q.subject === selectedSubject);
    return ['All', ...Array.from(new Set(base.map((q) => q.chapter)))];
  }, [examScopedQuestions, selectedSubject]);

  const filteredQuestions = useMemo(() => {
    return examScopedQuestions.filter((q) => {
      if (selectedSubject !== 'All' && q.subject !== selectedSubject) return false;
      if (selectedChapter !== 'All' && q.chapter !== selectedChapter) return false;
      if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [examScopedQuestions, selectedSubject, selectedChapter, selectedDifficulty]);

  const sessionStats = useMemo(() => {
    const checkedKeys = Object.keys(checkedIds).filter((k) => checkedIds[k]);
    let correct = 0;
    for (const qId of checkedKeys) {
      const q = questions.find((item) => item.id === qId);
      if (q && isAnswerCorrect(q, selectedAnswers[qId])) correct += 1;
    }
    const attempted = checkedKeys.length;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, accuracy };
  }, [checkedIds, selectedAnswers, questions]);

  const handleExamChange = (nextExamId: string) => {
    setSelectedExamId(nextExamId);
    setSelectedSubject('All');
    setSelectedChapter('All');
  };

  const handleSubjectChange = (nextSubject: string) => {
    setSelectedSubject(nextSubject);
    setSelectedChapter('All');
  };

  const handleResetSession = () => {
    setSelectedAnswers({});
    setCheckedIds({});
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Command Bar Header + Session Telemetry Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            Topic & Chapter Practice
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Filter by exam, subject, chapter, and difficulty with immediate verification and solution keys.
          </p>
        </div>

        <div className="fluent-card px-4 py-2.5 flex flex-wrap items-center gap-5">
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Solved</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#242424] dark:text-white">
              {sessionStats.attempted}
            </p>
          </div>
          <div className="h-7 w-px bg-[#E0E0E0] dark:bg-[#383838]" />
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Correct</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#107C10] dark:text-[#54B054]">
              {sessionStats.correct}
            </p>
          </div>
          <div className="h-7 w-px bg-[#E0E0E0] dark:bg-[#383838]" />
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Accuracy</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#0F6CBD] dark:text-[#479EF5]">
              {sessionStats.accuracy}%
            </p>
          </div>
          {sessionStats.attempted > 0 && (
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Fluent 2 Filter Command Card */}
      <div className="fluent-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label
            htmlFor="practice-exam"
            className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
          >
            Exam
          </label>
          <select
            id="practice-exam"
            value={selectedExamId}
            onChange={(e) => handleExamChange(e.target.value)}
            className="fluent-input w-full h-9 px-3 text-xs"
          >
            <option value="all">All Exams</option>
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.shortName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="practice-subject"
            className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
          >
            Subject
          </label>
          <select
            id="practice-subject"
            value={selectedSubject}
            onChange={(e) => handleSubjectChange(e.target.value)}
            className="fluent-input w-full h-9 px-3 text-xs"
          >
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub === 'All' ? 'All Subjects' : sub}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="practice-chapter"
            className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
          >
            Chapter
          </label>
          <select
            id="practice-chapter"
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            className="fluent-input w-full h-9 px-3 text-xs"
          >
            {chapters.map((ch) => (
              <option key={ch} value={ch}>
                {ch === 'All' ? 'All Chapters' : ch}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="practice-difficulty"
            className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
          >
            Difficulty
          </label>
          <select
            id="practice-difficulty"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as 'All' | DifficultyLevel)}
            className="fluent-input w-full h-9 px-3 text-xs"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Challenging">Challenging</option>
          </select>
        </div>
      </div>

      <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
        Showing {filteredQuestions.length} practice questions
      </p>

      {filteredQuestions.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No questions match this filter combination
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedExamId('all');
              setSelectedSubject('All');
              setSelectedChapter('All');
              setSelectedDifficulty('All');
            }}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const exam = exams.find((e) => e.id === q.examId);
            const chosen = selectedAnswers[q.id];
            const isChecked = Boolean(checkedIds[q.id]);
            const isCorrect = isAnswerCorrect(q, chosen);
            const isNumerical = q.questionType === 'numerical';
            const isMulti = q.questionType === 'multi_mcq';

            return (
              <article key={q.id} className="fluent-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                  <span>
                    <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                      #{idx + 1}
                    </span>{' '}
                    · {exam?.shortName || q.examId} · {q.subject} · {q.chapter} · {q.topic}
                    {isNumerical ? ' · Numerical' : isMulti ? ' · One or More Correct' : ''}
                  </span>
                  <span>
                    {q.difficulty}
                    {q.year ? ` · ${q.year}` : ''}
                    {typeof q.positiveMarks === 'number'
                      ? ` · +${q.positiveMarks}/${q.negativeMarks === 0 ? '0' : `-${q.negativeMarks ?? 1}`}`
                      : ''}
                  </span>
                </div>

                <div className="mt-2.5 text-sm sm:text-base font-medium text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                {isNumerical ? (
                  <div className="mt-4 max-w-xs">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={isChecked}
                      value={typeof chosen === 'string' ? chosen : ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^-?\d*\.?\d*$/.test(val) && val.length <= 20) {
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: val }));
                        }
                      }}
                      placeholder="Enter numerical value..."
                      className="fluent-input w-full h-10 px-3 font-mono text-sm font-semibold disabled:opacity-70"
                    />
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = isOptionUserSelected(q, chosen, oIdx);
                      const isKey = isOptionCorrectKey(q, oIdx);
                      const optImg = q.optionImages?.[oIdx];
                      let optionStyle =
                        'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#1F1F1F] text-[#242424] dark:text-[#D6D6D6] hover:border-[#0F6CBD] dark:hover:border-[#479EF5]';

                      if (isChecked) {
                        if (isKey) {
                          optionStyle =
                            'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                        } else if (isSelected && !isKey) {
                          optionStyle =
                            'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]';
                        }
                      } else if (isSelected) {
                        optionStyle =
                          'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F548C] dark:text-[#CFE4FA] font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isChecked}
                          onClick={() => {
                            if (isMulti) {
                              setSelectedAnswers((prev) => {
                                const cur = parseMultiSelection(prev[q.id]);
                                const nextList = cur.includes(oIdx)
                                  ? cur.filter((v) => v !== oIdx)
                                  : [...cur, oIdx];
                                const serialized = serializeMultiSelection(nextList);
                                if (!serialized) {
                                  const next = { ...prev };
                                  delete next[q.id];
                                  return next;
                                }
                                return { ...prev, [q.id]: serialized };
                              });
                            } else {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                            }
                          }}
                          className={`text-left px-3.5 py-2.5 rounded border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                            isChecked ? 'cursor-default' : 'cursor-pointer'
                          } ${optionStyle}`}
                        >
                          <span className="font-mono text-xs font-semibold shrink-0 mt-0.5">
                            {OPTION_LABELS[oIdx]}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-1.5">
                            {opt && <MathText text={opt} />}
                            {optImg && (
                              <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                <img
                                  src={optImg}
                                  alt={`Option ${OPTION_LABELS[oIdx]} graph`}
                                  loading="lazy"
                                  className="max-h-[150px] w-auto max-w-full object-contain"
                                />
                              </div>
                            )}
                          </div>
                          {isChecked && isKey && (
                            <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                          )}
                          {isChecked && isSelected && !isKey && (
                            <XCircle className="w-4 h-4 text-[#C50F1F] dark:text-[#F1707B] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={!isQuestionAnswered(chosen)}
                      onClick={() => setCheckedIds((prev) => ({ ...prev, [q.id]: true }))}
                      className="fluent-btn-primary px-4 py-1.5 text-xs disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-[#107C10] dark:text-[#54B054]">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct answer</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#C50F1F] dark:text-[#F1707B]">
                          <XCircle className="w-4 h-4" />
                          <span>
                            Incorrect · Correct answer is {formatOfficialAnswerKey(q)}
                          </span>
                        </span>
                      )}
                    </div>
                  )}

                  {isChecked && (
                    <button
                      type="button"
                      onClick={() => {
                        setCheckedIds((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                        setSelectedAnswers((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                      }}
                      className="text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                    >
                      Try Again
                    </button>
                  )}
                </div>

                {isChecked && (
                  <div className="mt-3.5 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                    <p className="text-xs font-semibold text-[#242424] dark:text-white">
                      Explanation
                    </p>
                    <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                      <MathText text={q.explanation} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
