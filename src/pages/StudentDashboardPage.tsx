import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  MinusCircle,
  Play,
  RotateCcw,
  Search,
  Shield,
  Target,
  Timer,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getQuestionsForTest } from '../data/seedCatalog';
import { TestMetadataStrip } from '../components/MetadataBar';
import { resolveTestMetadata } from '../utils/examMetadata';
import {
  analyzeOverallPerformance,
  ChapterMasteryStatus,
  formatSecondsShort,
} from '../utils/performanceAnalytics';
import {
  extractStudentMistakes,
  MistakeNotebookPanel,
} from '../components/MistakeNotebookPanel';
import {
  ChapterQuadrantScatterChart,
  DifficultyComposedChart,
  MarksBreakdownChart,
  MasteryDistributionDonut,
  MiniTrendSparkline,
  QuestionTypeBarChart,
  ResponseSplitDonut,
  ScoreProgressComposedChart,
  SubjectRadarChart,
  SubjectTimeShareChart,
  TimeOutcomeBucketChart,
} from '../components/PerformanceCharts';
import { BlunderBreakdownCard } from '../components/BlunderBreakdownCard';

type DashTab = 'overview' | 'analysis' | 'mistakes' | 'history' | 'saved';
type DashboardMode = 'home' | 'performance';

interface StudentDashboardPageProps {
  initialTab?: DashTab;
  mode?: DashboardMode;
  embedded?: boolean;
}

function formatDate(val: unknown): string {
  if (!val) return 'Just now';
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

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0m';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m`;
  return `${seconds}s`;
}

function renderMasteryLabel(status: ChapterMasteryStatus) {
  if (status === 'Strong') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>Strong</span>
      </span>
    );
  }
  if (status === 'Developing') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#BC4B09] dark:text-[#F4A261]">
        <TrendingUp className="w-3.5 h-3.5 shrink-0" />
        <span>Developing</span>
      </span>
    );
  }
  if (status === 'Weak') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B]">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
        <span>Weak</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
      <MinusCircle className="w-3.5 h-3.5 shrink-0" />
      <span>Unattempted</span>
    </span>
  );
}

