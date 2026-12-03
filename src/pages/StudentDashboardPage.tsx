import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  FolderKanban,
  Play,
  Search,
  Shield,
  Target,
  Timer,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { isAnswerCorrect } from '../data/seedCatalog';

type DashTab = 'overview' | 'history' | 'saved' | 'series';

function formatDate(val: unknown): string {
  if (!val) return 'Just now';
  if (typeof val === 'object' && val !== null && 'seconds' in val) {
    return new Date((val as { seconds: number }).seconds * 1000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  const d = new Date(String(val));
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0m';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m`;
  return `${seconds}s`;
}

export function StudentDashboardPage() {
  const {
    user,
    profile,
    isAdmin,
    signInWithGoogle,
    exams,
    tests,
    questions,
    testSeries,
    attempts,
    savedTests,
    payments,
    isTestSaved,
    toggleSaveTest,
    updateTargetExam,
    navigate,
  } = useApp();

  const [tab, setTab] = useState<DashTab>('overview');
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyStatus, setHistoryStatus] = useState<'all' | 'completed' | 'in_progress'>('all');
  const [historyExam, setHistoryExam] = useState<string>('all');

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

  const ongoingAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'in_progress'),
    [attempts]
  );

  const completedAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'completed'),
    [attempts]
  );

  const avgAccuracy = useMemo(() => {
    if (completedAttempts.length === 0) return 0;
    const sum = completedAttempts.reduce((acc, a) => acc + a.accuracy, 0);
    return Number((sum / completedAttempts.length).toFixed(1));
  }, [completedAttempts]);

  const totals = useMemo(() => {
    let correct = 0;
    let answered = 0;
    let totalSeconds = 0;
    let bestPercentile = 0;
    let bestRank: number | null = null;
    for (const a of completedAttempts) {
      correct += a.correctCount;
      answered += a.correctCount + a.incorrectCount;
      totalSeconds += a.elapsedSeconds || 0;
      if (a.percentile > bestPercentile) bestPercentile = a.percentile;
      if (bestRank === null || a.rank < bestRank) bestRank = a.rank;
    }
    for (const a of ongoingAttempts) {
      totalSeconds += a.elapsedSeconds || 0;
    }
    return { correct, answered, totalSeconds, bestPercentile, bestRank };
  }, [completedAttempts, ongoingAttempts]);

  const progressTrendData = useMemo(() => {
    return [...completedAttempts]
      .reverse()
      .slice(-10)
      .map((a, idx) => ({
        label: `Test ${idx + 1}`,
        title: a.testTitle,
        accuracy: a.accuracy,
        scorePct: Math.round((Math.max(0, a.score) / Math.max(1, a.maxScore)) * 100),
      }));
  }, [completedAttempts]);

  // Real PCM subject mastery computed from completed attempts + question bank
  const subjectMastery = useMemo(() => {
    const subjects = targetExam?.subjects?.length
      ? targetExam.subjects
      : ['Physics', 'Chemistry', 'Mathematics'];
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const stats = new Map<string, { correct: number; attempted: number }>();
    for (const s of subjects) {
      stats.set(s, { correct: 0, attempted: 0 });
    }
    for (const att of completedAttempts) {
      for (const [qId, chosenVal] of Object.entries(att.answers || {})) {
        const q = qMap.get(qId);
        if (!q) continue;
        const entry = stats.get(q.subject) || { correct: 0, attempted: 0 };
        entry.attempted += 1;
        if (isAnswerCorrect(q, chosenVal)) entry.correct += 1;
        stats.set(q.subject, entry);
      }
    }
    return subjects.map((subject) => {
      const s = stats.get(subject) || { correct: 0, attempted: 0 };
      const accuracy = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
      return { subject, correct: s.correct, attempted: s.attempted, accuracy };
    });
  }, [completedAttempts, questions, targetExam]);

  const weakestSubject = useMemo(() => {
    const attemptedSubjects = subjectMastery.filter((s) => s.attempted > 0);
    if (attemptedSubjects.length === 0) return null;
    return [...attemptedSubjects].sort((a, b) => a.accuracy - b.accuracy)[0];
  }, [subjectMastery]);

  // Recommended next tests for the student's target exam (unattempted prioritized)
  const recommendedTests = useMemo(() => {
    const completedIds = new Set(completedAttempts.map((a) => a.testId));
    const examTests = tests.filter((t) => t.examId === targetExamId);
    const unattempted = examTests.filter((t) => !completedIds.has(t.id));
    const pool = unattempted.length > 0 ? unattempted : examTests;
    return pool.slice(0, 4);
  }, [tests, targetExamId, completedAttempts]);

  const nextActionTest = recommendedTests[0] || tests[0];

  const enrolledSeriesList = useMemo(() => {
    const activeIds = new Set(
      payments.filter((p) => p.status === 'completed').map((p) => p.seriesId)
    );
    return testSeries.filter((s) => activeIds.has(s.id));
  }, [payments, testSeries]);

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return attempts.filter((att) => {
      if (historyStatus !== 'all' && att.status !== historyStatus) return false;
      if (historyExam !== 'all' && att.examId !== historyExam) return false;
      if (q && !att.testTitle.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [attempts, historyQuery, historyStatus, historyExam]);

  const tabs: {
    id: DashTab;
    label: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'history', label: 'Attempt History', count: attempts.length, icon: Clock },
    { id: 'saved', label: 'Saved Tests', count: savedTests.length, icon: Bookmark },
    { id: 'series', label: 'Enrolled Series', count: enrolledSeriesList.length, icon: FolderKanban },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Command Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            {targetExam?.name || 'JEE Preparation'} · {user ? user.email : 'Guest Session'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white truncate">
            {user
              ? `Welcome back, ${profile?.displayName || user.displayName || 'Student'}`
              : 'My Dashboard'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {user && exams.length > 0 && (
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
          )}

          {ongoingAttempts[0] ? (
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
          ) : nextActionTest ? (
            <button
              type="button"
              onClick={() => navigate({ view: 'test-runner', testId: nextActionTest.id })}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Start Next Mock</span>
            </button>
          ) : null}

          {isAdmin && (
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
              Sync your JEE preparation history across devices
            </h2>
            <p className="mt-0.5 text-xs text-[#424242] dark:text-[#D6D6D6]">
              Sign in with Google to permanently save mock test attempts, paused sessions, bookmarked papers, and enrolled series.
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
        aria-label="Dashboard sections"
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
              onClick={() => setTab(item.id)}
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
          {/* Unified 4-Column Fluent KPI Strip (Single-Elevation, Divided) */}
          <section className="fluent-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Tests Completed</span>
                <CheckCircle2 className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {completedAttempts.length}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {ongoingAttempts.length} ongoing · {savedTests.length} saved
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Average Accuracy</span>
                <Target className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
              </div>
              <p
                className={`mt-2 font-mono tabular-nums text-2xl font-bold ${
                  avgAccuracy >= 70
                    ? 'text-[#107C10] dark:text-[#54B054]'
                    : avgAccuracy > 0
                    ? 'text-[#BC4B09] dark:text-[#FAA06B]'
                    : 'text-[#242424] dark:text-white'
                }`}
              >
                {completedAttempts.length > 0 ? `${avgAccuracy}%` : '—'}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {totals.answered > 0
                  ? `${totals.correct}/${totals.answered} questions correct`
                  : 'Complete a test to track'}
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Best Percentile</span>
                <Award className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {totals.bestPercentile > 0 ? `${totals.bestPercentile}%` : '—'}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {totals.bestRank !== null
                  ? `Best rank #${totals.bestRank.toLocaleString()}`
                  : 'Highest recorded standing'}
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-medium">Exam Time Logged</span>
                <Timer className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {formatDuration(totals.totalSeconds)}
              </p>
              <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                {enrolledSeriesList.length} enrolled{' '}
                {enrolledSeriesList.length === 1 ? 'series' : 'series'}
              </p>
            </div>
          </section>

          {/* Ongoing / Paused Tests Banner (if any) */}
          {ongoingAttempts.length > 0 && (
            <section className="fluent-card overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3 bg-[#FAFAFA] dark:bg-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#BC4B09] dark:text-[#FAA06B]" />
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Paused & Ongoing Sessions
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
                  return (
                    <div
                      key={att.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#2A2A2A] transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#242424] dark:text-white truncate">
                          {att.testTitle}
                        </p>
                        <div className="mt-1.5 flex items-center gap-3">
                          <div className="w-32 h-1.5 rounded-full bg-[#E6E6E6] dark:bg-[#383838] overflow-hidden shrink-0">
                            <div
                              className="h-full rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                            {answeredCount} answered · {formatDuration(att.elapsedSeconds)} elapsed ·{' '}
                            {formatDate(att.updatedAt)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigate({
                            view: 'test-runner',
                            testId: att.testId,
                            resumeAttemptId: att.id,
                          })
                        }
                        className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Resume</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Analytics Row: Performance Trend (7 cols) + PCM Subject Mastery (5 cols) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Performance Trend Chart */}
            <section className="xl:col-span-7 fluent-card p-5 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Accuracy & Score Trajectory
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Percentage accuracy and normalized score across your last 10 evaluated papers
                  </p>
                </div>
                {progressTrendData.length > 0 && (
                  <div className="flex items-center gap-4 text-xs text-[#616161] dark:text-[#ADADAD] shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#107C10]" />
                      Accuracy %
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#0F6CBD]" />
                      Score %
                    </span>
                  </div>
                )}
              </div>

              {progressTrendData.length === 0 ? (
                <div className="mt-5 flex-1 min-h-[230px] flex flex-col items-center justify-center py-8 px-6 text-center border border-dashed border-[#D1D1D1] dark:border-[#474747] rounded-md bg-[#FAFAFA] dark:bg-[#1F1F1F]/60">
                  <TrendingUp className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5]" />
                  <p className="mt-3 text-sm font-semibold text-[#242424] dark:text-white">
                    No trend data yet
                  </p>
                  <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD] max-w-sm">
                    Complete your first {targetExam?.shortName || 'JEE'} mock test or PYQ paper to plot your accuracy and score progression over time.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ view: 'exam-detail', examId: targetExamId, tab: 'mocks' })
                    }
                    className="fluent-btn-primary mt-4 h-9 px-4 text-xs cursor-pointer"
                  >
                    Take First Mock Test
                  </button>
                </div>
              ) : (
                <div className="mt-4 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={progressTrendData}
                      margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="dashAccFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#107C10" stopOpacity={0.18} />
                          <stop offset="95%" stopColor="#107C10" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="dashScoreFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F6CBD" stopOpacity={0.18} />
                          <stop offset="95%" stopColor="#0F6CBD" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#9E9E9E" opacity={0.22} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#707070' }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#707070' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '6px',
                          border: '1px solid #D1D1D1',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="accuracy"
                        name="Accuracy %"
                        stroke="#107C10"
                        strokeWidth={2.25}
                        fill="url(#dashAccFill)"
                        dot={{ r: 3.5 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="scorePct"
                        name="Score %"
                        stroke="#0F6CBD"
                        strokeWidth={2.25}
                        fill="url(#dashScoreFill)"
                        dot={{ r: 3.5 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>

            {/* Subject Mastery Breakdown (Physics, Chemistry, Mathematics) */}
            <section className="xl:col-span-5 fluent-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                      Subject Mastery (PCM)
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                      Real accuracy calculated across all evaluated responses
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'practice', examId: targetExamId })}
                    className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Topic Drills
                  </button>
                </div>

                <div className="mt-5 space-y-4">
                  {subjectMastery.map((item) => {
                    const barColor =
                      item.attempted === 0
                        ? 'bg-[#D1D1D1] dark:bg-[#474747]'
                        : item.accuracy >= 75
                        ? 'bg-[#107C10] dark:bg-[#54B054]'
                        : item.accuracy >= 50
                        ? 'bg-[#0F6CBD] dark:bg-[#479EF5]'
                        : 'bg-[#BC4B09] dark:bg-[#FAA06B]';

                    return (
                      <div key={item.subject}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-semibold text-[#242424] dark:text-white">
                            {item.subject}
                          </span>
                          <span className="font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                            {item.attempted > 0
                              ? `${item.accuracy}% · ${item.correct}/${item.attempted} correct`
                              : 'Not attempted yet'}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#EBEBEB] dark:bg-[#333333] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${item.attempted > 0 ? Math.max(4, item.accuracy) : 0}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3">
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  {weakestSubject
                    ? `Focus area: ${weakestSubject.subject} (${weakestSubject.accuracy}% accuracy)`
                    : `Build subject fluency with ${targetExam?.shortName || 'JEE'} chapter drills`}
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'practice', examId: targetExamId })}
                  className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                  <span>Practice</span>
                </button>
              </div>
            </section>
          </div>

          {/* Bottom Split: Recommended Next Papers + Recent Completed DataGrid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Recommended Next Papers for Target Track */}
            <section className="xl:col-span-5 fluent-card overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Recommended for {targetExam?.shortName || 'JEE'}
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Next mocks and official PYQ papers to attempt
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'exam-detail', examId: targetExamId })}
                  className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                >
                  All papers
                </button>
              </div>

              <div className="divide-y divide-[#E0E0E0] dark:divide-[#383838] flex-1">
                {recommendedTests.map((t) => {
                  const saved = isTestSaved(t.id);
                  const typeLabel =
                    t.type === 'pyq'
                      ? `PYQ ${t.year || ''}`.trim()
                      : t.type === 'mock_subject'
                      ? 'Subject Drill'
                      : 'Full Mock';
                  return (
                    <div
                      key={t.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAFAFA] dark:hover:bg-[#2A2A2A] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#242424] dark:text-white truncate">
                          {t.title}
                        </p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums mt-0.5">
                          {typeLabel} · {t.durationMinutes}m · {t.totalMarks} marks · {t.difficulty}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => void toggleSaveTest(t)}
                          aria-label={saved ? 'Remove bookmark' : 'Bookmark test'}
                          className={`w-8 h-8 inline-flex items-center justify-center rounded border transition-colors cursor-pointer ${
                            saved
                              ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                              : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate({ view: 'test-runner', testId: t.id })}
                          className="fluent-btn-primary h-8 px-3 text-xs whitespace-nowrap cursor-pointer"
                        >
                          Start
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Completed Attempts Fluent DataGrid */}
            <section className="xl:col-span-7 fluent-card overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                    Recent Completed Tests
                  </h2>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                    Latest evaluated papers with score, accuracy, and rank
                  </p>
                </div>
                {completedAttempts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTab('history')}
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
                        <th className="text-right px-4 py-2.5 font-semibold">Score</th>
                        <th className="text-right px-4 py-2.5 font-semibold">Accuracy</th>
                        <th className="text-right px-4 py-2.5 font-semibold">Rank</th>
                        <th className="text-right px-5 py-2.5 font-semibold">Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                      {completedAttempts.slice(0, 6).map((att) => (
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
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white">
                            {att.score}/{att.maxScore}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#107C10] dark:text-[#54B054]">
                            {att.accuracy}%
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                            #{att.rank.toLocaleString()}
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
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* ================= TAB: COMPLETE ATTEMPT HISTORY ================= */}
      {tab === 'history' && (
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
                    <th className="text-left px-5 py-2.5 font-semibold">Test Paper</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Status</th>
                    <th className="text-right px-4 py-2.5 font-semibold">Score</th>
                    <th className="text-right px-4 py-2.5 font-semibold">Accuracy</th>
                    <th className="text-right px-4 py-2.5 font-semibold">Time</th>
                    <th className="text-right px-4 py-2.5 font-semibold">Date</th>
                    <th className="text-right px-5 py-2.5 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                  {filteredHistory.map((att) => {
                    const examObj = exams.find((e) => e.id === att.examId);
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
                            {examObj?.shortName || att.examId} ·{' '}
                            {att.testType === 'pyq'
                              ? 'PYQ Paper'
                              : att.testType === 'mock_subject'
                              ? 'Subject Drill'
                              : 'Full Mock'}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs whitespace-nowrap">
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
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap">
                          {att.status === 'completed' ? `${att.score}/${att.maxScore}` : '—'}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                          {att.status === 'completed' ? `${att.accuracy}%` : '—'}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                          {formatDuration(att.elapsedSeconds)}
                        </td>
                        <td className="px-4 py-3 text-right text-xs text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                          {formatDate(att.updatedAt)}
                        </td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          {att.status === 'completed' ? (
                            <button
                              type="button"
                              onClick={() => navigate({ view: 'results', attemptId: att.id })}
                              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                            >
                              View Report
                            </button>
                          ) : (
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
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* ================= TAB: SAVED TESTS ================= */}
      {tab === 'saved' && (
        <section className="fluent-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Saved Mock Tests & Papers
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
                Bookmark any JEE Main or JEE Advanced mock test or PYQ paper to keep it handy here.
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
                const examObj = exams.find((e) => e.id === saved.examId);
                return (
                  <div
                    key={saved.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFAFA] dark:hover:bg-[#2A2A2A] transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#242424] dark:text-white">
                        {saved.testTitle}
                      </p>
                      <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5 font-mono tabular-nums">
                        {examObj?.shortName || saved.examId} · Saved {formatDate(saved.createdAt)}
                        {testObj
                          ? ` · ${testObj.durationMinutes} min · ${testObj.totalMarks} marks · ${testObj.difficulty}`
                          : ''}
                      </p>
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
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'test-runner', testId: saved.testId })}
                        className="fluent-btn-primary h-8 px-3.5 text-xs whitespace-nowrap cursor-pointer"
                      >
                        Start Test
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ================= TAB: ENROLLED TEST SERIES ================= */}
      {tab === 'series' && (
        <section className="fluent-card p-5">
          <div className="pb-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Enrolled Test Series
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                Active JEE Main and JEE Advanced test series unlocked on your account
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'test-series' })}
              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
            >
              Browse all series
            </button>
          </div>

          {enrolledSeriesList.length === 0 ? (
            <div className="py-12 text-center">
              <FolderKanban className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
              <p className="mt-3 text-sm font-semibold text-[#242424] dark:text-white">
                No active series enrollments
              </p>
              <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
                Enroll in a free or full-season JEE Main / JEE Advanced series to unlock structured schedules.
              </p>
              <button
                type="button"
                onClick={() => navigate({ view: 'test-series' })}
                className="fluent-btn-primary mt-4 h-9 px-4 text-xs cursor-pointer"
              >
                Browse Test Series
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledSeriesList.map((s) => {
                const examObj = exams.find((e) => e.id === s.examId);
                return (
                  <div
                    key={s.id}
                    className="fluent-card-interactive p-5 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                        {examObj?.shortName || s.examId} · Active · {s.totalTests} tests
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-[#242424] dark:text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({ view: 'exam-detail', examId: s.examId, tab: 'mocks' })
                      }
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                    >
                      <span>Open Series Tests</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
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
