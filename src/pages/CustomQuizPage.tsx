import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  LogIn,
  PauseCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  isAnswerCorrect,
  isOptionCorrectKey,
  isOptionUserSelected,
  isQuestionAnswered,
  parseMultiSelection,
  serializeMultiSelection,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import {
  CumulativeScoreAreaChart,
  ResponseSplitDonut,
} from '../components/PerformanceCharts';
import { findChapterNoteForQuestion } from '../utils/noteQuestionMatcher';
import { buildCumulativeScoreCurve } from '../utils/performanceAnalytics';
import type { Question } from '../types/exam';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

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

function formatUserAnswer(q: Question, chosen: number | string | undefined): string {
  if (!isQuestionAnswered(chosen)) return 'Skipped';
  if (q.questionType === 'numerical') return String(chosen).trim();
  if (q.questionType === 'multi_mcq') {
    const picks = parseMultiSelection(chosen);
    if (picks.length === 0) return 'Skipped';
    return `Option${picks.length > 1 ? 's' : ''} ${picks
      .map((i) => OPTION_LABELS[i])
      .filter(Boolean)
      .join(', ')}`;
  }
  if (typeof chosen === 'number' && OPTION_LABELS[chosen]) {
    return `Option ${OPTION_LABELS[chosen]}`;
  }
  return String(chosen);
}

interface CustomQuizPageProps {
  quizId: string;
}

