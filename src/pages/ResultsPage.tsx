import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  getQuestionsForTest,
  isAnswerCorrect,
  isOptionCorrectKey,
  isOptionUserSelected,
  isQuestionAnswered,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface ResultsPageProps {
  attemptId: string;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function ResultsPage({ attemptId }: ResultsPageProps) {
  const { attempts, tests, questions, user, signInWithGoogle, navigate } = useApp();
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'correct' | 'incorrect' | 'unanswered' | 'marked'
  >('all');

  const attempt = attempts.find((a) => a.id === attemptId);
  const test = attempt ? tests.find((t) => t.id === attempt.testId) : undefined;
  const testQuestions = useMemo(
    () => (test ? getQuestionsForTest(test, questions) : []),
    [test, questions]
  );

  const sectionAnalytics = useMemo(() => {
    if (!attempt) return [];
    const map = new Map<
      string,
      { section: string; correct: number; incorrect: number; unanswered: number; timeSec: number }
    >();

    for (const q of testQuestions) {
      const entry = map.get(q.section) || {
        section: q.section,
        correct: 0,
        incorrect: 0,
        unanswered: 0,
        timeSec: 0,
      };
      const chosen = attempt.answers[q.id];
      if (!isQuestionAnswered(chosen)) entry.unanswered += 1;
      else if (isAnswerCorrect(q, chosen)) entry.correct += 1;
      else entry.incorrect += 1;
      entry.timeSec += attempt.questionTimes[q.id] || 0;
      map.set(q.section, entry);
    }

    return Array.from(map.values()).map((row) => {
      const attempted = row.correct + row.incorrect;
      return {
        ...row,
        accuracy: attempted > 0 ? Math.round((row.correct / attempted) * 100) : 0,
      };
    });
  }, [attempt, testQuestions]);

  const timeChartData = useMemo(() => {
    if (!attempt) return [];
    return testQuestions.map((q, idx) => ({
      label: `Q${idx + 1}`,
      seconds: attempt.questionTimes[q.id] || 0,
    }));
  }, [attempt, testQuestions]);

  const filteredQuestions = useMemo(() => {
    if (!attempt) return [];
    return testQuestions.filter((q) => {
      const chosen = attempt.answers[q.id];
      if (reviewFilter === 'correct') return isAnswerCorrect(q, chosen);
      if (reviewFilter === 'incorrect')
        return isQuestionAnswered(chosen) && !isAnswerCorrect(q, chosen);
      if (reviewFilter === 'unanswered') return !isQuestionAnswered(chosen);
      if (reviewFilter === 'marked') return attempt.markedIds.includes(q.id);
      return true;
    });
  }, [attempt, testQuestions, reviewFilter]);

  if (!attempt) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="fluent-card p-8">
          <h1 className="text-lg font-bold text-[#242424] dark:text-white">
            Result report not found
          </h1>
          <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD]">
            Return to your dashboard to inspect completed attempts.
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: 'dashboard' })}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Go to My Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate({ view: 'dashboard' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Dashboard</span>
          </button>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            {attempt.testTitle}
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Score report, section breakdown, time per question audit, and complete solutions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate({ view: 'test-runner', testId: attempt.testId })}
          className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Re-attempt Test</span>
        </button>
      </div>

      {!user && (
        <div className="p-4 rounded-lg bg-[#EBF3FC] dark:bg-[#0E2A47] border border-[#B4D6FA] dark:border-[#1E4E79] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#0F548C] dark:text-[#CFE4FA]">
            You completed this test in a guest session. Sign in with Google to save future performance reports permanently.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="fluent-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      )}

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Total Score</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {attempt.score}
            <span className="text-sm font-normal text-[#8A8A8A]">/{attempt.maxScore}</span>
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Accuracy</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
            {attempt.accuracy}%
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Estimated Percentile</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {attempt.percentile}%
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Projected Rank</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            #{attempt.rank.toLocaleString()}
          </p>
        </div>
        <div className="fluent-card p-4 col-span-2 lg:col-span-1">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Time Taken</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            {formatDuration(attempt.elapsedSeconds)}
          </p>
        </div>
      </section>

      {/* Analytics Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="fluent-card p-5">
          <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
            Section-Wise Performance
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
            Correct, incorrect, and skipped counts across exam sections
          </p>

          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectionAnalytics} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D1D1D1" opacity={0.35} />
                <XAxis dataKey="section" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="correct" name="Correct" fill="#107C10" radius={[3, 3, 0, 0]} />
                <Bar dataKey="incorrect" name="Incorrect" fill="#C50F1F" radius={[3, 3, 0, 0]} />
                <Bar dataKey="unanswered" name="Skipped" fill="#8A8A8A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E0E0E0] dark:border-[#383838] text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left py-2 font-medium">Section</th>
                  <th className="text-right py-2 font-medium">Correct</th>
                  <th className="text-right py-2 font-medium">Wrong</th>
                  <th className="text-right py-2 font-medium">Accuracy</th>
                  <th className="text-right py-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {sectionAnalytics.map((row) => (
                  <tr key={row.section}>
                    <td className="py-2 font-medium text-[#242424] dark:text-white">
                      {row.section}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#107C10] dark:text-[#54B054]">
                      {row.correct}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#C50F1F] dark:text-[#F1707B]">
                      {row.incorrect}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#242424] dark:text-[#D6D6D6]">
                      {row.accuracy}%
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {formatDuration(row.timeSec)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="fluent-card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Time Spent by Question
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Seconds spent per question to diagnose pacing bottlenecks
            </p>
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timeChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D1D1D1" opacity={0.35} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: unknown) => [`${val}s`, 'Time Spent']} />
                  <Bar dataKey="seconds" name="Seconds" fill="#0F6CBD" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-[#E0E0E0] dark:border-[#383838] grid grid-cols-3 gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-[#107C10] dark:text-[#54B054] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="font-mono tabular-nums">{attempt.correctCount} Correct</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#C50F1F] dark:text-[#F1707B] font-medium">
              <XCircle className="w-4 h-4 shrink-0" />
              <span className="font-mono tabular-nums">{attempt.incorrectCount} Wrong</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#616161] dark:text-[#ADADAD] font-medium">
              <MinusCircle className="w-4 h-4 shrink-0" />
              <span className="font-mono tabular-nums">{attempt.unansweredCount} Skipped</span>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Review with Fluent 2 Pivot Filter */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#383838] pb-3">
          <div>
            <h2 className="text-lg font-semibold text-[#242424] dark:text-white">
              Question-by-Question Solutions
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Compare your selections against the verified answer key.
            </p>
          </div>

          <div className="flex items-center gap-5 overflow-x-auto -mb-[13px]">
            {(
              [
                { id: 'all', label: `All (${testQuestions.length})` },
                { id: 'correct', label: `Correct (${attempt.correctCount})` },
                { id: 'incorrect', label: `Wrong (${attempt.incorrectCount})` },
                { id: 'unanswered', label: `Skipped (${attempt.unansweredCount})` },
                { id: 'marked', label: `Marked (${attempt.markedIds.length})` },
              ] as const
            ).map((tab) => {
              const active = reviewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`relative pb-3 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="fluent-card p-8 text-center text-xs text-[#616161]">
              No questions in this filter bucket.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const originalIndex = testQuestions.findIndex((item) => item.id === q.id);
              const chosen = attempt.answers[q.id];
              const isCorrect = isAnswerCorrect(q, chosen);
              const isUnanswered = !isQuestionAnswered(chosen);
              const isNumerical = q.questionType === 'numerical';
              const isMulti = q.questionType === 'multi_mcq';
              const spentSec = attempt.questionTimes[q.id] || 0;
              const qPos = getQuestionPositiveMarks(q, test);
              const qNeg = getQuestionNegativeMarks(q, test);

              return (
                <article key={q.id} className="fluent-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#616161] dark:text-[#ADADAD]">
                      <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                        Q{originalIndex + 1}
                      </span>{' '}
                      · {q.section} · {q.chapter} · {q.difficulty}
                      {isNumerical ? ' · Numerical' : isMulti ? ' · One or More Correct' : ''}
                      {' · '}
                      <span className="font-mono">
                        +{qPos}/{qNeg === 0 ? '0' : `-${qNeg}`}
                      </span>
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                        <Clock className="w-3.5 h-3.5" />
                        {spentSec}s
                      </span>
                      {isUnanswered ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#616161] dark:text-[#ADADAD]">
                          <MinusCircle className="w-3.5 h-3.5" />
                          <span>Skipped (0)</span>
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#107C10] dark:text-[#54B054]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Correct (+{qPos})</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-[#C50F1F] dark:text-[#F1707B]">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Incorrect ({qNeg === 0 ? '0' : `-${qNeg}`})</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 text-sm sm:text-base font-medium text-[#242424] dark:text-white leading-relaxed">
                    <MathText text={q.prompt} />
                  </div>

                  <QuestionMedia question={q} compact />

                  {isNumerical ? (
                    <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                      <div className="px-3 py-2 rounded border border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium">
                        Official Key:{' '}
                        <span className="font-mono font-bold">{formatOfficialAnswerKey(q)}</span>
                      </div>
                      <div
                        className={`px-3 py-2 rounded border font-medium ${
                          isUnanswered
                            ? 'border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD]'
                            : isCorrect
                              ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F]'
                              : 'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]'
                        }`}
                      >
                        Your Answer:{' '}
                        <span className="font-mono font-bold">
                          {isUnanswered ? 'Skipped' : String(chosen)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isAnswer = isOptionCorrectKey(q, oIdx);
                        const isUserPick = isOptionUserSelected(q, chosen, oIdx);
                        const optImg = q.optionImages?.[oIdx];
                        let cls =
                          'border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#424242] dark:text-[#D6D6D6]';
                        if (isAnswer) {
                          cls =
                            'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                        } else if (isUserPick) {
                          cls =
                            'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC] font-medium';
                        }

                        return (
                          <div
                            key={oIdx}
                            className={`px-3 py-2 rounded border text-xs sm:text-sm flex items-start gap-2 ${cls}`}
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
                            {isAnswer && (
                              <span className="text-[11px] font-semibold text-[#107C10] dark:text-[#54B054] shrink-0">
                                {isUserPick ? 'Key ✓' : 'Key'}
                              </span>
                            )}
                            {isUserPick && !isAnswer && (
                              <span className="text-[11px] font-semibold text-[#C50F1F] dark:text-[#F1707B] shrink-0">
                                Yours
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-3.5 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                    <p className="text-xs font-semibold text-[#242424] dark:text-white">
                      Explanation · Official Key: {formatOfficialAnswerKey(q)}
                    </p>
                    <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                      <MathText text={q.explanation} />
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