export function StudentDashboardPage({
  initialTab,
  mode = 'home',
  embedded = false,
}: StudentDashboardPageProps) {
  const {
    user,
    profile,
    isAdmin,
    signInWithGoogle,
    exams,
    tests,
    questions,
    attempts,
    customQuizzes,
    deleteCustomQuiz,
    openQuizBuilder,
    savedTests,
    isTestSaved,
    toggleSaveTest,
    updateTargetExam,
    hasTestAccess,
    openPackageModal,
    navigate,
  } = useApp();

  const defaultTab: DashTab = mode === 'performance' ? 'analysis' : 'overview';
  const normalizeTabForMode = (candidate?: DashTab): DashTab => {
    if (mode === 'performance') {
      return candidate === 'mistakes' || candidate === 'history' ? candidate : 'analysis';
    }
    if (candidate === 'overview' || candidate === 'saved') {
      return candidate;
    }
    return 'overview';
  };

  const [tab, setTab] = useState<DashTab>(() => normalizeTabForMode(initialTab ?? defaultTab));
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyStatus, setHistoryStatus] = useState<'all' | 'completed' | 'in_progress'>('all');
  const [historyExam, setHistoryExam] = useState<string>('all');
  const resolvedTargetExam =
    profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)
      ? profile.targetExamId
      : 'all';
  const [perfExamFilter, setPerfExamFilter] = useState<string>(
    mode === 'performance' ? resolvedTargetExam : 'all'
  );
  const lastTargetRef = useRef<string>(resolvedTargetExam);
  const [chapterSubjectFilter, setChapterSubjectFilter] = useState<string>('All');
  const [chapterStatusFilter, setChapterStatusFilter] = useState<'All' | ChapterMasteryStatus>('All');
  const [chapterSearch, setChapterSearch] = useState<string>('');
  const [analysisSection, setAnalysisSection] = useState<
    'all' | 'accuracy' | 'pacing' | 'chapters'
  >('all');

  useEffect(() => {
    if (mode !== 'performance') return;
    if (lastTargetRef.current !== resolvedTargetExam) {
      lastTargetRef.current = resolvedTargetExam;
      setPerfExamFilter(resolvedTargetExam);
      setChapterSubjectFilter('All');
    }
  }, [mode, resolvedTargetExam]);

  useEffect(() => {
    setTab(normalizeTabForMode(initialTab ?? defaultTab));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTab, mode]);

  const handleOpenPerformance = (nextTab: 'analysis' | 'mistakes' | 'history' = 'analysis') => {
    if (mode === 'performance') {
      setTab(nextTab);
    } else {
      navigate({ view: 'performance', tab: nextTab });
    }
  };

  const handleSelectTab = (nextTab: DashTab) => {
    setTab(nextTab);
    if (
      mode === 'performance' &&
      (nextTab === 'analysis' || nextTab === 'mistakes' || nextTab === 'history')
    ) {
      navigate({ view: 'performance', tab: nextTab });
    } else if (
      mode === 'home' &&
      (nextTab === 'overview' || nextTab === 'saved')
    ) {
      navigate({ view: 'home', tab: nextTab });
    }
  };

  const targetExamId = useMemo(() => {
    if (profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)) {
      return profile.targetExamId;
    }
    return exams[0]?.id || 'jee-main';
  }, [profile?.targetExamId, exams]);

  const targetExam = useMemo(
    () => exams.find((e) => e.id === targetExamId) || exams[0],
    [exams, targetExamId]
  );

  const activeExamFilter = mode === 'performance' ? perfExamFilter : historyExam;
  const scopedExamId = activeExamFilter !== 'all' ? activeExamFilter : targetExamId;
  const activeExamLabel = useMemo(() => {
    if (activeExamFilter === 'all') return 'All Exams';
    return exams.find((e) => e.id === activeExamFilter)?.shortName || activeExamFilter;
  }, [activeExamFilter, exams]);

  const scopedAttempts = useMemo(
    () =>
      mode === 'performance' && perfExamFilter !== 'all'
        ? attempts.filter((a) => a.examId === perfExamFilter)
        : attempts,
    [attempts, mode, perfExamFilter]
  );

  const scopedQuizzes = useMemo(
    () =>
      mode === 'performance' && perfExamFilter !== 'all'
        ? customQuizzes.filter((q) => q.examId === perfExamFilter)
        : customQuizzes,
    [customQuizzes, mode, perfExamFilter]
  );

  const ongoingAttempts = useMemo(
    () => scopedAttempts.filter((a) => a.status === 'in_progress'),
    [scopedAttempts]
  );

  const completedAttempts = useMemo(
    () => scopedAttempts.filter((a) => a.status === 'completed'),
    [scopedAttempts]
  );

  const completedQuizzes = useMemo(
    () => scopedQuizzes.filter((q) => q.status === 'completed'),
    [scopedQuizzes]
  );

  // Unified performance engine scoped to the active exam filter on Performance page
  const analytics = useMemo(
    () => analyzeOverallPerformance(scopedAttempts, tests, questions, exams),
    [scopedAttempts, tests, questions, exams]
  );

  const mistakes = useMemo(
    () => extractStudentMistakes(completedAttempts, tests, questions, completedQuizzes),
    [completedAttempts, tests, questions, completedQuizzes]
  );

  const weakestSubject = useMemo(() => {
    const attempted = analytics.subjectPerformance.filter((s) => s.attempted > 0);
    if (attempted.length === 0) return null;
    return [...attempted].sort((a, b) => a.accuracy - b.accuracy)[0];
  }, [analytics.subjectPerformance]);

  const strongestSubject = useMemo(() => {
    const attempted = analytics.subjectPerformance.filter((s) => s.attempted > 0);
    if (attempted.length < 2) return null;
    return [...attempted].sort((a, b) => b.accuracy - a.accuracy)[0];
  }, [analytics.subjectPerformance]);

  const priorityChapter = useMemo(() => {
    if (analytics.weakChapters.length > 0) {
      return [...analytics.weakChapters].sort((a, b) => a.accuracy - b.accuracy)[0];
    }
    if (analytics.developingChapters.length > 0) {
      return [...analytics.developingChapters].sort((a, b) => a.accuracy - b.accuracy)[0];
    }
    return null;
  }, [analytics.weakChapters, analytics.developingChapters]);

  const recommendedTests = useMemo(() => {
    const completedIds = new Set(completedAttempts.map((a) => a.testId));
    const examTests = tests.filter((t) => t.examId === scopedExamId);
    const unattempted = examTests.filter((t) => !completedIds.has(t.id));
    const pool = unattempted.length > 0 ? unattempted : examTests;
    return pool.slice(0, 4);
  }, [tests, scopedExamId, completedAttempts]);

  const nextActionTest = recommendedTests[0] || tests[0];

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return scopedAttempts.filter((att) => {
      if (historyStatus !== 'all' && att.status !== historyStatus) return false;
      if (mode !== 'performance' && historyExam !== 'all' && att.examId !== historyExam) return false;
      if (q && !att.testTitle.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [scopedAttempts, historyQuery, historyStatus, historyExam, mode]);

  const filteredChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return analytics.allChapters.filter((ch) => {
      if (chapterSubjectFilter !== 'All' && ch.subject !== chapterSubjectFilter) return false;
      if (chapterStatusFilter !== 'All' && ch.status !== chapterStatusFilter) return false;
      if (q) {
        const hay = `${ch.chapter} ${ch.subject} ${ch.syllabusUnit}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [analytics.allChapters, chapterSubjectFilter, chapterStatusFilter, chapterSearch]);

  const chapterSubjects = useMemo(() => {
    return ['All', ...Array.from(new Set(analytics.allChapters.map((c) => c.subject)))];
  }, [analytics.allChapters]);

  const allTabs: {
    id: DashTab;
    label: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    {
      id: 'analysis',
      label: 'Performance & Analysis',
      count: analytics.allChapters.length > 0 ? analytics.allChapters.length : undefined,
      icon: Activity,
    },
    {
      id: 'mistakes',
      label: 'Mistake Notebook',
      count: mistakes.length > 0 ? mistakes.length : undefined,
      icon: BookOpen,
    },
    {
      id: 'history',
      label: 'Attempt History',
      count: scopedAttempts.length + scopedQuizzes.length,
      icon: Clock,
    },
    { id: 'saved', label: 'Saved Tests', count: savedTests.length, icon: Bookmark },
  ];

  const tabs = allTabs.filter((item) =>
    mode === 'performance'
      ? item.id === 'analysis' || item.id === 'mistakes' || item.id === 'history'
      : item.id === 'overview' || item.id === 'saved'
  );

  const containerClass = embedded
    ? 'space-y-6'
    : 'max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6';

  return (
    <div className={containerClass}>
      {/* Top Command Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="min-w-0">
          {embedded ? (
            <>
              <h2 className="text-lg font-semibold text-[#242424] dark:text-white">
                My Dashboard
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                {targetExam?.name || 'Exam Preparation'} · Resume attempts and manage saved tests.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                {mode === 'performance'
                  ? perfExamFilter === 'all'
                    ? 'All Exams'
                    : exams.find((e) => e.id === perfExamFilter)?.name || activeExamLabel
                  : targetExam?.name || 'Exam Preparation'}{' '}
                · {user ? user.email : 'Guest Session'}
              </p>
              <h1 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white truncate">
                {mode === 'performance'
                  ? 'Performance & Analysis'
                  : user
                  ? `Welcome back, ${profile?.displayName || user.displayName || 'Student'}`
                  : 'My Dashboard'}
              </h1>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {mode === 'performance' && exams.length > 0 ? (
            <select
              id="perf-exam-filter-select"
              value={perfExamFilter}
              onChange={(e) => {
                setPerfExamFilter(e.target.value);
                setChapterSubjectFilter('All');
              }}
              aria-label="Filter performance by exam"
              className="fluent-input h-9 px-3 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Exams</option>
              {exams.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.shortName}
                </option>
              ))}
            </select>
          ) : user && exams.length > 0 ? (
            <div className="flex items-center gap-2">
              <label
                htmlFor="target-exam-select"
                className="text-xs font-medium text-[#616161] dark:text-[#ADADAD] whitespace-nowrap"
              >
                Target Track
              </label>
              <select
                id="target-exam-select"
                value={targetExamId}
                onChange={(e) => void updateTargetExam(e.target.value)}
                className="fluent-input h-9 px-3 text-xs font-medium cursor-pointer"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.shortName}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          {mode === 'home' ? (
            <button
              type="button"
              onClick={() => handleOpenPerformance('analysis')}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Activity className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
              <span>Performance</span>
            </button>
          ) : ongoingAttempts[0] ? (() => {
            const ongoingObj = tests.find((t) => t.id === ongoingAttempts[0].testId);
            const canResume = !ongoingObj || hasTestAccess(ongoingObj);
            return canResume ? (
              <button
                type="button"
                onClick={() =>
                  navigate({
                    view: 'test-runner',
                    testId: ongoingAttempts[0].testId,
                    resumeAttemptId: ongoingAttempts[0].id,
                  })
                }
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Resume Ongoing Test</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPackageModal({ test: ongoingObj })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock</span>
              </button>
            );
          })() : nextActionTest ? (
            hasTestAccess(nextActionTest) ? (
              <button
                type="button"
                onClick={() => navigate({ view: 'test-runner', testId: nextActionTest.id })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Next Mock</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPackageModal({ test: nextActionTest })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock Series</span>
              </button>
            )
          ) : null}

          <button
            type="button"
            onClick={() => openQuizBuilder({ examId: scopedExamId })}
            className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Timer className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
            <span>Build Custom Quiz</span>
          </button>

          {!embedded && isAdmin && (
            <button
              type="button"
              onClick={() => navigate({ view: 'admin' })}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
              <span>Admin Console</span>
            </button>
          )}
        </div>
      </div>

      {/* Sign-in Prompt MessageBar for Guests */}
      {!user && (
        <div className="fluent-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#EBF3FC]/70 dark:bg-[#0E2A47]/60 border-[#B4D6FA] dark:border-[#1E4B7A]">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Sync your preparation history across devices
            </h2>
            <p className="mt-0.5 text-xs text-[#424242] dark:text-[#D6D6D6]">
              Sign in with Google to permanently save test attempts, chapter mastery diagnostics, bookmarked papers, and enrolled series.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      )}

      {/* Fluent 2 Horizontal Pivot Navigation */}
      <div
        role="tablist"
        aria-label={mode === 'performance' ? 'Performance sections' : 'Dashboard sections'}
        className="flex items-center gap-1 overflow-x-auto border-b border-[#E0E0E0] dark:border-[#383838]"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'text-[#242424] dark:text-white font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-[#0F6CBD] dark:text-[#479EF5]' : 'text-[#616161] dark:text-[#ADADAD]'
                }`}
              />
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span className="font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#ADADAD]">
                  ({item.count})
                </span>
              )}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-t bg-[#0F6CBD] dark:bg-[#479EF5]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ================= TAB: OVERVIEW ================= */}
      {tab === 'overview' && (
        <div className="space-y-6">
          {/* Unified 4-Column Fluent KPI Strip */}
          <section className="fluent-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Tests Completed</span>
                <CheckCircle2 className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {analytics.overall.completedTests}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {ongoingAttempts.length} ongoing · {analytics.overall.totalQuestionsAttempted} Qs attempted
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Avg Score &amp; Accuracy</span>
                <Target className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {analytics.overall.completedTests > 0
                  ? `${analytics.overall.avgScorePercent}%`
                  : '—'}
                {analytics.overall.completedTests > 0 && (
                  <span className="ml-2 text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                    {analytics.overall.overallAccuracy}% acc
                  </span>
                )}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums flex items-center gap-1">
                {analytics.overall.scoreTrendDelta !== null ? (
                  <>
                    {analytics.overall.scoreTrendDelta >= 0 ? (
                      <TrendingUp className="w-3 h-3 text-[#107C10] dark:text-[#54B054]" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-[#C50F1F] dark:text-[#F1707B]" />
                    )}
                    <span>
                      {analytics.overall.scoreTrendDelta >= 0 ? '+' : ''}
                      {analytics.overall.scoreTrendDelta}% vs previous test
                    </span>
                  </>
                ) : (
                  <span>Best score: {analytics.overall.bestScorePercent}%</span>
                )}
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Avg Time / Question</span>
                <Timer className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {analytics.overall.completedTests > 0
                  ? formatSecondsShort(analytics.overall.avgTimePerQuestion)
                  : '—'}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {analytics.overall.completedTests > 0
                  ? `Right: ${formatSecondsShort(analytics.pacing.avgCorrectSec)} · Wrong: ${formatSecondsShort(analytics.pacing.avgWrongSec)}`
                  : `${formatDuration(analytics.overall.totalStudySeconds)} logged`}
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Chapter Mastery</span>
                <BookOpen className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                <span className="text-[#107C10] dark:text-[#54B054]">
                  {analytics.strongChapters.length}
                </span>
                <span className="text-xs font-normal text-[#616161] dark:text-[#ADADAD] mx-1">
                  strong ·
                </span>
                <span className="text-[#C50F1F] dark:text-[#F1707B]">
                  {analytics.weakChapters.length}
                </span>
                <span className="text-xs font-normal text-[#616161] dark:text-[#ADADAD] ml-1">
                  weak
                </span>
              </p>
              <button
                type="button"
                onClick={() => handleOpenPerformance('analysis')}
                className="mt-1 text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
              >
                Open full chapter matrix →
              </button>
            </div>
          </section>

          {/* Paused / Ongoing Sessions */}
          {ongoingAttempts.length > 0 && (
            <section className="fluent-card overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3 bg-[#FAFAFA] dark:bg-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#BC4B09] dark:text-[#FAA06B]" />
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Paused &amp; Ongoing Sessions
                  </h2>
                </div>
                <span className="font-mono tabular-nums text-xs text-[#616161] dark:text-[#ADADAD]">
                  {ongoingAttempts.length} active
                </span>
              </div>

              <div className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {ongoingAttempts.map((att) => {
                  const answeredCount = Object.keys(att.answers || {}).length;
                  const totalQ = Math.max(
                    answeredCount,
                    att.correctCount + att.incorrectCount + att.unansweredCount,
                    1
                  );
                  const pct = Math.min(100, Math.round((answeredCount / totalQ) * 100));
                  const attTestObj = tests.find((t) => t.id === att.testId);
                  const canResume = !attTestObj || hasTestAccess(attTestObj);
                  return (
                    <div
                      key={att.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#242424] dark:text-white truncate">
                          {att.testTitle}
                        </p>
                        <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums mt-0.5">
                          {answeredCount}/{totalQ} answered ({pct}%) · Elapsed{' '}
                          {formatDuration(att.elapsedSeconds)} · Saved {formatDate(att.updatedAt)}
                        </p>
                      </div>
                      {canResume ? (
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              view: 'test-runner',
                              testId: att.testId,
                              resumeAttemptId: att.id,
                            })
                          }
                          className="fluent-btn-primary h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Resume Test
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPackageModal({ test: attTestObj })}
                          className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Unlock</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Progress Trend & Subject-Wise Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="lg:col-span-7 fluent-card p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Score &amp; Accuracy Progress
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    Score % and Accuracy % trend across your recent completed attempts
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenPerformance('analysis')}
                  className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Detailed Analysis
                </button>
              </div>

              {analytics.progressSeries.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-[#424242] dark:text-[#D6D6D6]">
                    Complete your first timed paper to unlock your progress chart.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'pyqs' })}
                    className="fluent-btn-primary mt-4 h-9 px-4 text-xs cursor-pointer"
                  >
                    Browse PYQ Papers
                  </button>
                </div>
              ) : (
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analytics.progressSeries.slice(-10)}>
                      <defs>
                        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F6CBD" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#0F6CBD" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#616161' }} />
                      <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: '#616161' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 6,
                          border: '1px solid #D1D1D1',
                          fontSize: 12,
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Area
                        type="monotone"
                        dataKey="scorePercent"
                        name="Score %"
                        stroke="#0F6CBD"
                        strokeWidth={2}
                        fill="url(#scoreGrad)"
                      />
                      <Line
                        type="monotone"
                        dataKey="accuracy"
                        name="Accuracy %"
                        stroke="#107C10"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>

            {/* Subject-Wise Performance */}
            <section className="lg:col-span-5 fluent-card p-5 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Subject-Wise Performance
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    Accuracy, net score, and avg pacing per subject
                  </p>
                </div>
                {weakestSubject && (
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        view: 'practice',
                        examId: targetExamId,
                        subject: weakestSubject.subject,
                      })
                    }
                    className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Drill {weakestSubject.subject}
                  </button>
                )}
              </div>

              {analytics.subjectPerformance.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
                  Attempt a mock test or PYQ paper to generate subject-wise accuracy and pacing benchmarks.
                </div>
              ) : (
                <div className="space-y-4">
                  {analytics.subjectPerformance.map((sub) => (
                    <div key={sub.subject} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#242424] dark:text-white">
                          {sub.subject}
                        </span>
                        <span className="font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                          <strong className="text-[#0F6CBD] dark:text-[#479EF5]">
                            {sub.accuracy}% acc
                          </strong>
                          {' · '}
                          {sub.score}/{sub.maxScore} ({sub.scorePercent}%) ·{' '}
                          {formatSecondsShort(sub.avgTimeSec)}/Q
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EBEBEB] dark:bg-[#333333] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            sub.accuracy >= 75
                              ? 'bg-[#107C10]'
                              : sub.accuracy >= 45
                              ? 'bg-[#0F6CBD]'
                              : 'bg-[#C50F1F]'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(2, sub.accuracy))}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                        {sub.correct} correct · {sub.incorrect} wrong · {sub.unanswered} skipped
                        {sub.negativeMarksLost > 0 ? ` · -${sub.negativeMarksLost} neg marks` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Weak & Strong Chapters Snapshot */}
          {analytics.allChapters.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <section className="fluent-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Priority Weak Chapters
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      Lowest accuracy chapters across your attempts
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenPerformance('analysis')}
                    className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>

                {analytics.weakChapters.length === 0 ? (
                  <p className="py-4 text-xs text-[#616161] dark:text-[#ADADAD]">
                    No weak chapters (&lt;45% accuracy) recorded yet. Keep practicing to sustain mastery!
                  </p>
                ) : (
                  <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                    {analytics.weakChapters.slice(0, 4).map((ch) => (
                      <div
                        key={ch.key}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#242424] dark:text-white truncate">
                            {ch.chapter}
                          </p>
                          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                            {ch.subject} · {ch.accuracy}% acc ({ch.correct}/{ch.attempted}) · Avg{' '}
                            {formatSecondsShort(ch.avgTimeSec)}/Q
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            navigate({
                              view: 'practice',
                              examId: targetExamId,
                              subject: ch.subject,
                              chapter: ch.chapter,
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline shrink-0 cursor-pointer"
                        >
                          <span>Drill</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="fluent-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Strongest Chapters
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      High-accuracy chapters (75%+) across your tests
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenPerformance('analysis')}
                    className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>

                {analytics.strongChapters.length === 0 ? (
                  <p className="py-4 text-xs text-[#616161] dark:text-[#ADADAD]">
                    Score 75%+ accuracy in attempted chapters to populate your strong chapters list.
                  </p>
                ) : (
                  <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                    {analytics.strongChapters.slice(0, 4).map((ch) => (
                      <div
                        key={ch.key}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#242424] dark:text-white truncate">
                            {ch.chapter}
                          </p>
                          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                            {ch.subject} · {ch.syllabusTrack} · {ch.correct}/{ch.attempted} right · Avg{' '}
                            {formatSecondsShort(ch.avgTimeSec)}/Q
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-[#107C10] dark:text-[#54B054] shrink-0">
                          {ch.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* Recommended Next Tests & Recent Attempts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="lg:col-span-5 fluent-card overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Recommended Next Papers
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Curated for {targetExam?.shortName || 'JEE'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'pyqs' })}
                  className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                >
                  All PYQs
                </button>
              </div>

              <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {recommendedTests.map((t) => {
                  const saved = isTestSaved(t.id);
                  const tMeta = resolveTestMetadata(t, exams, getQuestionsForTest(t, questions));
                  return (
                    <div
                      key={t.id}
                      className="px-5 py-3.5 flex items-start justify-between gap-3 hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[#242424] dark:text-white truncate">
                          {t.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                          {tMeta.sourceAndYear} · {tMeta.difficulty} · {tMeta.markingRule}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => void toggleSaveTest(t)}
                          aria-label={saved ? 'Unsave test' : 'Save test'}
                          className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current text-[#0F6CBD] dark:text-[#479EF5]' : ''}`} />
                        </button>
                        {hasTestAccess(t) ? (
                          <button
                            type="button"
                            onClick={() => navigate({ view: 'test-runner', testId: t.id })}
                            className="fluent-btn-primary px-3 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                          >
                            Start
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPackageModal({ test: t })}
                            className="fluent-btn-primary inline-flex items-center gap-1 px-2.5 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                          >
                            <Lock className="w-3 h-3" />
                            <span>Unlock</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="lg:col-span-7 fluent-card overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Recent Completed Attempts
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Click any report to inspect question-by-question timing &amp; solutions
                  </p>
                </div>
                {attempts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleOpenPerformance('history')}
                    className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Full history
                  </button>
                )}
              </div>

              {completedAttempts.length === 0 ? (
                <div className="p-10 text-center flex-1 flex flex-col items-center justify-center">
                  <p className="text-sm font-medium text-[#424242] dark:text-[#D6D6D6]">
                    No completed attempts recorded yet.
                  </p>
                  <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                    Your completed mock test scores, ranks, and detailed answer reports will appear here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-[13px]">
                    <thead>
                      <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                        <th className="text-left px-5 py-2.5 font-semibold">Test Paper</th>
                        <th className="text-right px-3 py-2.5 font-semibold">Score</th>
                        <th className="text-right px-3 py-2.5 font-semibold">Accuracy</th>
                        <th className="text-right px-3 py-2.5 font-semibold">Avg / Q</th>
                        <th className="text-right px-5 py-2.5 font-semibold">Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                      {completedAttempts.slice(0, 6).map((att) => {
                        const qTotal = Math.max(
                          1,
                          att.correctCount + att.incorrectCount + att.unansweredCount
                        );
                        const avgSec = Math.round(att.elapsedSeconds / qTotal);
                        return (
                          <tr
                            key={att.id}
                            className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                          >
                            <td className="px-5 py-3">
                              <p className="font-semibold text-[#242424] dark:text-white">
                                {att.testTitle}
                              </p>
                              <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                                {formatDate(att.updatedAt)} · {formatDuration(att.elapsedSeconds)}
                              </p>
                            </td>
                            <td className="px-3 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white">
                              {att.score}/{att.maxScore}
                            </td>
                            <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#107C10] dark:text-[#54B054]">
                              {att.accuracy}%
                            </td>
                            <td className="px-3 py-3 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                              {formatSecondsShort(avgSec)}
                            </td>
                            <td className="px-5 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => navigate({ view: 'results', attemptId: att.id })}
                                className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                              >
                                Open
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* ================= TAB: PERFORMANCE & ANALYSIS ================= */}
      {tab === 'analysis' && (
        <div className="space-y-6">
          {completedAttempts.length === 0 ? (
            <div className="fluent-card p-12 text-center space-y-3">
              <Activity className="w-8 h-8 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
              <h2 className="text-base font-semibold text-[#242424] dark:text-white">
                {attempts.some((a) => a.status === 'completed') && perfExamFilter !== 'all'
                  ? `No completed tests for ${activeExamLabel} yet`
                  : 'Complete a test to unlock full Performance & Analysis'}
              </h2>
              <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] max-w-lg mx-auto">
                {attempts.some((a) => a.status === 'completed') && perfExamFilter !== 'all'
                  ? `You have completed tests in other exams. Switch to All Exams to view them or attempt a ${activeExamLabel} paper.`
                  : 'Once you submit any JEE Main, JEE Advanced, or BITSAT mock or PYQ paper, this cockpit computes your score progression, subject-wise benchmarks, time-per-question pacing audit, and strong/weak chapter mastery matrix.'}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                {attempts.some((a) => a.status === 'completed') && perfExamFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setPerfExamFilter('all')}
                    className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
                  >
                    Show All Exams
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigate({ view: 'pyqs' })}
                  className="fluent-btn-primary px-4 py-2 text-xs cursor-pointer"
                >
                  Attempt a 2026 PYQ Paper
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'practice', examId: scopedExamId })}
                  className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
                >
                  Question Bank
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* 1. Modern KPI Strip with Trend Deltas & Sparkline */}
              <section className="fluent-card grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#EBEBEB] dark:divide-[#333333] overflow-hidden">
                <div className="p-4 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                        Avg Score %
                      </p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#2563EB] dark:text-[#60A5FA]">
                          {analytics.overall.avgScorePercent}%
                        </p>
                        {analytics.overall.scoreTrendDelta !== null &&
                          analytics.overall.scoreTrendDelta !== 0 && (
                            <span
                              className={`inline-flex items-center gap-0.5 font-mono tabular-nums text-[11px] font-semibold ${
                                analytics.overall.scoreTrendDelta > 0
                                  ? 'text-[#059669] dark:text-[#34D399]'
                                  : 'text-[#E11D48] dark:text-[#FB7185]'
                              }`}
                            >
                              {analytics.overall.scoreTrendDelta > 0 ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : (
                                <TrendingDown className="w-3 h-3" />
                              )}
                              {analytics.overall.scoreTrendDelta > 0 ? '+' : ''}
                              {analytics.overall.scoreTrendDelta}%
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                      Best {analytics.overall.bestScorePercent}%
                    </p>
                    {analytics.progressSeries.length >= 2 && (
                      <div className="w-20 shrink-0">
                        <MiniTrendSparkline
                          values={analytics.progressSeries.map((p) => p.scorePercent)}
                          height={28}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Overall Accuracy
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#059669] dark:text-[#34D399]">
                        {analytics.overall.overallAccuracy}%
                      </p>
                      {analytics.overall.accuracyTrendDelta !== null &&
                        analytics.overall.accuracyTrendDelta !== 0 && (
                          <span
                            className={`inline-flex items-center gap-0.5 font-mono tabular-nums text-[11px] font-semibold ${
                              analytics.overall.accuracyTrendDelta > 0
                                ? 'text-[#059669] dark:text-[#34D399]'
                                : 'text-[#E11D48] dark:text-[#FB7185]'
                            }`}
                          >
                            {analytics.overall.accuracyTrendDelta > 0 ? '+' : ''}
                            {analytics.overall.accuracyTrendDelta}%
                          </span>
                        )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    {analytics.overall.totalQuestionsSeen > 0 && (
                      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B]">
                        <div
                          className="h-full bg-[#059669] dark:bg-[#34D399]"
                          style={{
                            width: `${(analytics.overall.totalCorrect / analytics.overall.totalQuestionsSeen) * 100}%`,
                          }}
                        />
                        <div
                          className="h-full bg-[#E11D48] dark:bg-[#FB7185]"
                          style={{
                            width: `${(analytics.overall.totalIncorrect / analytics.overall.totalQuestionsSeen) * 100}%`,
                          }}
                        />
                      </div>
                    )}
                    <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {analytics.overall.totalCorrect}✓ · {analytics.overall.totalIncorrect}✗ ·{' '}
                      {analytics.overall.totalUnanswered}–
                    </p>
                  </div>
                </div>

                <div className="p-4 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Negative Marks Lost
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-2xl font-bold tracking-tight text-[#E11D48] dark:text-[#FB7185]">
                      -{analytics.overall.totalNegativeLost}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                    Across {analytics.overall.completedTests} test
                    {analytics.overall.completedTests === 1 ? '' : 's'}
                  </p>
                </div>

                <div className="p-4 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Avg Time / Question
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
                      {formatSecondsShort(analytics.pacing.overallAvgSec)}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                    Right {formatSecondsShort(analytics.pacing.avgCorrectSec)} · Wrong{' '}
                    {formatSecondsShort(analytics.pacing.avgWrongSec)}
                  </p>
                </div>

                <div className="p-4 col-span-2 lg:col-span-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                      Time Lost on Errors
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-2xl font-bold tracking-tight text-[#D97706] dark:text-[#FBBF24]">
                      {formatSecondsShort(analytics.pacing.wastedTimeSec)}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                    Study time: {formatDuration(analytics.overall.totalStudySeconds)}
                  </p>
                </div>
              </section>

              {/* 1B. Actionable Focus Strip + Section Switcher */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F3F4F6] dark:bg-[#1B1B1B] w-fit">
                  {(
                    [
                      { id: 'all', label: 'All Insights' },
                      { id: 'accuracy', label: 'Accuracy & Marks' },
                      { id: 'pacing', label: 'Speed & Pacing' },
                      { id: 'chapters', label: 'Chapters' },
                    ] as const
                  ).map((item) => {
                    const active = analysisSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAnalysisSection(item.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-[#2E2E2E] text-[#1A1A1A] dark:text-white shadow-xs font-semibold'
                            : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {(strongestSubject || priorityChapter || mistakes.length > 0) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                    {strongestSubject && (
                      <span>
                        Strongest:{' '}
                        <span className="font-semibold text-[#059669] dark:text-[#34D399]">
                          {strongestSubject.subject} ({strongestSubject.accuracy}%)
                        </span>
                      </span>
                    )}
                    {weakestSubject && (
                      <span>
                        Focus:{' '}
                        <span className="font-semibold text-[#D97706] dark:text-[#FBBF24]">
                          {weakestSubject.subject} ({weakestSubject.accuracy}%)
                        </span>
                      </span>
                    )}
                    {priorityChapter && (
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            view: 'practice',
                            examId: scopedExamId,
                            subject: priorityChapter.subject,
                            chapter: priorityChapter.chapter,
                          })
                        }
                        className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <span>Drill {priorityChapter.chapter}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                    {mistakes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleSelectTab('mistakes')}
                        className="inline-flex items-center gap-1 font-semibold text-[#E11D48] dark:text-[#FB7185] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <span>Review Mistakes ({mistakes.length})</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* 2. Hero Split: Score Trajectory + Subject Balance Profile */}
              {(analysisSection === 'all' || analysisSection === 'accuracy') && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <section className="lg:col-span-7 fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Score Trend vs Negative Marks
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Chronological Score % and Accuracy % curves with negative penalty bars and 75% target line.
                      </p>
                    </div>
                    <ScoreProgressComposedChart data={analytics.progressSeries} height={276} />
                  </section>

                  <section className="lg:col-span-5 fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Subject Balance Profile
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Accuracy %, Score %, and Attempt Rate % compared across subjects.
                      </p>
                    </div>
                    <SubjectRadarChart subjects={analytics.subjectPerformance} height={276} />
                  </section>
                </div>
              )}

              {/* 2B. Response Split + Chapter Mastery + Time Allocation */}
              {analysisSection === 'all' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <section className="fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Cumulative Response Split
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Outcome distribution across {analytics.overall.completedTests} test
                        {analytics.overall.completedTests === 1 ? '' : 's'}.
                      </p>
                    </div>
                    <ResponseSplitDonut
                      correct={analytics.overall.totalCorrect}
                      incorrect={analytics.overall.totalIncorrect}
                      unanswered={analytics.overall.totalUnanswered}
                      height={196}
                    />
                  </section>

                  <section className="fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Chapter Mastery Breakdown
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Strong, Developing, Weak &amp; Unattempted chapters.
                      </p>
                    </div>
                    <MasteryDistributionDonut slices={analytics.masteryDistribution} height={196} />
                  </section>

                  <section className="fluent-card p-5 space-y-3 md:col-span-2 lg:col-span-1">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Time Allocated by Subject
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Total minutes spent per subject across attempts.
                      </p>
                    </div>
                    <SubjectTimeShareChart subjects={analytics.subjectPerformance} height={224} />
                  </section>
                </div>
              )}

              {/* 2B-2. Marks Breakdown + Response/Mastery on Accuracy & Marks View */}
              {analysisSection === 'accuracy' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <section className="lg:col-span-7 fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Marks Earned vs Lost by Subject
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Compare positive marks gained, negative deductions, and unscored potential.
                      </p>
                    </div>
                    <MarksBreakdownChart subjects={analytics.subjectPerformance} height={260} />
                  </section>

                  <section className="lg:col-span-5 fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Cumulative Response Split
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Answers across {analytics.overall.completedTests} completed test
                        {analytics.overall.completedTests === 1 ? '' : 's'}.
                      </p>
                    </div>
                    <ResponseSplitDonut
                      correct={analytics.overall.totalCorrect}
                      incorrect={analytics.overall.totalIncorrect}
                      unanswered={analytics.overall.totalUnanswered}
                      height={196}
                    />
                  </section>
                </div>
              )}

              {/* 2C. Marks Breakdown + Difficulty + Format (All / Accuracy) */}
              {(analysisSection === 'all' || analysisSection === 'accuracy') && (
                <div
                  className={`grid grid-cols-1 ${
                    analysisSection === 'all' && analytics.questionTypeBreakdown.length > 1
                      ? 'lg:grid-cols-3'
                      : 'lg:grid-cols-2'
                  } gap-5`}
                >
                  {analysisSection === 'all' && (
                    <section className="fluent-card p-5 space-y-3">
                      <div>
                        <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                          Marks Earned vs Lost
                        </h2>
                        <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                          Positive marks, negative penalties &amp; unscored potential by subject.
                        </p>
                      </div>
                      <MarksBreakdownChart subjects={analytics.subjectPerformance} height={240} />
                    </section>
                  )}

                  <section className="fluent-card p-5 space-y-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Difficulty-Wise Accuracy
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Outcome counts stacked by level with your accuracy curve.
                      </p>
                    </div>
                    <DifficultyComposedChart data={analytics.difficultyBreakdown} height={240} />
                  </section>

                  {analytics.questionTypeBreakdown.length > 1 && (
                    <section className="fluent-card p-5 space-y-3">
                      <div>
                        <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                          Question Format Accuracy
                        </h2>
                        <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                          Accuracy across Single MCQ, Multi-Correct &amp; Numerical items.
                        </p>
                      </div>
                      <QuestionTypeBarChart data={analytics.questionTypeBreakdown} height={240} />
                    </section>
                  )}
                </div>
              )}

              {/* 2C-2. Speed & Pacing Graphs */}
              {(analysisSection === 'all' || analysisSection === 'pacing') && (
                <>
                  <div
                    className={`grid grid-cols-1 ${
                      analysisSection === 'pacing' ? 'lg:grid-cols-2' : ''
                    } gap-5`}
                  >
                    <section className="fluent-card p-5 space-y-3">
                      <div>
                        <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                          Time-to-Outcome Distribution
                        </h2>
                        <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                          See which time bucket yields peak accuracy versus guessing or time traps.
                        </p>
                      </div>
                      <TimeOutcomeBucketChart data={analytics.timeBuckets} height={248} />
                    </section>

                    {analysisSection === 'pacing' && (
                      <section className="fluent-card p-5 space-y-3">
                        <div>
                          <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                            Time Allocated by Subject
                          </h2>
                          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                            Minutes invested per subject compared against question count.
                          </p>
                        </div>
                        <SubjectTimeShareChart subjects={analytics.subjectPerformance} height={248} />
                      </section>
                    )}
                  </div>

                  <BlunderBreakdownCard
                    breakdown={analytics.blunderBreakdown}
                    title="Time-Spent & Blunder Breakdown"
                    subtitle={`Recurring rush blunders, time traps, and concept gaps across ${analytics.overall.completedTests} attempt${analytics.overall.completedTests === 1 ? '' : 's'}.`}
                  />
                </>
              )}

              {/* 2D. Chapter Speed vs Accuracy Quadrant Scatter */}
              {(analysisSection === 'all' ||
                analysisSection === 'pacing' ||
                analysisSection === 'chapters') && (
                <section className="fluent-card p-5 space-y-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Chapter Speed vs Accuracy Matrix
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      Each attempted chapter plotted by average seconds per question vs accuracy %. Prioritize slow, weak chapters first.
                    </p>
                  </div>
                  <ChapterQuadrantScatterChart
                    chapters={analytics.allChapters}
                    avgTimeBenchmarkSec={analytics.pacing.overallAvgSec}
                    height={292}
                  />
                </section>
              )}

              {/* 3. Detailed Subject-Wise Performance Table */}
              {(analysisSection === 'all' || analysisSection === 'accuracy') && (
                <section className="fluent-card overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-[#EBEBEB] dark:border-[#333333]">
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Subject-Wise Performance &amp; Pacing Summary
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] border-b border-[#EBEBEB] dark:border-[#333333]">
                          <th className="px-5 py-2.5 font-semibold">Subject</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Net Score</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Correct / Wrong / Skipped</th>
                          <th className="px-3 py-2.5 font-semibold w-44">Accuracy</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Neg. Lost</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Avg Time / Q</th>
                          <th className="px-5 py-2.5 font-semibold text-right">Total Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333] font-mono tabular-nums">
                        {analytics.subjectPerformance.map((s) => (
                          <tr key={s.subject} className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40">
                            <td className="px-5 py-3 font-sans font-semibold text-[#242424] dark:text-white">
                              {s.subject}
                            </td>
                            <td className="px-3 py-3 text-right font-semibold text-[#242424] dark:text-white">
                              {s.score}/{s.maxScore} ({s.scorePercent}%)
                            </td>
                            <td className="px-3 py-3 text-right">
                              <span className="text-[#059669] dark:text-[#34D399]">{s.correct}✓</span>
                              {' · '}
                              <span className="text-[#E11D48] dark:text-[#FB7185]">{s.incorrect}✗</span>
                              {' · '}
                              <span className="text-[#616161] dark:text-[#ADADAD]">{s.unanswered}–</span>
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="h-1.5 flex-1 rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B] overflow-hidden min-w-[64px]">
                                  <div
                                    className={`h-full rounded-full ${
                                      s.accuracy >= 75
                                        ? 'bg-[#059669] dark:bg-[#34D399]'
                                        : s.accuracy >= 45
                                        ? 'bg-[#2563EB] dark:bg-[#60A5FA]'
                                        : 'bg-[#E11D48] dark:bg-[#FB7185]'
                                    }`}
                                    style={{ width: `${Math.min(100, Math.max(0, s.accuracy))}%` }}
                                  />
                                </div>
                                <span className="font-semibold text-[#242424] dark:text-white w-10 text-right">
                                  {s.accuracy}%
                                </span>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-right text-[#E11D48] dark:text-[#FB7185]">
                              {s.negativeMarksLost > 0 ? `-${s.negativeMarksLost}` : '0'}
                            </td>
                            <td className="px-3 py-3 text-right text-[#242424] dark:text-[#E0E0E0]">
                              {formatSecondsShort(s.avgTimeSec)}
                            </td>
                            <td className="px-5 py-3 text-right text-[#616161] dark:text-[#ADADAD]">
                              {formatDuration(s.totalTimeSec)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* 4. Weak & Strong Chapters Mastery Matrix */}
              {(analysisSection === 'all' || analysisSection === 'chapters') && (
                <section className="fluent-card overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#EBEBEB] dark:border-[#333333] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                        Weak &amp; Strong Chapters Matrix ({filteredChapters.length})
                      </h2>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5 tabular-nums">
                        Strong (&ge;75%): {analytics.strongChapters.length} · Developing (45–74%):{' '}
                        {analytics.developingChapters.length} · Weak (&lt;45%):{' '}
                        {analytics.weakChapters.length}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={chapterSearch}
                          onChange={(e) => setChapterSearch(e.target.value)}
                          placeholder="Search chapters..."
                          aria-label="Search chapters"
                          className="fluent-input h-8 pl-8 pr-2.5 text-xs w-44"
                        />
                      </div>

                      {mistakes.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setTab('mistakes')}
                          className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-2.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                          <span>Mistake Notebook ({mistakes.length})</span>
                        </button>
                      )}

                      <select
                        value={chapterSubjectFilter}
                        onChange={(e) => setChapterSubjectFilter(e.target.value)}
                        aria-label="Filter chapters by subject"
                        className="fluent-input h-8 px-2.5 text-xs"
                      >
                        {chapterSubjects.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub === 'All' ? 'All Subjects' : sub}
                          </option>
                        ))}
                      </select>

                      <select
                        value={chapterStatusFilter}
                        onChange={(e) =>
                          setChapterStatusFilter(e.target.value as 'All' | ChapterMasteryStatus)
                        }
                        aria-label="Filter chapters by mastery"
                        className="fluent-input h-8 px-2.5 text-xs"
                      >
                        <option value="All">All Mastery Levels</option>
                        <option value="Weak">Weak (&lt;45%)</option>
                        <option value="Developing">Developing (45–74%)</option>
                        <option value="Strong">Strong (75%+)</option>
                        <option value="Unattempted">Unattempted</option>
                      </select>
                    </div>
                  </div>

                  {filteredChapters.length === 0 ? (
                    <div className="py-10 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
                      No chapters match this filter.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] border-b border-[#EBEBEB] dark:border-[#333333]">
                            <th className="px-5 py-2.5 font-semibold">Chapter &amp; Official Syllabus Unit</th>
                            <th className="px-3 py-2.5 font-semibold">Subject</th>
                            <th className="px-3 py-2.5 font-semibold text-right">Solved</th>
                            <th className="px-3 py-2.5 font-semibold text-right">Net Score</th>
                            <th className="px-3 py-2.5 font-semibold w-40">Accuracy</th>
                            <th className="px-3 py-2.5 font-semibold text-right">Avg Time / Q</th>
                            <th className="px-3 py-2.5 font-semibold">Status</th>
                            <th className="px-5 py-2.5 font-semibold text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                          {filteredChapters.map((ch) => (
                            <tr
                              key={ch.key}
                              className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40"
                            >
                              <td className="px-5 py-3">
                                <p className="font-semibold text-[#242424] dark:text-white">
                                  {ch.chapter}
                                </p>
                                <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                                  {ch.syllabusTrack} · {ch.syllabusUnit} ({ch.classLevel})
                                </p>
                              </td>
                              <td className="px-3 py-3 text-[#424242] dark:text-[#D6D6D6]">
                                {ch.subject}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                                {ch.correct}✓ · {ch.incorrect}✗ · {ch.unanswered}–
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                                {ch.score}/{ch.maxScore}
                              </td>
                              <td className="px-3 py-3">
                                {ch.attempted > 0 ? (
                                  <div className="flex items-center gap-2">
                                    <div className="h-1.5 flex-1 rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B] overflow-hidden min-w-[56px]">
                                      <div
                                        className={`h-full rounded-full ${
                                          ch.accuracy >= 75
                                            ? 'bg-[#059669] dark:bg-[#34D399]'
                                            : ch.accuracy >= 45
                                            ? 'bg-[#D97706] dark:bg-[#FBBF24]'
                                            : 'bg-[#E11D48] dark:bg-[#FB7185]'
                                        }`}
                                        style={{ width: `${Math.min(100, Math.max(0, ch.accuracy))}%` }}
                                      />
                                    </div>
                                    <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white w-9 text-right">
                                      {ch.accuracy}%
                                    </span>
                                  </div>
                                ) : (
                                  <span className="font-mono text-[#616161] dark:text-[#ADADAD]">—</span>
                                )}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                                {formatSecondsShort(ch.avgTimeSec)}
                              </td>
                              <td className="px-3 py-3">{renderMasteryLabel(ch.status)}</td>
                              <td className="px-5 py-3 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() =>
                                    navigate({
                                      view: 'practice',
                                      examId: scopedExamId,
                                      subject: ch.subject,
                                      chapter: ch.chapter,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
                                >
                                  <span>Drill Chapter</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* ================= TAB: MISTAKE NOTEBOOK ================= */}
      {tab === 'mistakes' && (
        <MistakeNotebookPanel
          mistakes={mistakes}
          completedTestCount={completedAttempts.length + completedQuizzes.length}
          targetExamId={scopedExamId}
        />
      )}

      {/* ================= TAB: COMPLETE ATTEMPT HISTORY ================= */}
      {tab === 'history' && (
        <div className="space-y-6">
          {scopedQuizzes.length > 0 && (
            <section className="fluent-card overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Custom Timed Quizzes ({scopedQuizzes.length})
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Chapter and topic drills saved directly to your account
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openQuizBuilder({ examId: scopedExamId })}
                  className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Timer className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                  <span>New Custom Quiz</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[13px]">
                  <thead>
                    <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                      <th className="text-left px-5 py-2.5 font-semibold">Quiz Title &amp; Scope</th>
                      <th className="text-left px-3 py-2.5 font-semibold">Status</th>
                      <th className="text-right px-3 py-2.5 font-semibold">Score</th>
                      <th className="text-right px-3 py-2.5 font-semibold">Accuracy</th>
                      <th className="text-right px-3 py-2.5 font-semibold">Date</th>
                      <th className="text-right px-5 py-2.5 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                    {scopedQuizzes.map((qz) => (
                      <tr key={qz.id} className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]">
                        <td className="px-5 py-3">
                          <p className="font-semibold text-[#242424] dark:text-white">{qz.title}</p>
                          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
                            {qz.subject} · {qz.chapter} · {qz.questionIds.length} Qs · {qz.durationMinutes} min
                          </p>
                        </td>
                        <td className="px-3 py-3 text-xs whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              qz.status === 'completed'
                                ? 'text-[#107C10] dark:text-[#54B054]'
                                : 'text-[#BC4B09] dark:text-[#F4A261]'
                            }`}
                          >
                            {qz.status === 'completed' ? 'Completed' : 'In Progress'}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white">
                          {qz.status === 'completed' ? `${qz.score}/${qz.maxScore}` : '—'}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                          {qz.status === 'completed' ? `${qz.accuracy}%` : '—'}
                        </td>
                        <td className="px-3 py-3 text-right text-xs text-[#616161] dark:text-[#ADADAD] tabular-nums whitespace-nowrap">
                          {formatDate(qz.updatedAt ?? qz.createdAt)}
                        </td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => navigate({ view: 'custom-quiz', quizId: qz.id })}
                              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                            >
                              {qz.status === 'completed' ? 'Review' : 'Resume'}
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${qz.title}`}
                              onClick={() => void deleteCustomQuiz(qz.id)}
                              className="text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] cursor-pointer"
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
            </section>
          )}
          <section className="fluent-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Complete Attempt History
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                Search and filter across all completed and paused JEE papers
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                  placeholder="Search test title..."
                  aria-label="Search attempt history"
                  className="fluent-input h-8 pl-8 pr-3 text-xs w-48"
                />
              </div>

              {mode !== 'performance' && (
                <select
                  value={historyExam}
                  onChange={(e) => setHistoryExam(e.target.value)}
                  aria-label="Filter by exam"
                  className="fluent-input h-8 px-2.5 text-xs"
                >
                  <option value="all">All Exams</option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.shortName}
                    </option>
                  ))}
                </select>
              )}

              <select
                value={historyStatus}
                onChange={(e) =>
                  setHistoryStatus(e.target.value as 'all' | 'completed' | 'in_progress')
                }
                aria-label="Filter by status"
                className="fluent-input h-8 px-2.5 text-xs"
              >
                <option value="all">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="in_progress">In Progress</option>
              </select>
            </div>
          </div>

          {attempts.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <p className="text-sm text-[#616161] dark:text-[#ADADAD]">
                You have not attempted any mock tests or PYQs yet.
              </p>
              <button
                type="button"
                onClick={() => navigate({ view: 'exams' })}
                className="fluent-btn-primary mt-4 h-9 px-4 text-xs cursor-pointer"
              >
                Browse Mock Tests
              </button>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-sm text-[#616161] dark:text-[#ADADAD]">
                No attempts match your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setHistoryQuery('');
                  setHistoryStatus('all');
                  setHistoryExam('all');
                  if (mode === 'performance') setPerfExamFilter('all');
                }}
                className="fluent-btn-secondary mt-3 h-8 px-3.5 text-xs cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                    <th className="text-left px-5 py-2.5 font-semibold">Test Paper &amp; Source</th>
                    <th className="text-left px-3 py-2.5 font-semibold">Status</th>
                    <th className="text-right px-3 py-2.5 font-semibold">Score</th>
                    <th className="text-right px-3 py-2.5 font-semibold">Accuracy</th>
                    <th className="text-right px-3 py-2.5 font-semibold">Avg / Q &amp; Time</th>
                    <th className="text-right px-3 py-2.5 font-semibold">Date</th>
                    <th className="text-right px-5 py-2.5 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                  {filteredHistory.map((att) => {
                    const testObj = tests.find((t) => t.id === att.testId);
                    const tMeta = testObj
                      ? resolveTestMetadata(testObj, exams, getQuestionsForTest(testObj, questions))
                      : null;
                    const qTotal = Math.max(
                      1,
                      att.correctCount + att.incorrectCount + att.unansweredCount
                    );
                    const avgSec = Math.round(att.elapsedSeconds / qTotal);
                    const scorePct =
                      att.maxScore > 0 ? Math.round((att.score / att.maxScore) * 100) : 0;

                    return (
                      <tr
                        key={att.id}
                        className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                      >
                        <td className="px-5 py-3">
                          <p className="font-semibold text-[#242424] dark:text-white">
                            {att.testTitle}
                          </p>
                          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                            {tMeta
                              ? `${tMeta.examName} · ${tMeta.sourceAndYear} · ${tMeta.syllabusTrack} · ${tMeta.markingRule}`
                              : att.examId}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-xs whitespace-nowrap">
                          {att.status === 'completed' ? (
                            <span className="inline-flex items-center gap-1.5 text-[#107C10] dark:text-[#54B054] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[#BC4B09] dark:text-[#FAA06B] font-semibold">
                              <Clock className="w-3.5 h-3.5" />
                              In Progress
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap">
                          {att.status === 'completed' ? (
                            <>
                              <span className="font-semibold">
                                {att.score}/{att.maxScore}
                              </span>
                              <span className="block text-[10px] text-[#616161] dark:text-[#ADADAD]">
                                {scorePct}%
                              </span>
                            </>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                          {att.status === 'completed' ? (
                            <>
                              <span className="font-semibold text-[#107C10] dark:text-[#54B054]">
                                {att.accuracy}%
                              </span>
                              <span className="block text-[10px] text-[#616161] dark:text-[#ADADAD]">
                                {att.correctCount}✓ · {att.incorrectCount}✗
                              </span>
                            </>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-xs text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                          <span>{formatSecondsShort(avgSec)}/Q</span>
                          <span className="block text-[10px]">
                            {formatDuration(att.elapsedSeconds)} total
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right text-xs text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                          {formatDate(att.updatedAt)}
                        </td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            {att.status === 'completed' ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => navigate({ view: 'results', attemptId: att.id })}
                                  className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                                >
                                  View Report
                                </button>
                                {!testObj || hasTestAccess(testObj) ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      navigate({ view: 'test-runner', testId: att.testId })
                                    }
                                    title="Re-attempt paper"
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                                  >
                                    <RotateCcw className="w-3 h-3" />
                                    <span>Retake</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => openPackageModal({ test: testObj })}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                                  >
                                    <Lock className="w-3 h-3" />
                                    <span>Unlock</span>
                                  </button>
                                )}
                              </>
                            ) : !testObj || hasTestAccess(testObj) ? (
                              <button
                                type="button"
                                onClick={() =>
                                  navigate({
                                    view: 'test-runner',
                                    testId: att.testId,
                                    resumeAttemptId: att.id,
                                  })
                                }
                                className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                              >
                                Resume
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openPackageModal({ test: testObj })}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                              >
                                <Lock className="w-3 h-3" />
                                <span>Unlock</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
        </div>
      )}

      {/* ================= TAB: SAVED TESTS ================= */}
      {tab === 'saved' && (
        <section className="fluent-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Saved Mock Tests &amp; Papers
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                Quickly launch any paper you bookmarked for focused revision
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs text-[#616161] dark:text-[#ADADAD]">
              {savedTests.length} saved
            </span>
          </div>

          {savedTests.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <Bookmark className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
              <p className="mt-3 text-sm font-semibold text-[#242424] dark:text-white">
                No saved papers yet
              </p>
              <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                Bookmark any JEE Main, JEE Advanced, or BITSAT mock test or PYQ paper to keep it handy here.
              </p>
              <button
                type="button"
                onClick={() => navigate({ view: 'exams' })}
                className="fluent-btn-primary mt-4 h-9 px-4 text-xs cursor-pointer"
              >
                Explore Tests
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
              {savedTests.map((saved) => {
                const testObj = tests.find((t) => t.id === saved.testId);
                const tMeta = testObj
                  ? resolveTestMetadata(testObj, exams, getQuestionsForTest(testObj, questions))
                  : null;
                return (
                  <div
                    key={saved.id}
                    className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-[#FAFAFA] dark:hover:bg-[#2A2A2A] transition-colors"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <p className="text-sm font-semibold text-[#242424] dark:text-white">
                        {saved.testTitle}
                      </p>
                      {testObj && tMeta ? (
                        <TestMetadataStrip
                          meta={tMeta}
                          durationMinutes={testObj.durationMinutes}
                          compact
                        />
                      ) : (
                        <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                          Saved {formatDate(saved.createdAt)}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {testObj && (
                        <button
                          type="button"
                          onClick={() => void toggleSaveTest(testObj)}
                          aria-label="Remove saved test"
                          className="p-2 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      {!testObj || hasTestAccess(testObj) ? (
                        <button
                          type="button"
                          onClick={() => navigate({ view: 'test-runner', testId: saved.testId })}
                          className="fluent-btn-primary h-8 px-3.5 text-xs whitespace-nowrap cursor-pointer"
                        >
                          Start Test
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPackageModal({ test: testObj })}
                          className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Unlock</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

    </div>
  );
}