export function CustomQuizPage({ quizId }: CustomQuizPageProps) {
  const {
    authReady,
    user,
    signInWithGoogle,
    customQuizzes,
    customQuizzesLoaded,
    customQuizzesError,
    fetchCustomQuizById,
    questions,
    hasQuestionAccess,
    getSeriesForExam,
    openPackageModal,
    updateCustomQuiz,
    createCustomQuiz,
    openQuizBuilder,
    navigate,
    showToast,
  } = useApp();

  const [directFetchState, setDirectFetchState] = useState<{
    checkedQuizId: string | null;
    loading: boolean;
    error: string | null;
  }>({ checkedQuizId: null, loading: false, error: null });
  const [retryToken, setRetryToken] = useState(0);

  const quiz = useMemo(
    () => customQuizzes.find((item) => item.id === quizId),
    [customQuizzes, quizId]
  );

  // If the quiz isn't in the live list yet (e.g., direct page refresh or >100 quizzes), fetch it directly via getDoc
  useEffect(() => {
    if (!authReady || !user || quiz || !customQuizzesLoaded) return;
    let active = true;
    setDirectFetchState({ checkedQuizId: quizId, loading: true, error: null });
    void fetchCustomQuizById(quizId).then(({ error }) => {
      if (!active) return;
      setDirectFetchState({
        checkedQuizId: quizId,
        loading: false,
        error,
      });
    });
    return () => {
      active = false;
    };
  }, [authReady, user, quiz, quizId, customQuizzesLoaded, fetchCustomQuizById, retryToken]);

  const quizQuestions = useMemo(() => {
    if (!quiz) return [];
    const byId = new Map(questions.map((q) => [q.id, q]));
    return quiz.questionIds
      .map((id) => byId.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [quiz, questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'correct'>('all');
  const [hydratedQuizId, setHydratedQuizId] = useState<string | null>(null);
  const submittedRef = useRef(false);
  const dirtySaveTimeoutRef = useRef<number | null>(null);

  // Hydrate local runner state once per quiz load
  useEffect(() => {
    if (!quiz || hydratedQuizId === quiz.id) return;
    setAnswers(quiz.answers || {});
    setMarkedIds(quiz.markedIds || []);
    setQuestionTimes(quiz.questionTimes || {});
    setElapsedSeconds(quiz.elapsedSeconds || 0);
    setCurrentIndex(0);
    setReviewFilter('all');
    submittedRef.current = quiz.status === 'completed';
    setHydratedQuizId(quiz.id);
  }, [quiz, hydratedQuizId]);

  const totalDurationSeconds = (quiz?.durationMinutes || 10) * 60;
  const remainingSeconds = Math.max(0, totalDurationSeconds - elapsedSeconds);
  const currentQuestion = quizQuestions[currentIndex];

  const computeScoreMetrics = useCallback(
    (
      nextAnswers: Record<string, number | string>
    ): {
      score: number;
      maxScore: number;
      correctCount: number;
      incorrectCount: number;
      unansweredCount: number;
      accuracy: number;
    } => {
      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;
      let score = 0;
      let maxScore = 0;

      for (const q of quizQuestions) {
        const pos = getQuestionPositiveMarks(q);
        const neg = getQuestionNegativeMarks(q);
        maxScore += pos;
        const chosen = nextAnswers[q.id];
        if (q.isDropped) {
          correctCount += 1;
          score += pos;
        } else if (!isQuestionAnswered(chosen)) {
          unansweredCount += 1;
        } else if (isAnswerCorrect(q, chosen)) {
          correctCount += 1;
          score += pos;
        } else {
          incorrectCount += 1;
          score -= neg;
        }
      }

      const attempted = correctCount + incorrectCount;
      const accuracy = attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(1)) : 0;
      return {
        score: Number(score.toFixed(2)),
        maxScore: Math.max(1, maxScore),
        correctCount,
        incorrectCount,
        unansweredCount,
        accuracy,
      };
    },
    [quizQuestions]
  );

  const persistProgress = useCallback(
    async (
      status: 'in_progress' | 'completed',
      nextAnswers: Record<string, number | string>,
      nextMarked: string[],
      nextTimes: Record<string, number>,
      nextElapsed: number
    ) => {
      if (!quiz) return;
      const metrics = computeScoreMetrics(nextAnswers);
      await updateCustomQuiz(quiz.id, {
        status,
        answers: nextAnswers,
        markedIds: nextMarked,
        questionTimes: nextTimes,
        elapsedSeconds: nextElapsed,
        ...metrics,
      });
    },
    [computeScoreMetrics, quiz, updateCustomQuiz]
  );

  const scheduleAutoSave = useCallback(
    (
      nextAnswers: Record<string, number | string>,
      nextMarked: string[],
      nextTimes: Record<string, number>,
      nextElapsed: number
    ) => {
      if (!quiz || quiz.status === 'completed' || submittedRef.current) return;
      if (dirtySaveTimeoutRef.current !== null) {
        window.clearTimeout(dirtySaveTimeoutRef.current);
      }
      dirtySaveTimeoutRef.current = window.setTimeout(() => {
        void persistProgress('in_progress', nextAnswers, nextMarked, nextTimes, nextElapsed).catch(
          () => {
            // silent retry on next action/submit
          }
        );
      }, 1500);
    },
    [persistProgress, quiz]
  );

  useEffect(() => {
    return () => {
      if (dirtySaveTimeoutRef.current !== null) {
        window.clearTimeout(dirtySaveTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmitQuiz = useCallback(async () => {
    if (!quiz || submittedRef.current || quiz.status === 'completed') return;
    submittedRef.current = true;
    if (dirtySaveTimeoutRef.current !== null) {
      window.clearTimeout(dirtySaveTimeoutRef.current);
      dirtySaveTimeoutRef.current = null;
    }
    setIsSaving(true);
    try {
      await persistProgress('completed', answers, markedIds, questionTimes, elapsedSeconds);
      showToast('Quiz submitted and saved to your account.', 'success');
    } catch {
      submittedRef.current = false;
      showToast('Could not submit quiz. Please retry.', 'error');
    } finally {
      setIsSaving(false);
    }
  }, [answers, elapsedSeconds, markedIds, persistProgress, questionTimes, quiz, showToast]);

  // Countdown tick while quiz is in progress
  useEffect(() => {
    if (!quiz || quiz.status !== 'in_progress' || !user) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (currentQuestion) {
        setQuestionTimes((prev) => ({
          ...prev,
          [currentQuestion.id]: (prev[currentQuestion.id] || 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quiz, user, currentQuestion]);

  // Auto-submit on timeout
  useEffect(() => {
    if (
      quiz &&
      quiz.status === 'in_progress' &&
      elapsedSeconds >= totalDurationSeconds &&
      !submittedRef.current
    ) {
      void handleSubmitQuiz();
    }
  }, [elapsedSeconds, handleSubmitQuiz, quiz, totalDurationSeconds]);

  const handlePauseAndExit = async () => {
    if (!quiz || quiz.status === 'completed') {
      navigate({ view: 'performance', tab: 'history' });
      return;
    }
    if (dirtySaveTimeoutRef.current !== null) {
      window.clearTimeout(dirtySaveTimeoutRef.current);
      dirtySaveTimeoutRef.current = null;
    }
    setIsSaving(true);
    try {
      await persistProgress('in_progress', answers, markedIds, questionTimes, elapsedSeconds);
      showToast('Quiz progress saved to your account.', 'info');
      navigate({ view: 'performance', tab: 'history' });
    } catch {
      showToast('Failed to save progress right now.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRetakeMissed = async () => {
    if (!quiz) return;
    const missed = quizQuestions.filter((q) => {
      if (q.isDropped) return false;
      const chosen = quiz.answers?.[q.id];
      return !isQuestionAnswered(chosen) || !isAnswerCorrect(q, chosen);
    });
    if (missed.length === 0) return;

    const maxScore = missed.reduce((sum, q) => sum + getQuestionPositiveMarks(q), 0);
    const created = await createCustomQuiz({
      title: `Retake Missed: ${quiz.title}`.slice(0, 160),
      examId: quiz.examId,
      subject: quiz.subject,
      chapter: quiz.chapter,
      topic: quiz.topic,
      difficulty: quiz.difficulty,
      questionIds: missed.map((q) => q.id),
      durationMinutes: Math.max(5, Math.min(180, missed.length * 2)),
      maxScore,
    });
    if (created) {
      navigate({ view: 'custom-quiz', quizId: created.id });
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
        Loading your account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="fluent-card p-8 text-center space-y-4">
          <ShieldCheck className="w-8 h-8 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
          <h1 className="text-xl font-bold text-[#242424] dark:text-white">
            Sign in to open your custom quiz
          </h1>
          <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Custom timed quizzes and scores are stored privately inside your Google account.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In with Google</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'practice' })}
              className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Back to Question Bank
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (
    !quiz &&
    (!customQuizzesLoaded ||
      directFetchState.loading ||
      directFetchState.checkedQuizId !== quizId)
  ) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="fluent-card p-8 text-center space-y-3">
          <div className="w-6 h-6 mx-auto rounded-full border-2 border-[#0F6CBD] border-t-transparent animate-spin" />
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            Loading your custom quiz...
          </p>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            Syncing quiz questions and timer from your account.
          </p>
        </div>
      </div>
    );
  }

  if (!quiz) {
    const loadError = directFetchState.error || customQuizzesError;
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="fluent-card p-8 text-center space-y-4">
          <h1 className="text-lg font-bold text-[#242424] dark:text-white">
            {loadError ? 'Unable to load custom quiz' : 'Custom quiz not found'}
          </h1>
          <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            {loadError
              ? 'We hit a connection or permission error while loading this quiz from your account. Please retry.'
              : 'This quiz may still be syncing or may have been deleted from your account.'}
          </p>
          {loadError && (
            <p className="text-[11px] font-mono text-[#C50F1F] dark:text-[#F1707B] break-words">
              {loadError}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setRetryToken((prev) => prev + 1)}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={() => openQuizBuilder()}
              className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Build New Timed Quiz
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'quizzes' })}
              className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Custom Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ================= COMPLETED REVIEW MODE =================
  if (quiz.status === 'completed') {
    const missedCount = quiz.incorrectCount + quiz.unansweredCount;
    const avgSec =
      quizQuestions.length > 0 ? Math.round(quiz.elapsedSeconds / quizQuestions.length) : 0;

    const filteredReview = quizQuestions.filter((q) => {
      const chosen = quiz.answers?.[q.id];
      const answered = isQuestionAnswered(chosen);
      const correct = isAnswerCorrect(q, chosen);
      if (reviewFilter === 'correct') return correct;
      if (reviewFilter === 'wrong') return answered && !correct;
      if (reviewFilter === 'skipped') return !answered && !q.isDropped;
      return true;
    });

    return (
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate({ view: 'performance', tab: 'history' })}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0F6CBD] dark:text-[#479EF5] hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Performance</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-[#242424] dark:text-white">
              {quiz.title}
            </h1>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-1">
              {quiz.subject} · {quiz.chapter} · {quizQuestions.length} Questions · {quiz.durationMinutes} min limit
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {missedCount > 0 && (
              <button
                type="button"
                onClick={() => void handleRetakeMissed()}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake {missedCount} Missed</span>
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                openQuizBuilder({
                  examId: quiz.examId === 'all' ? undefined : quiz.examId,
                  subject: quiz.subject === 'All' ? undefined : quiz.subject,
                  chapter: quiz.chapter === 'All' ? undefined : quiz.chapter,
                })
              }
              className="fluent-btn-secondary h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              New Custom Quiz
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <section className="fluent-card grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
          <div className="p-4">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Score</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
              {quiz.score}/{quiz.maxScore}
            </p>
          </div>
          <div className="p-4">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Accuracy</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
              {quiz.accuracy}%
            </p>
          </div>
          <div className="p-4">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Breakdown</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#242424] dark:text-white pt-1.5">
              <span className="text-[#107C10] dark:text-[#54B054]">{quiz.correctCount}✓</span>
              {' · '}
              <span className="text-[#C50F1F] dark:text-[#F1707B]">{quiz.incorrectCount}✗</span>
              {' · '}
              <span className="text-[#BC4B09] dark:text-[#F4A261]">{quiz.unansweredCount}–</span>
            </p>
          </div>
          <div className="p-4">
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Time Taken</p>
            <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
              {formatTimer(quiz.elapsedSeconds)}
            </p>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
              {avgSec}s avg / Q
            </p>
          </div>
        </section>

        {/* Visual Quiz Summary Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 fluent-card p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Response Split
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Breakdown of correct, incorrect, and skipped questions.
              </p>
            </div>
            <ResponseSplitDonut
              correct={quiz.correctCount}
              incorrect={quiz.incorrectCount}
              unanswered={quiz.unansweredCount}
              height={200}
            />
          </div>

          <div className="lg:col-span-8 fluent-card p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Cumulative Score Progression
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                See how your score moved from Q1 to Q{quizQuestions.length}.
              </p>
            </div>
            <CumulativeScoreAreaChart
              data={buildCumulativeScoreCurve(quizQuestions, quiz.answers || {})}
              height={230}
            />
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All', count: quizQuestions.length },
              { id: 'wrong', label: 'Wrong', count: quiz.incorrectCount },
              { id: 'skipped', label: 'Skipped', count: quiz.unansweredCount },
              { id: 'correct', label: 'Correct', count: quiz.correctCount },
            ] as const
          ).map((f) => {
            const active = reviewFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setReviewFilter(f.id)}
                className={`h-8 px-3 rounded border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#90C5F8] font-semibold'
                    : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#424242] dark:text-[#D6D6D6]'
                }`}
              >
                {f.label} <span className="font-mono tabular-nums ml-1">({f.count})</span>
              </button>
            );
          })}
        </div>

        {/* Question Review Cards */}
        <div className="space-y-4">
          {filteredReview.map((q) => {
            const idx = quizQuestions.findIndex((item) => item.id === q.id);
            const chosen = quiz.answers?.[q.id];
            const answered = isQuestionAnswered(chosen);
            const correct = isAnswerCorrect(q, chosen);
            const canViewSolution = hasQuestionAccess(q);
            const matchedNote = findChapterNoteForQuestion(q);

            return (
              <article key={q.id} className="fluent-card p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 text-[#616161] dark:text-[#ADADAD]">
                    <span className="font-mono font-semibold text-[#242424] dark:text-white tabular-nums">
                      Q{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#242424] dark:text-white">{q.chapter}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.difficulty}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      correct
                        ? 'text-[#107C10] dark:text-[#54B054]'
                        : answered
                        ? 'text-[#C50F1F] dark:text-[#F1707B]'
                        : 'text-[#BC4B09] dark:text-[#F4A261]'
                    }`}
                  >
                    {correct ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct</span>
                      </>
                    ) : answered ? (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Incorrect</span>
                      </>
                    ) : (
                      <span>Skipped</span>
                    )}
                  </span>
                </div>

                <div className="text-sm text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-3.5 py-2.5">
                    <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Your Answer</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-mono font-semibold text-[#242424] dark:text-white">
                      {formatUserAnswer(q, chosen)}
                    </p>
                  </div>
                  <div className="rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-3.5 py-2.5">
                    <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Official Answer Key</p>
                    {canViewSolution ? (
                      <p className="mt-0.5 text-xs sm:text-sm font-mono font-semibold text-[#107C10] dark:text-[#54B054]">
                        {formatOfficialAnswerKey(q)}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#0F6CBD] dark:text-[#479EF5]">
                        Series unlock required
                      </p>
                    )}
                  </div>
                </div>

                {canViewSolution ? (
                  <div className="p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                    <p className="text-xs font-semibold text-[#242424] dark:text-white">
                      Step-by-Step Solution
                    </p>
                    <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                      <MathText text={q.explanation} />
                    </div>
                    {q.explanationImageUrl && (
                      <div className="mt-2.5 rounded border border-[#E0E0E0] bg-white p-2 flex justify-center overflow-x-auto">
                        <img
                          src={q.explanationImageUrl}
                          alt={`Solution diagram for ${q.chapter}`}
                          loading="lazy"
                          className="max-h-[220px] w-auto max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openPackageModal({ series: getSeriesForExam(q.examId) })}
                    className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                    <span>Unlock Series Solution</span>
                  </button>
                )}

                {matchedNote && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          view: 'notes',
                          subject: matchedNote.subject,
                          slug: matchedNote.slug,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Review Notes: {matchedNote.title}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= LIVE TIMED QUIZ RUNNER =================
  const selected = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isMarked = currentQuestion ? markedIds.includes(currentQuestion.id) : false;
  const isNumerical = currentQuestion?.questionType === 'numerical';
  const isMulti = currentQuestion?.questionType === 'multi_mcq';
  const answeredCount = quizQuestions.filter((q) => isQuestionAnswered(answers[q.id])).length;
  const isLowTime = remainingSeconds <= 120;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] dark:bg-[#141414]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-white dark:bg-[#202020] border-b border-[#E0E0E0] dark:border-[#383838] px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-sm font-bold text-[#242424] dark:text-white truncate">
            {quiz.title}
          </h1>
          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
            {answeredCount}/{quizQuestions.length} Answered
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded border font-mono tabular-nums text-xs font-bold ${
              isLowTime
                ? 'border-[#C50F1F] bg-[#FDF3F4] dark:bg-[#3B181C] text-[#C50F1F] dark:text-[#F1707B]'
                : 'border-[#D1D1D1] dark:border-[#424242] bg-[#FAFAFA] dark:bg-[#292929] text-[#242424] dark:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimer(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handlePauseAndExit()}
            className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <PauseCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save &amp; Exit</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handleSubmitQuiz()}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Saving...' : 'Submit Quiz'}</span>
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start">
        {/* Question Card */}
        {currentQuestion ? (
          <main className="fluent-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E0E0E0] dark:border-[#383838]">
              <div className="text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-mono font-bold text-[#242424] dark:text-white tabular-nums">
                  Question {currentIndex + 1} of {quizQuestions.length}
                </span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{currentQuestion.subject}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{currentQuestion.chapter}</span>
              </div>
              <span className="text-xs font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                +{getQuestionPositiveMarks(currentQuestion)} / -{getQuestionNegativeMarks(currentQuestion)}
              </span>
            </div>

            <div className="text-sm sm:text-[15px] text-[#242424] dark:text-white leading-relaxed">
              <MathText text={currentQuestion.prompt} />
            </div>

            <QuestionMedia question={currentQuestion} />

            {isNumerical ? (
              <div className="max-w-xs space-y-1.5">
                <label
                  htmlFor="custom-quiz-num-input"
                  className="block text-xs font-medium text-[#616161] dark:text-[#ADADAD]"
                >
                  Enter Numerical Answer
                </label>
                <input
                  id="custom-quiz-num-input"
                  type="text"
                  inputMode="decimal"
                  value={typeof selected === 'string' ? selected : ''}
                  onChange={(e) => {
                    const nextAnswers = { ...answers, [currentQuestion.id]: e.target.value };
                    setAnswers(nextAnswers);
                    scheduleAutoSave(nextAnswers, markedIds, questionTimes, elapsedSeconds);
                  }}
                  placeholder="Type numeric value"
                  className="fluent-input w-full h-10 px-3 text-sm font-mono tabular-nums"
                />
              </div>
            ) : (
              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, oIdx) => {
                  const chosen = isOptionUserSelected(currentQuestion, selected, oIdx);
                  const optImg = currentQuestion.optionImages?.[oIdx];
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => {
                        let nextAnswers: Record<string, number | string>;
                        if (isMulti) {
                          const cur = parseMultiSelection(selected);
                          const updated = cur.includes(oIdx)
                            ? cur.filter((i) => i !== oIdx)
                            : [...cur, oIdx];
                          const ser = serializeMultiSelection(updated);
                          nextAnswers = { ...answers };
                          if (ser === undefined) delete nextAnswers[currentQuestion.id];
                          else nextAnswers[currentQuestion.id] = ser;
                        } else {
                          nextAnswers = { ...answers, [currentQuestion.id]: oIdx };
                        }
                        setAnswers(nextAnswers);
                        scheduleAutoSave(nextAnswers, markedIds, questionTimes, elapsedSeconds);
                      }}
                      className={`w-full text-left px-4 py-3 rounded border text-xs sm:text-sm transition-colors flex items-start gap-3 cursor-pointer ${
                        chosen
                          ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#90C5F8] font-medium'
                          : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#242424] dark:text-[#E5E5E5] hover:border-[#0F6CBD]'
                      }`}
                    >
                      <span className="font-mono font-bold text-xs mt-0.5 shrink-0">
                        {OPTION_LABELS[oIdx]}.
                      </span>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        {opt && <MathText text={opt} />}
                        {optImg && (
                          <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                            <img
                              src={optImg}
                              alt={`Option ${OPTION_LABELS[oIdx]}`}
                              className="max-h-[130px] w-auto object-contain"
                            />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Footer Controls */}
            <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextMarked = isMarked
                      ? markedIds.filter((id) => id !== currentQuestion.id)
                      : [...markedIds, currentQuestion.id];
                    setMarkedIds(nextMarked);
                    scheduleAutoSave(answers, nextMarked, questionTimes, elapsedSeconds);
                  }}
                  className={`h-8 px-3 rounded border text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    isMarked
                      ? 'border-[#68459B] bg-[#68459B]/10 text-[#68459B] dark:text-[#C5B0E8] font-semibold'
                      : 'border-[#D1D1D1] dark:border-[#424242] text-[#424242] dark:text-[#D6D6D6]'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{isMarked ? 'Marked' : 'Mark for Review'}</span>
                </button>

                {isQuestionAnswered(selected) && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextAnswers = { ...answers };
                      delete nextAnswers[currentQuestion.id];
                      setAnswers(nextAnswers);
                      scheduleAutoSave(nextAnswers, markedIds, questionTimes, elapsedSeconds);
                    }}
                    className="fluent-btn-secondary h-8 px-3 text-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Clear Response
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="fluent-btn-secondary inline-flex items-center gap-1 h-8 px-3 text-xs disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={currentIndex >= quizQuestions.length - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(quizQuestions.length - 1, i + 1))
                  }
                  className="fluent-btn-primary inline-flex items-center gap-1 h-8 px-3 text-xs disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </main>
        ) : (
          <div className="fluent-card p-8 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
            Questions for this quiz are unavailable right now.
          </div>
        )}

        {/* Question Palette */}
        <aside className="fluent-card p-4 space-y-4">
          <div>
            <h2 className="text-xs font-semibold text-[#242424] dark:text-white">
              Question Palette
            </h2>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] mt-0.5 tabular-nums">
              {answeredCount} answered · {markedIds.length} marked
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {quizQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAns = isQuestionAnswered(answers[q.id]);
              const isMrk = markedIds.includes(q.id);
              let cls =
                'border-[#D1D1D1] dark:border-[#424242] bg-[#F5F5F5] dark:bg-[#2A2A2A] text-[#242424] dark:text-[#E5E5E5]';
              if (isMrk) {
                cls = 'border-[#68459B] bg-[#68459B] text-white';
              } else if (isAns) {
                cls = 'border-[#107C10] bg-[#107C10] text-white';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 rounded border text-xs font-mono tabular-nums font-semibold cursor-pointer ${cls} ${
                    isCurrent ? 'ring-2 ring-[#0F6CBD] ring-offset-1 dark:ring-offset-[#202020]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#E0E0E0] dark:border-[#383838] grid grid-cols-2 gap-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#107C10]" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#68459B]" />
              <span>Marked</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E0E0E0] dark:bg-[#424242]" />
              <span>Unanswered</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
