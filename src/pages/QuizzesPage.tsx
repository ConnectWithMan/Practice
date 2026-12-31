import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  LogIn,
  Play,
  Plus,
  Search,
  Timer,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getQuestionPositiveMarks } from '../data/seedCatalog';
import { formatSecondsShort } from '../utils/performanceAnalytics';
import type { CustomQuiz, DifficultyLevel, Question } from '../types/exam';

interface QuizPreset {
  id: string;
  title: string;
  description: string;
  subject:
    | 'All'
    | 'Physics'
    | 'Chemistry'
    | 'Mathematics'
    | 'English Proficiency'
    | 'Logical Reasoning';
  difficulty: 'All' | DifficultyLevel;
  questionCount: number;
  durationMinutes: number;
}

const QUIZ_PRESETS: QuizPreset[] = [
  {
    id: 'quick-warmup',
    title: '5-Question Quick Warm-Up',
    description: 'Fast mixed revision across Physics, Chemistry & Mathematics.',
    subject: 'All',
    difficulty: 'Easy',
    questionCount: 5,
    durationMinutes: 8,
  },
  {
    id: 'physics-sprint',
    title: 'Physics 10Q Timed Sprint',
    description: 'Sharpen mechanics, optics, and electrodynamics speed under pressure.',
    subject: 'Physics',
    difficulty: 'All',
    questionCount: 10,
    durationMinutes: 18,
  },
  {
    id: 'chemistry-sprint',
    title: 'Chemistry 10Q Timed Sprint',
    description: 'Rapid recall drill across Physical, Organic & Inorganic chapters.',
    subject: 'Chemistry',
    difficulty: 'All',
    questionCount: 10,
    durationMinutes: 12,
  },
  {
    id: 'math-sprint',
    title: 'Mathematics 10Q Timed Sprint',
    description: 'Build accuracy across Calculus, Algebra, and Coordinate Geometry.',
    subject: 'Mathematics',
    difficulty: 'All',
    questionCount: 10,
    durationMinutes: 22,
  },
  {
    id: 'mixed-pcm',
    title: 'Balanced PCM 15Q Mini-Mock',
    description: 'Exam-style mixed sprint simulating real section switching.',
    subject: 'All',
    difficulty: 'All',
    questionCount: 15,
    durationMinutes: 30,
  },
  {
    id: 'challenging-10',
    title: 'Challenging Rank-Booster (10Q)',
    description: 'High-difficulty conceptual problems for score differentiation.',
    subject: 'All',
    difficulty: 'Challenging',
    questionCount: 10,
    durationMinutes: 25,
  },
  {
    id: 'bitsat-lr-sprint',
    title: 'Logical Reasoning 10Q Sprint',
    description: 'Practice BITSAT series, coding, syllogisms, and spatial puzzles under time pressure.',
    subject: 'Logical Reasoning',
    difficulty: 'All',
    questionCount: 10,
    durationMinutes: 12,
  },
];

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuizTimestampMs(quiz: CustomQuiz): number {
  const ts = quiz.updatedAt ?? quiz.createdAt;
  if (!ts) return 0;
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts) {
    return (ts as { seconds: number }).seconds * 1000;
  }
  const parsed = new Date(String(ts)).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatShortDate(quiz: CustomQuiz): string {
  const ms = getQuizTimestampMs(quiz);
  if (!ms) return 'Recent';
  return new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function QuizzesPage() {
  const {
    user,
    profile,
    exams,
    theme,
    requireAuth,
    signInWithGoogle,
    questions,
    hasQuestionAccess,
    customQuizzes,
    createCustomQuiz,
    deleteCustomQuiz,
    openQuizBuilder,
    navigate,
    showToast,
  } = useApp();

  const resolvedTargetExam =
    profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)
      ? profile.targetExamId
      : 'all';
  const [examFilter, setExamFilter] = useState<string>(resolvedTargetExam);
  const lastTargetRef = useRef<string>(resolvedTargetExam);
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_progress' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [launchingPresetId, setLaunchingPresetId] = useState<string | null>(null);

  useEffect(() => {
    if (lastTargetRef.current !== resolvedTargetExam) {
      lastTargetRef.current = resolvedTargetExam;
      setExamFilter(resolvedTargetExam);
    }
  }, [resolvedTargetExam]);

  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#333333' : '#E5E5E5';
  const axisFill = isDark ? '#ADADAD' : '#616161';

  const scopedQuizzes = useMemo(
    () =>
      examFilter === 'all'
        ? customQuizzes
        : customQuizzes.filter((q) => q.examId === examFilter),
    [customQuizzes, examFilter]
  );

  const visiblePresets = useMemo(
    () =>
      QUIZ_PRESETS.filter(
        (preset) =>
          preset.id !== 'bitsat-lr-sprint' ||
          examFilter === 'all' ||
          examFilter === 'bitsat'
      ),
    [examFilter]
  );

  const completedQuizzes = useMemo(
    () =>
      scopedQuizzes
        .filter((q) => q.status === 'completed')
        .sort((a, b) => getQuizTimestampMs(a) - getQuizTimestampMs(b)),
    [scopedQuizzes]
  );

  const inProgressQuizzes = useMemo(
    () => scopedQuizzes.filter((q) => q.status === 'in_progress'),
    [scopedQuizzes]
  );

  const summary = useMemo(() => {
    const totalQuestions = completedQuizzes.reduce((sum, q) => sum + q.questionIds.length, 0);
    const totalCorrect = completedQuizzes.reduce((sum, q) => sum + q.correctCount, 0);
    const totalAttempted = completedQuizzes.reduce(
      (sum, q) => sum + q.correctCount + q.incorrectCount,
      0
    );
    const totalTimeSec = completedQuizzes.reduce((sum, q) => sum + q.elapsedSeconds, 0);
    const avgAccuracy =
      totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
    const bestAccuracy =
      completedQuizzes.length > 0
        ? Math.round(Math.max(...completedQuizzes.map((q) => q.accuracy)))
        : 0;
    return {
      totalQuizzes: scopedQuizzes.length,
      completedCount: completedQuizzes.length,
      inProgressCount: inProgressQuizzes.length,
      totalQuestions,
      totalTimeSec,
      avgAccuracy,
      bestAccuracy,
    };
  }, [completedQuizzes, scopedQuizzes.length, inProgressQuizzes.length]);

  const quizTrendData = useMemo(
    () =>
      completedQuizzes.slice(-12).map((q, idx) => ({
        label: `#${idx + 1}`,
        date: formatShortDate(q),
        title: q.title,
        accuracy: Math.round(q.accuracy),
        scorePct: q.maxScore > 0 ? Math.round((q.score / q.maxScore) * 100) : 0,
      })),
    [completedQuizzes]
  );

  const quizSubjectData = useMemo(() => {
    const buckets = new Map<
      string,
      { subject: string; quizzes: number; correct: number; attempted: number }
    >();
    for (const q of completedQuizzes) {
      const key = q.subject || 'All';
      const label = key === 'All' ? 'Mixed PCM' : key;
      const cur = buckets.get(label) || {
        subject: label,
        quizzes: 0,
        correct: 0,
        attempted: 0,
      };
      cur.quizzes += 1;
      cur.correct += q.correctCount;
      cur.attempted += q.correctCount + q.incorrectCount;
      buckets.set(label, cur);
    }
    return Array.from(buckets.values()).map((b) => ({
      subject: b.subject,
      quizzes: b.quizzes,
      accuracy: b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : 0,
    }));
  }, [completedQuizzes]);

  const filteredQuizzes = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return scopedQuizzes.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!qLower) return true;
      return (
        item.title.toLowerCase().includes(qLower) ||
        item.subject.toLowerCase().includes(qLower) ||
        item.chapter.toLowerCase().includes(qLower)
      );
    });
  }, [scopedQuizzes, searchQuery, statusFilter]);

  const handleLaunchPreset = async (preset: QuizPreset) => {
    if (!requireAuth('start and save a timed quiz to your account')) return;
    setLaunchingPresetId(preset.id);
    try {
      const basePool = questions.filter((q) => {
        if (!q.isPublished) return false;
        if (!hasQuestionAccess(q)) return false;
        if (examFilter !== 'all' && q.examId !== examFilter) return false;
        if (preset.subject !== 'All' && q.subject !== preset.subject) return false;
        if (preset.difficulty !== 'All' && q.difficulty !== preset.difficulty) return false;
        return true;
      });

      if (basePool.length < Math.min(3, preset.questionCount)) {
        openQuizBuilder({
          examId: examFilter === 'all' ? undefined : examFilter,
          subject: preset.subject === 'All' ? undefined : preset.subject,
        });
        showToast(
          'Open the builder to adjust filters — fewer unlocked questions matched that preset.',
          'info'
        );
        return;
      }

      const selected = shuffleQuestions(basePool).slice(0, preset.questionCount);
      const maxScore = selected.reduce((sum, q) => sum + getQuestionPositiveMarks(q), 0);

      const created = await createCustomQuiz({
        title: preset.title,
        examId: examFilter,
        subject: preset.subject,
        chapter: 'All',
        topic: 'All',
        difficulty: preset.difficulty,
        questionIds: selected.map((q) => q.id),
        durationMinutes: preset.durationMinutes,
        maxScore,
      });

      if (created) {
        navigate({ view: 'custom-quiz', quizId: created.id });
      }
    } finally {
      setLaunchingPresetId(null);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#333333] pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white">
            Custom Timed Quizzes
          </h1>
          <p className="mt-1 text-sm text-[#616161] dark:text-[#ADADAD] max-w-2xl">
            Launch quick subject sprints or build custom chapter and topic quizzes synced directly to your account.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {exams.length > 0 && (
            <select
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value)}
              aria-label="Filter quizzes by exam"
              className="fluent-input h-10 px-3 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Exams</option>
              {exams.map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.shortName}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={() =>
              openQuizBuilder({ examId: examFilter === 'all' ? undefined : examFilter })
            }
            className="fluent-btn-primary inline-flex items-center justify-center gap-2 h-10 px-4 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Build Custom Quiz</span>
          </button>
        </div>
      </header>

      {/* Sign-In Notice for Guests */}
      {!user && (
        <section className="fluent-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Sign in to start &amp; save timed quizzes
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Every quiz attempt, timer state, accuracy graph, and missed question saves immediately to your Google account.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In with Google</span>
          </button>
        </section>
      )}

      {/* Personal Quiz KPI Strip & Progress Graphs (Signed-in Users) */}
      {user && (
        <section className="space-y-5">
          <div className="fluent-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Total Quizzes</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {summary.totalQuizzes}
              </p>
              <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                {summary.completedCount} done · {summary.inProgressCount} active
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Avg Quiz Accuracy</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
                {summary.avgAccuracy}%
              </p>
              <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                Best: {summary.bestAccuracy}%
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Questions Drilled</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {summary.totalQuestions}
              </p>
              <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                Across completed quizzes
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Total Quiz Time</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {formatSecondsShort(summary.totalTimeSec)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                Timed practice logged
              </p>
            </div>
          </div>

          {completedQuizzes.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 fluent-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Quiz Accuracy &amp; Score Trend
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      Your last {quizTrendData.length} completed custom quizzes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'performance', tab: 'analysis' })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Full Analysis</span>
                  </button>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={quizTrendData} margin={{ top: 8, right: 6, left: -14, bottom: 0 }}>
                      <defs>
                        <linearGradient id="quizAccGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={isDark ? '#34D399' : '#059669'} stopOpacity={0.28} />
                          <stop offset="100%" stopColor={isDark ? '#34D399' : '#059669'} stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 4" stroke={gridStroke} strokeOpacity={0.65} vertical={false} />
                      <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: axisFill }} />
                      <YAxis domain={[0, 100]} unit="%" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: axisFill }} />
                      <Tooltip
                        cursor={{ stroke: isDark ? '#60A5FA' : '#2563EB', strokeWidth: 1, strokeDasharray: '4 4' }}
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const pt = payload[0].payload as (typeof quizTrendData)[number];
                          return (
                            <div className="rounded-lg border border-[#E0E0E0]/90 dark:border-[#424242]/90 bg-white/95 dark:bg-[#1F1F1F]/95 backdrop-blur-md px-3.5 py-2.5 shadow-lg text-xs space-y-1">
                              <p className="font-semibold text-[#1A1A1A] dark:text-white leading-snug">
                                {pt.title}
                              </p>
                              <p className="text-[11px] text-[#6B7280] dark:text-[#A3A3A3]">{pt.date}</p>
                              <div className="pt-1 border-t border-[#F0F0F0] dark:border-[#333333] space-y-0.5 font-mono tabular-nums text-[11px]">
                                <div className="flex items-center justify-between gap-4">
                                  <span className="font-sans text-[#6B7280] dark:text-[#A3A3A3]">Accuracy</span>
                                  <span className="font-semibold text-[#059669] dark:text-[#34D399]">{pt.accuracy}%</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                  <span className="font-sans text-[#6B7280] dark:text-[#A3A3A3]">Score %</span>
                                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">{pt.scorePct}%</span>
                                </div>
                              </div>
                            </div>
                          );
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="accuracy"
                        name="Accuracy %"
                        stroke={isDark ? '#34D399' : '#059669'}
                        fill="url(#quizAccGrad)"
                        strokeWidth={2.5}
                        dot={{ r: 3.5, fill: isDark ? '#34D399' : '#059669', stroke: isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
                        activeDot={{ r: 5.5, fill: isDark ? '#34D399' : '#059669', stroke: isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="scorePct"
                        name="Score %"
                        stroke={isDark ? '#60A5FA' : '#2563EB'}
                        fillOpacity={0}
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        dot={{ r: 3, fill: isDark ? '#60A5FA' : '#2563EB', stroke: isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 1.5 }}
                        activeDot={{ r: 5, fill: isDark ? '#60A5FA' : '#2563EB', stroke: isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 fluent-card p-5 space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Accuracy by Quiz Subject
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    Compare single-subject sprints vs mixed PCM quizzes.
                  </p>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={quizSubjectData} margin={{ top: 8, right: 6, left: -14, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 4" stroke={gridStroke} strokeOpacity={0.65} vertical={false} />
                      <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: axisFill }} />
                      <YAxis domain={[0, 100]} unit="%" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: axisFill }} />
                      <Tooltip
                        cursor={{ fill: isDark ? 'rgba(96, 165, 250, 0.09)' : 'rgba(37, 99, 235, 0.06)' }}
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const item = payload[0].payload as (typeof quizSubjectData)[number];
                          return (
                            <div className="rounded-lg border border-[#E0E0E0]/90 dark:border-[#424242]/90 bg-white/95 dark:bg-[#1F1F1F]/95 backdrop-blur-md px-3.5 py-2.5 shadow-lg text-xs space-y-1">
                              <p className="font-semibold text-[#1A1A1A] dark:text-white leading-snug">{item.subject}</p>
                              <div className="pt-1 border-t border-[#F0F0F0] dark:border-[#333333] space-y-0.5 font-mono tabular-nums text-[11px]">
                                <div className="flex items-center justify-between gap-4">
                                  <span className="font-sans text-[#6B7280] dark:text-[#A3A3A3]">Accuracy</span>
                                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">{item.accuracy}%</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                  <span className="font-sans text-[#6B7280] dark:text-[#A3A3A3]">Quizzes</span>
                                  <span className="font-semibold text-[#1A1A1A] dark:text-white">{item.quizzes}</span>
                                </div>
                              </div>
                            </div>
                          );
                        }}
                      />
                      <Bar
                        dataKey="accuracy"
                        name="Accuracy %"
                        fill={isDark ? '#60A5FA' : '#2563EB'}
                        background={{ fill: isDark ? '#2B2B2B' : '#F1F5F9', radius: 6 }}
                        radius={[6, 6, 0, 0]}
                        maxBarSize={32}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Quick-Start Timed Quiz Presets */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#242424] dark:text-white">
              Quick-Start Timed Sprints
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Start an instant shuffled sprint from unlocked questions in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openQuizBuilder({ examId: examFilter === 'all' ? undefined : examFilter })
            }
            className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Choose specific chapter →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visiblePresets.map((preset) => {
            const busy = launchingPresetId === preset.id;
            return (
              <article
                key={preset.id}
                className="fluent-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                    <span>{preset.subject === 'All' ? 'Mixed PCM' : preset.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{preset.questionCount} Qs</span>
                    <span aria-hidden="true">·</span>
                    <span>{preset.durationMinutes} min</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                    {preset.title}
                  </h3>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                    {preset.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                    <Zap className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                    <span>{preset.difficulty === 'All' ? 'All levels' : preset.difficulty}</span>
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleLaunchPreset(preset)}
                    className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3 h-3" />
                    <span>{busy ? 'Creating...' : 'Start Sprint'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Personal Quiz History */}
      {user && (
        <section className="fluent-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Your Saved Quizzes ({filteredQuizzes.length})
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Resume unfinished timers or open detailed reviews with solutions and graphs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search quizzes..."
                  aria-label="Search saved quizzes"
                  className="fluent-input h-8 pl-8 pr-2.5 text-xs w-44"
                />
              </div>

              <div className="flex items-center gap-1 p-0.5 rounded bg-[#F0F0F0] dark:bg-[#1B1B1B]">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'in_progress', label: 'Active' },
                    { id: 'completed', label: 'Done' },
                  ] as const
                ).map((item) => {
                  const active = statusFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStatusFilter(item.id)}
                      className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white dark:bg-[#2E2E2E] text-[#242424] dark:text-white shadow-xs font-semibold'
                          : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredQuizzes.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <Timer className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
              <p className="text-sm font-semibold text-[#242424] dark:text-white">
                {customQuizzes.length === 0
                  ? 'You have not created a custom quiz yet'
                  : 'No quizzes match your current filter'}
              </p>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                {customQuizzes.length > 0 && examFilter !== 'all' && scopedQuizzes.length === 0
                  ? 'Try switching the exam filter to All Exams or launch a sprint above.'
                  : 'Launch a Quick-Start Sprint above or customize your own chapter drill.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] border-b border-[#EBEBEB] dark:border-[#333333]">
                    <th className="px-5 py-2.5 font-semibold">Quiz Title &amp; Scope</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Score</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Accuracy</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Time</th>
                    <th className="px-5 py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                  {filteredQuizzes.map((quiz) => (
                    <tr
                      key={quiz.id}
                      className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40"
                    >
                      <td className="px-5 py-3">
                        <p className="font-semibold text-[#242424] dark:text-white">
                          {quiz.title}
                        </p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] mt-0.5 tabular-nums">
                          {quiz.subject === 'All' ? 'Mixed PCM' : quiz.subject} ·{' '}
                          {quiz.chapter === 'All' ? 'All Chapters' : quiz.chapter} ·{' '}
                          {quiz.questionIds.length} Qs · {formatShortDate(quiz)}
                        </p>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        {quiz.status === 'completed' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#107C10] dark:text-[#54B054]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Completed</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#BC4B09] dark:text-[#F4A261]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>In Progress</span>
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white whitespace-nowrap">
                        {quiz.status === 'completed'
                          ? `${quiz.score}/${quiz.maxScore}`
                          : '—'}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#0F6CBD] dark:text-[#479EF5] whitespace-nowrap">
                        {quiz.status === 'completed' ? `${quiz.accuracy}%` : '—'}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                        {formatSecondsShort(quiz.elapsedSeconds)} / {quiz.durationMinutes}m
                      </td>
                      <td className="px-5 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              navigate({ view: 'custom-quiz', quizId: quiz.id })
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                          >
                            <span>
                              {quiz.status === 'completed' ? 'View Report' : 'Resume'}
                            </span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete quiz ${quiz.title}`}
                            onClick={() => void deleteCustomQuiz(quiz.id)}
                            className="p-1 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
