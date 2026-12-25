import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  LogIn,
  Moon,
  PauseCircle,
  Send,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  computeTestMaxScore,
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  getQuestionsForTest,
  isAnswerCorrect,
  isQuestionAnswered,
  parseMultiSelection,
  serializeMultiSelection,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import { trackAnalyticsEvent } from '../utils/analytics';
import type { TestAttempt } from '../types/exam';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

type NtaQuestionStatus =
  | 'notVisited'
  | 'notAnswered'
  | 'answered'
  | 'marked'
  | 'answeredMarked';

function NtaStatusGlyph({
  status,
  label,
  size = 'md',
}: {
  status: NtaQuestionStatus;
  label: number | string;
  size?: 'sm' | 'md';
}) {
  const dims = size === 'sm' ? 'w-7 h-7 text-[11px]' : 'w-10 h-9 text-xs';
  const badgeDims = size === 'sm' ? 'w-3 h-3 -bottom-0.5 -right-0.5' : 'w-3.5 h-3.5 -bottom-0.5 -right-0.5';

  if (status === 'answered') {
    return (
      <span
        className={`${dims} inline-flex items-center justify-center font-mono tabular-nums font-bold text-white bg-[#3A9D23] [clip-path:polygon(22%_0,78%_0,100%_28%,100%_100%,0_100%,0_28%)] shadow-2xs shrink-0`}
      >
        {label}
      </span>
    );
  }
  if (status === 'notAnswered') {
    return (
      <span
        className={`${dims} inline-flex items-center justify-center font-mono tabular-nums font-bold text-white bg-[#E04E2A] [clip-path:polygon(0_0,100%_0,100%_72%,78%_100%,22%_100%,0_72%)] shadow-2xs shrink-0`}
      >
        {label}
      </span>
    );
  }
  if (status === 'marked') {
    return (
      <span
        className={`${dims} inline-flex items-center justify-center font-mono tabular-nums font-bold text-white bg-[#68459B] rounded-full shadow-2xs shrink-0`}
      >
        {label}
      </span>
    );
  }
  if (status === 'answeredMarked') {
    return (
      <span className="relative inline-flex items-center justify-center shrink-0">
        <span
          className={`${dims} inline-flex items-center justify-center font-mono tabular-nums font-bold text-white bg-[#68459B] rounded-full shadow-2xs`}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`absolute ${badgeDims} rounded-full bg-[#3A9D23] border border-white dark:border-[#1E1E1E] flex items-center justify-center text-white`}
        >
          <Check className="w-2 h-2 stroke-[3.5]" />
        </span>
      </span>
    );
  }
  return (
    <span
      className={`${dims} inline-flex items-center justify-center font-mono tabular-nums font-semibold text-[#242424] dark:text-[#E5E5E5] bg-[#EAECEF] dark:bg-[#333333] border border-[#B8C0C8] dark:border-[#525252] rounded-[4px] shrink-0`}
    >
      {label}
    </span>
  );
}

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
    authReady,
    tests,
    questions,
    attempts,
    user,
    signInWithGoogle,
    theme,
    toggleTheme,
    navigate,
    saveOrUpdateAttempt,
    hasTestAccess,
    getSeriesForTest,
    openPackageModal,
    showToast,
  } = useApp();

  const test = tests.find((t) => t.id === testId);
  const canAttempt = test ? hasTestAccess(test) : false;
  const requiredSeries = test ? getSeriesForTest(test) : undefined;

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
  const [paletteScope, setPaletteScope] = useState<'section' | 'all'>('section');
  const [paletteFilter, setPaletteFilter] = useState<
    'all' | 'answered' | 'notAnswered' | 'marked' | 'answeredMarked' | 'notVisited'
  >('all');
  const needsCoverScreen = Boolean(test && !resumedAttempt);
  const [hasStarted, setHasStarted] = useState<boolean>(() => !needsCoverScreen);
  const [instructionsAck, setInstructionsAck] = useState(false);
  const [candidateName, setCandidateName] = useState<string>(() => user?.displayName || '');
  const [rollNumber, setRollNumber] = useState<string>('');

  useEffect(() => {
    setHasStarted(Boolean(resumedAttempt));
    setInstructionsAck(false);
  }, [testId, resumedAttempt]);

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
      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;
      let totalScore = 0;

      for (const q of testQuestions) {
        const chosen = answers[q.id];
        const qPos = getQuestionPositiveMarks(q, test);
        const qNeg = getQuestionNegativeMarks(q, test);
        if (q.isDropped) {
          correctCount += 1;
          totalScore += qPos;
        } else if (!isQuestionAnswered(chosen)) {
          unansweredCount += 1;
        } else if (isAnswerCorrect(q, chosen)) {
          correctCount += 1;
          totalScore += qPos;
        } else {
          incorrectCount += 1;
          totalScore -= qNeg;
        }
      }

      const rawScore = Number(totalScore.toFixed(2));
      const maxScore = computeTestMaxScore(testQuestions, test);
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
      trackAnalyticsEvent('test_completed', {
        test_id: saved.testId,
        test_title: saved.testTitle,
        exam_id: saved.examId,
        test_type: saved.testType,
        score: saved.score,
        max_score: saved.maxScore,
        accuracy: saved.accuracy,
        elapsed_seconds: saved.elapsedSeconds,
      });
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
      showToast('Progress saved. Resume anytime from Performance.', 'info');
      navigate({ view: 'performance', tab: 'history' });
    } catch {
      showToast('Could not save progress.', 'error');
    } finally {
      setIsSaving(false);
    }
  }, [computeAttemptPayload, saveOrUpdateAttempt, navigate, showToast]);

  useEffect(() => {
    if (!test || testQuestions.length === 0 || !hasStarted || !canAttempt) return;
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
  }, [test, testQuestions.length, hasStarted, canAttempt, totalDurationSeconds, currentQuestion, handleSubmitTest]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitModalOpen || !currentQuestion || !hasStarted || !canAttempt) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (currentQuestion.questionType !== 'numerical' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion.questionType === 'multi_mcq') {
          setAnswers((prev) => {
            const currentList = parseMultiSelection(prev[currentQuestion.id]);
            const nextList = currentList.includes(idx)
              ? currentList.filter((v) => v !== idx)
              : [...currentList, idx];
            const serialized = serializeMultiSelection(nextList);
            if (!serialized) {
              const next = { ...prev };
              delete next[currentQuestion.id];
              return next;
            }
            return { ...prev, [currentQuestion.id]: serialized };
          });
        } else {
          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
        }
      } else if (e.key === 'ArrowRight' && currentIndex < testQuestions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitModalOpen, currentQuestion, hasStarted, canAttempt, currentIndex, testQuestions.length]);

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

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] dark:bg-[#141414] p-6 text-sm text-[#616161] dark:text-[#ADADAD]">
        Loading your account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] dark:bg-[#141414] p-4 sm:p-6">
        <div className="fluent-card max-w-md w-full p-6 sm:p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-lg bg-[#EBF3FC] dark:bg-[#0E2A47] border border-[#B4D6FA] dark:border-[#1E4B7A] flex items-center justify-center text-[#0F6CBD] dark:text-[#479EF5] mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
              Account Sign-In Required
            </p>
            <h1 className="mt-1 text-lg font-bold text-[#242424] dark:text-white leading-snug">
              {test.title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
              Sign in with Google before starting this test so your answers, timer, scorecard, and mistake history save directly to your account.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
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
              onClick={() => navigate({ view: test.type === 'pyq' ? 'pyqs' : 'mock-tests' })}
              className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Back to Papers
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!canAttempt) {
    const seriesPrice = requiredSeries?.price ?? 299;
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] dark:bg-[#141414] p-4 sm:p-6">
        <div className="fluent-card max-w-lg w-full p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#EBF3FC] dark:bg-[#0E2A47] border border-[#B4D6FA] dark:border-[#1E4B7A] flex items-center justify-center text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                Test Series Purchase Required
              </p>
              <h1 className="mt-1 text-lg font-bold text-[#242424] dark:text-white leading-snug">
                {test.title}
              </h1>
              <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                Mock tests and PYQ papers can only be attempted after purchasing the corresponding Test Series.
              </p>
            </div>
          </div>

          {requiredSeries && (
            <div className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] p-4 space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#242424] dark:text-white">
                    {requiredSeries.title}
                  </p>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums mt-0.5">
                    {requiredSeries.totalTests} tests · 1-year CBT access
                  </p>
                </div>
                <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white shrink-0">
                  ₹{seriesPrice.toLocaleString()}
                </span>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-[#E0E0E0] dark:border-[#333333]">
                {requiredSeries.highlights.slice(0, 4).map((h) => (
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
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate({ view: 'mock-tests' })}
                className="fluent-btn-secondary px-3.5 py-2 text-xs cursor-pointer"
              >
                Back to Tests
              </button>
              <button
                type="button"
                onClick={() => navigate({ view: 'test-series' })}
                className="fluent-btn-secondary px-3.5 py-2 text-xs cursor-pointer"
              >
                Browse All Plans
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openPackageModal({ test })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Buy Package to Unlock</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    const todayFormatted = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const isPyq = test.type === 'pyq';
    const isJeeAdv = test.examId === 'jee-advanced';
    const isBitsat = test.examId === 'bitsat';
    const maxMarks = computeTestMaxScore(testQuestions, test);

    const formatMarkingPair = (posList: number[], negList: number[]) => {
      const uniquePos = Array.from(new Set(posList)).sort((a, b) => a - b);
      const uniqueNeg = Array.from(new Set(negList)).sort((a, b) => a - b);
      const posStr =
        uniquePos.length === 1 ? `+${uniquePos[0]}` : `+${uniquePos[0]}..+${uniquePos[uniquePos.length - 1]}`;
      if (uniqueNeg.length === 1 && uniqueNeg[0] === 0) {
        return `${posStr} correct, 0 wrong (no negative)`;
      }
      const negStr =
        uniqueNeg.length === 1
          ? `−${uniqueNeg[0]}`
          : `−${uniqueNeg[0]}..−${uniqueNeg[uniqueNeg.length - 1]}`;
      return `${posStr} correct, ${negStr} wrong, 0 unattempted`;
    };

    type SubjectRow = {
      subject: string;
      firstNum: number;
      lastNum: number;
      totalCount: number;
      mcqCount: number;
      multiMcqCount: number;
      numericalCount: number;
      marks: number;
      mcqPos: number[];
      mcqNeg: number[];
      multiPos: number[];
      multiNeg: number[];
      numPos: number[];
      numNeg: number[];
    };

    const subjectRowMap = new Map<string, SubjectRow>();
    const subjectOrder: string[] = [];

    testQuestions.forEach((q, idx) => {
      const subName = q.subject || q.section || 'General';
      let row = subjectRowMap.get(subName);
      if (!row) {
        row = {
          subject: subName,
          firstNum: idx + 1,
          lastNum: idx + 1,
          totalCount: 0,
          mcqCount: 0,
          multiMcqCount: 0,
          numericalCount: 0,
          marks: 0,
          mcqPos: [],
          mcqNeg: [],
          multiPos: [],
          multiNeg: [],
          numPos: [],
          numNeg: [],
        };
        subjectRowMap.set(subName, row);
        subjectOrder.push(subName);
      }
      row.lastNum = idx + 1;
      row.totalCount += 1;
      const qPos = getQuestionPositiveMarks(q, test);
      const qNeg = getQuestionNegativeMarks(q, test);
      row.marks += qPos;

      if (q.questionType === 'numerical') {
        row.numericalCount += 1;
        row.numPos.push(qPos);
        row.numNeg.push(qNeg);
      } else if (q.questionType === 'multi_mcq') {
        row.multiMcqCount += 1;
        row.multiPos.push(qPos);
        row.multiNeg.push(qNeg);
      } else {
        row.mcqCount += 1;
        row.mcqPos.push(qPos);
        row.mcqNeg.push(qNeg);
      }
    });

    const subjectRows = subjectOrder.map((name) => subjectRowMap.get(name)!);
    const totalMcq = subjectRows.reduce((s, r) => s + r.mcqCount, 0);
    const totalMultiMcq = subjectRows.reduce((s, r) => s + r.multiMcqCount, 0);
    const totalNumerical = subjectRows.reduce((s, r) => s + r.numericalCount, 0);
    const allMcqPos = subjectRows.flatMap((r) => r.mcqPos);
    const allMcqNeg = subjectRows.flatMap((r) => r.mcqNeg);
    const allMultiPos = subjectRows.flatMap((r) => r.multiPos);
    const allMultiNeg = subjectRows.flatMap((r) => r.multiNeg);
    const allNumPos = subjectRows.flatMap((r) => r.numPos);
    const allNumNeg = subjectRows.flatMap((r) => r.numNeg);

    const hours = Math.floor(test.durationMinutes / 60);
    const remMins = test.durationMinutes % 60;
    const durationHuman =
      hours > 0
        ? remMins === 0
          ? `${test.durationMinutes} min (${hours} ${hours === 1 ? 'Hour' : 'Hours'})`
          : `${test.durationMinutes} min (${hours}h ${remMins}m)`
        : `${test.durationMinutes} min`;

    const startCtaLabel =
      hours > 0 && remMins === 0
        ? `Start ${hours}-Hour CBT Test`
        : `Start ${test.durationMinutes}-Min CBT Test`;

    const hasPrintableMockPaper = Boolean(test.questionIds && test.questionIds.length > 0);
    const exitTarget = isPyq ? ({ view: 'pyqs' } as const) : ({ view: 'mock-tests' } as const);

    return (
      <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#141414] text-[#242424] dark:text-white py-6 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto fluent-card p-6 sm:p-8 space-y-6 border-t-4 border-t-[#0F6CBD] dark:border-t-[#479EF5]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#383838] pb-4">
            <div>
              <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                {isPyq
                  ? `Cover Page · Official Previous Year Paper${test.year ? ` (${test.year})` : ''} · General Instructions`
                  : `Cover Page · General Instructions (${
                      isBitsat ? 'BITSAT CBT Pattern' : isJeeAdv ? 'JEE Advanced Pattern' : 'NTA Pattern'
                    })`}
              </p>
              <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
                {test.title}
              </h1>
              <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD] tabular-nums">
                Date: {todayFormatted} · Duration: {durationHuman} · Maximum Marks: {maxMarks} · Total Questions: {testQuestions.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(exitTarget)}
              className="fluent-btn-secondary h-9 px-3 text-xs shrink-0 cursor-pointer"
            >
              Exit
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <div>
              <label htmlFor="cbt-name" className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD]">
                Candidate Name
              </label>
              <input
                id="cbt-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Enter your name"
                className="fluent-input mt-1 w-full h-9 px-3 text-xs"
              />
            </div>
            <div>
              <label htmlFor="cbt-roll" className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD]">
                Roll No.
              </label>
              <input
                id="cbt-roll"
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="Optional Roll No."
                className="fluent-input mt-1 w-full h-9 px-3 text-xs font-mono"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded border border-[#E0E0E0] dark:border-[#383838]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F0F0F0] dark:bg-[#242424] border-b border-[#E0E0E0] dark:border-[#383838]">
                  <th className="px-3 py-2 font-semibold">Subject</th>
                  {totalMcq > 0 && <th className="px-3 py-2 font-semibold">Single-Choice MCQs</th>}
                  {totalMultiMcq > 0 && <th className="px-3 py-2 font-semibold">Multiple-Correct MCQs</th>}
                  {totalNumerical > 0 && <th className="px-3 py-2 font-semibold">Numerical Value</th>}
                  <th className="px-3 py-2 font-semibold text-right">Questions</th>
                  <th className="px-3 py-2 font-semibold text-right">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333] text-[#424242] dark:text-[#D6D6D6]">
                {subjectRows.map((row) => (
                  <tr key={row.subject}>
                    <td className="px-3 py-2 font-semibold text-[#242424] dark:text-white whitespace-nowrap">
                      {row.subject}{' '}
                      <span className="font-mono font-normal text-[#616161] dark:text-[#ADADAD] tabular-nums">
                        (Q{row.firstNum}–{row.lastNum})
                      </span>
                    </td>
                    {totalMcq > 0 && (
                      <td className="px-3 py-2 tabular-nums">
                        {row.mcqCount > 0
                          ? `${row.mcqCount} Qs · ${formatMarkingPair(row.mcqPos, row.mcqNeg)}`
                          : '—'}
                      </td>
                    )}
                    {totalMultiMcq > 0 && (
                      <td className="px-3 py-2 tabular-nums">
                        {row.multiMcqCount > 0
                          ? `${row.multiMcqCount} Qs · ${formatMarkingPair(row.multiPos, row.multiNeg)}`
                          : '—'}
                      </td>
                    )}
                    {totalNumerical > 0 && (
                      <td className="px-3 py-2 tabular-nums">
                        {row.numericalCount > 0
                          ? `${row.numericalCount} Qs · ${formatMarkingPair(row.numPos, row.numNeg)}`
                          : '—'}
                      </td>
                    )}
                    <td className="px-3 py-2 font-mono tabular-nums text-right">
                      {row.totalCount}
                    </td>
                    <td className="px-3 py-2 font-mono tabular-nums text-right">
                      {row.marks}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] font-bold text-[#242424] dark:text-white">
                  <td className="px-3 py-2">Total</td>
                  {totalMcq > 0 && (
                    <td className="px-3 py-2 tabular-nums">{totalMcq} Single-Correct MCQs</td>
                  )}
                  {totalMultiMcq > 0 && (
                    <td className="px-3 py-2 tabular-nums">{totalMultiMcq} Multiple-Correct MCQs</td>
                  )}
                  {totalNumerical > 0 && (
                    <td className="px-3 py-2 tabular-nums">{totalNumerical} Numericals</td>
                  )}
                  <td className="px-3 py-2 font-mono tabular-nums text-right">
                    {testQuestions.length}
                  </td>
                  <td className="px-3 py-2 font-mono tabular-nums text-right">{maxMarks}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-2 text-xs text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
            <p className="font-semibold text-[#242424] dark:text-white">General Instructions:</p>
            <ul className="list-disc pl-5 space-y-1">
              {totalMcq > 0 && (
                <li>
                  Single-Choice MCQs ({totalMcq} questions): Choose one correct option ({formatMarkingPair(allMcqPos, allMcqNeg)}).
                </li>
              )}
              {totalMultiMcq > 0 && (
                <li>
                  Multiple-Correct MCQs ({totalMultiMcq} questions): Select one or more correct options ({formatMarkingPair(allMultiPos, allMultiNeg)}).
                </li>
              )}
              {totalNumerical > 0 && (
                <li>
                  Numerical Value Questions ({totalNumerical} questions): Enter integer or decimal values without units ({formatMarkingPair(allNumPos, allNumNeg)}).
                </li>
              )}
              <li>
                Subjects are arranged in order: {subjectOrder.join(', ')}. The {test.durationMinutes}-minute countdown begins when you click {startCtaLabel}.
              </li>
              <li>
                You can mark questions for review, switch between subjects at any time using the section bar, or pause and resume later from your Dashboard.
              </li>
            </ul>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#242424] dark:text-[#E5E5E5] cursor-pointer">
            <input
              type="checkbox"
              checked={instructionsAck}
              onChange={(e) => setInstructionsAck(e.target.checked)}
              className="mt-0.5 rounded border-[#8A8A8A]"
            />
            <span>
              I have read and understood the {isBitsat ? 'BITSAT' : isJeeAdv ? 'JEE Advanced' : 'NTA'} marking scheme and general instructions.
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E0E0E0] dark:border-[#383838]">
            {hasPrintableMockPaper ? (
              <button
                type="button"
                onClick={() => navigate({ view: 'mock-paper', testId: test.id })}
                className="fluent-btn-secondary h-10 px-4 text-xs cursor-pointer"
              >
                View Full Question Paper &amp; Print
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate(exitTarget)}
                className="fluent-btn-secondary h-10 px-4 text-xs cursor-pointer"
              >
                Back to {isPyq ? 'PYQ Papers' : 'Mock Tests'}
              </button>
            )}

            <button
              type="button"
              disabled={!instructionsAck}
              onClick={() => {
                trackAnalyticsEvent('test_started', {
                  test_id: test.id,
                  test_title: test.title,
                  exam_id: test.examId,
                  test_type: test.type,
                  duration_minutes: test.durationMinutes,
                });
                setHasStarted(true);
              }}
              className="fluent-btn-primary h-10 px-5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {startCtaLabel}
            </button>
          </div>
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
          <img
            src="/assets/aistudio/famral_b297effa.webp"
            alt="Famral Practice logo"
            width={26}
            height={26}
            className="w-6.5 h-6.5 rounded object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-[#242424] dark:text-white truncate">
              {test.title}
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
          <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <span className="font-mono tabular-nums font-bold text-[#242424] dark:text-white">
                  Question {currentIndex + 1} of {testQuestions.length}
                </span>
                <span className="text-[#D1D1D1] dark:text-[#474747]">|</span>
                <span className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                  {currentQuestion.section}
                  {currentQuestion.questionFormatLabel
                    ? ` · ${currentQuestion.questionFormatLabel}`
                    : ''}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                {(() => {
                  const qPos = getQuestionPositiveMarks(currentQuestion, test);
                  const qNeg = getQuestionNegativeMarks(currentQuestion, test);
                  return (
                    <>
                      <span className="text-[#107C10] dark:text-[#54B054]">+{qPos}</span>
                      <span
                        className={
                          qNeg === 0
                            ? 'text-[#616161] dark:text-[#ADADAD]'
                            : 'text-[#C50F1F] dark:text-[#F1707B]'
                        }
                      >
                        {qNeg === 0 ? '0' : `-${qNeg}`}
                      </span>
                    </>
                  );
                })()}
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
          </div>

          <div className="flex-1 p-6">
            <div className="text-base font-medium text-[#242424] dark:text-white leading-relaxed">
              <MathText text={currentQuestion.prompt} />
            </div>

            <QuestionMedia question={currentQuestion} />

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
                  Enter only the numeric value without units (e.g., 1.73 or 2520).
                </p>
              </div>
            ) : currentQuestion.questionType === 'multi_mcq' ? (
              <div className="mt-6 space-y-2.5" role="group" aria-label="Multiple correct answer options">
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  Select one or more correct options.
                </p>
                <div
                  className={
                    currentQuestion.optionImages &&
                    currentQuestion.optionImages.filter(Boolean).length >= 2
                      ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                      : 'space-y-2.5'
                  }
                >
                  {currentQuestion.options.map((opt, oIdx) => {
                    const selectedIndices = parseMultiSelection(currentSelected);
                    const selected = selectedIndices.includes(oIdx);
                    const optImg = currentQuestion.optionImages?.[oIdx];
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        role="checkbox"
                        aria-checked={selected}
                        onClick={() =>
                          setAnswers((prev) => {
                            const cur = parseMultiSelection(prev[currentQuestion.id]);
                            const nextList = cur.includes(oIdx)
                              ? cur.filter((v) => v !== oIdx)
                              : [...cur, oIdx];
                            const serialized = serializeMultiSelection(nextList);
                            if (!serialized) {
                              const next = { ...prev };
                              delete next[currentQuestion.id];
                              return next;
                            }
                            return { ...prev, [currentQuestion.id]: serialized };
                          })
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
                          {selected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : OPTION_LABELS[oIdx]}
                        </span>
                        <div className="flex-1 min-w-0 leading-relaxed space-y-2">
                          {opt ? (
                            <div>
                              <span className="font-mono text-xs font-semibold mr-1.5 opacity-75">
                                ({OPTION_LABELS[oIdx]})
                              </span>
                              <MathText text={opt} />
                            </div>
                          ) : null}
                          {optImg && (
                            <div className="mt-1 rounded border border-[#E0E0E0] bg-white p-2 flex justify-center">
                              <img
                                src={optImg}
                                alt={`Option ${OPTION_LABELS[oIdx]} diagram`}
                                loading="lazy"
                                className="max-h-[190px] w-auto max-w-full object-contain"
                              />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div
                className={
                  currentQuestion.optionImages?.some(Boolean)
                    ? 'mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3'
                    : 'mt-6 space-y-2.5'
                }
                role="radiogroup"
                aria-label="Answer options"
              >
                {currentQuestion.options.map((opt, oIdx) => {
                  const selected = currentSelected === oIdx;
                  const optImg = currentQuestion.optionImages?.[oIdx];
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
                      <div className="flex-1 min-w-0 leading-relaxed space-y-2">
                        {opt && <MathText text={opt} />}
                        {optImg && (
                          <div className="rounded border border-[#E0E0E0] bg-white p-2 flex justify-center">
                            <img
                              src={optImg}
                              alt={`Option ${OPTION_LABELS[oIdx]} graph`}
                              loading="lazy"
                              className="max-h-[190px] w-auto max-w-full object-contain"
                            />
                          </div>
                        )}
                      </div>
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

        {/* JEE Main NTA CBT Question Palette Sidebar (Right 4 cols) */}
        <aside className="lg:col-span-4 fluent-card overflow-hidden flex flex-col justify-between h-fit lg:sticky lg:top-20 border-[#C8D6E5] dark:border-[#383838]">
          {(() => {
            const showScopeToggle = sections.length > 1;
            const effectiveScope = showScopeToggle ? paletteScope : 'all';

            const getQuestionStatus = (qId: string): NtaQuestionStatus => {
              const hasAns = isQuestionAnswered(answers[qId]);
              const isMark = markedIds.includes(qId);
              const isVis = Boolean(visitedIds[qId]);
              if (hasAns && isMark) return 'answeredMarked';
              if (isMark) return 'marked';
              if (hasAns) return 'answered';
              if (isVis) return 'notAnswered';
              return 'notVisited';
            };

            const legendItems: Array<{
              key: NtaQuestionStatus;
              label: string;
              count: number;
              fullWidth?: boolean;
            }> = [
              { key: 'notVisited', label: 'Not Visited', count: paletteCounts.notVisited },
              { key: 'notAnswered', label: 'Not Answered', count: paletteCounts.notAnswered },
              { key: 'answered', label: 'Answered', count: paletteCounts.answered },
              { key: 'marked', label: 'Marked for Review', count: paletteCounts.marked },
              {
                key: 'answeredMarked',
                label: 'Answered & Marked for Review (will be considered for evaluation)',
                count: paletteCounts.answeredMarked,
                fullWidth: true,
              },
            ];

            const visibleQuestions = testQuestions
              .map((q, idx) => ({ q, idx, status: getQuestionStatus(q.id) }))
              .filter(({ q, status }) => {
                if (effectiveScope === 'section' && q.section !== currentQuestion.section) {
                  return false;
                }
                if (paletteFilter === 'all') return true;
                return status === paletteFilter;
              });

            return (
              <>
                {/* Classic NTA 5-State Legend Grid */}
                <div className="p-3.5 bg-white dark:bg-[#1F1F1F] border-b border-[#D8E2EC] dark:border-[#383838]">
                  <div className="grid grid-cols-2 gap-x-2 gap-y-2.5">
                    {legendItems.map((item) => {
                      const isActive = paletteFilter === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() =>
                            setPaletteFilter((prev) => (prev === item.key ? 'all' : item.key))
                          }
                          aria-pressed={isActive}
                          className={`flex items-center gap-2.5 p-1.5 rounded text-left transition-colors cursor-pointer ${
                            item.fullWidth ? 'col-span-2' : ''
                          } ${
                            isActive
                              ? 'bg-[#EBF3FC] dark:bg-[#0E2A47] ring-1 ring-[#0F6CBD] dark:ring-[#479EF5]'
                              : 'hover:bg-[#F5F7FA] dark:hover:bg-[#2A2A2A]'
                          }`}
                        >
                          <NtaStatusGlyph status={item.key} label={item.count} size="sm" />
                          <span className="text-[11px] leading-snug font-medium text-[#242424] dark:text-[#D6D6D6]">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Classic NTA Blue Subject Header Strip */}
                <div className="px-4 py-2.5 bg-[#2B6CB0] dark:bg-[#0F548C] text-white flex items-center justify-between gap-2">
                  <h2 className="font-display text-xs sm:text-sm font-bold tracking-wide truncate">
                    {effectiveScope === 'section' ? currentQuestion.section : 'All Sections'}
                  </h2>

                  {showScopeToggle && (
                    <div className="inline-flex rounded bg-black/20 p-0.5 text-[11px] shrink-0">
                      <button
                        type="button"
                        onClick={() => setPaletteScope('section')}
                        className={`px-2 py-0.5 rounded-sm font-medium transition-colors cursor-pointer ${
                          effectiveScope === 'section'
                            ? 'bg-white text-[#0F548C] font-semibold'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        Section
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaletteScope('all')}
                        className={`px-2 py-0.5 rounded-sm font-medium transition-colors cursor-pointer ${
                          effectiveScope === 'all'
                            ? 'bg-white text-[#0F548C] font-semibold'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        All ({testQuestions.length})
                      </button>
                    </div>
                  )}
                </div>

                {/* Classic NTA Light-Blue Palette Grid Canvas */}
                <div className="px-4 pt-3 pb-4 bg-[#EBF4FA]/75 dark:bg-[#19232D]">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#1F2937] dark:text-[#E5E7EB]">
                      Choose a Question
                    </p>
                    {paletteFilter !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setPaletteFilter('all')}
                        className="text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                      >
                        Show All
                      </button>
                    )}
                  </div>

                  {visibleQuestions.length === 0 ? (
                    <div className="py-8 text-center rounded border border-dashed border-[#B8CBE0] dark:border-[#3A4A5A] bg-white/70 dark:bg-[#1F1F1F]/70">
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        No questions in this status.
                      </p>
                      <button
                        type="button"
                        onClick={() => setPaletteFilter('all')}
                        className="mt-2 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                      >
                        Clear filter
                      </button>
                    </div>
                  ) : (
                    <div className="max-h-[340px] overflow-y-auto p-1.5 -m-1.5 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
                      {visibleQuestions.map(({ q, idx, status }) => {
                        const isCurrent = idx === currentIndex;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Jump to question ${idx + 1}`}
                            aria-current={isCurrent ? 'step' : undefined}
                            className="flex items-center justify-center p-1 rounded-md transition-transform hover:scale-105 cursor-pointer focus-visible:outline-none"
                          >
                            <NtaStatusGlyph status={status} label={idx + 1} size="md" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Compact Footer */}
                <div className="px-4 py-2.5 bg-[#FAFAFA] dark:bg-[#1F1F1F] border-t border-[#D8E2EC] dark:border-[#383838] space-y-2">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => void handlePauseAndSave()}
                    className="sm:hidden fluent-btn-secondary w-full py-2 text-xs cursor-pointer"
                  >
                    Pause & Save Progress
                  </button>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                    <span>Shortcuts</span>
                    <div className="flex items-center gap-1.5">
                      <kbd className="px-1.5 py-0.5 rounded border border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#292929] font-mono text-[10px] text-[#242424] dark:text-[#D6D6D6]">
                        1–4
                      </kbd>
                      <span>select</span>
                      <kbd className="px-1.5 py-0.5 rounded border border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#292929] font-mono text-[10px] text-[#242424] dark:text-[#D6D6D6]">
                        ← →
                      </kbd>
                      <span>move</span>
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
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
