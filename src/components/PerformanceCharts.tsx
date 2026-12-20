import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  AttemptProgressPoint,
  ChapterPerformanceMetric,
  CumulativeScorePoint,
  DifficultyPerformanceMetric,
  formatSecondsShort,
  MasteryDistributionSlice,
  QuestionTypePerformanceMetric,
  SubjectPerformanceMetric,
  TimeBucketMetric,
} from '../utils/performanceAnalytics';

const CHART_COLORS = {
  blue: '#0F6CBD',
  blueDark: '#479EF5',
  green: '#107C10',
  greenDark: '#54B054',
  red: '#C50F1F',
  redDark: '#F1707B',
  amber: '#BC4B09',
  amberDark: '#F4A261',
  slate: '#8A8A8A',
  slateDark: '#9CA3AF',
  teal: '#038387',
  tealDark: '#4FB0B3',
};

function useChartPalette() {
  const { theme } = useApp();
  const isDark = theme === 'dark';
  return {
    isDark,
    grid: isDark ? '#333333' : '#E5E5E5',
    axis: isDark ? '#ADADAD' : '#616161',
    blue: isDark ? CHART_COLORS.blueDark : CHART_COLORS.blue,
    green: isDark ? CHART_COLORS.greenDark : CHART_COLORS.green,
    red: isDark ? CHART_COLORS.redDark : CHART_COLORS.red,
    amber: isDark ? CHART_COLORS.amberDark : CHART_COLORS.amber,
    slate: isDark ? CHART_COLORS.slateDark : CHART_COLORS.slate,
    teal: isDark ? CHART_COLORS.tealDark : CHART_COLORS.teal,
    tooltipBg: isDark ? '#242424' : '#FFFFFF',
    tooltipBorder: isDark ? '#424242' : '#D1D1D1',
    tooltipText: isDark ? '#FFFFFF' : '#242424',
  };
}

function ChartTooltipBox({
  title,
  subtitle,
  rows,
}: {
  title: string;
  subtitle?: string;
  rows: Array<{ label: string; value: string; color?: string }>;
}) {
  return (
    <div className="rounded border border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] px-3 py-2 shadow-md text-xs space-y-1 max-w-[260px]">
      <p className="font-semibold text-[#242424] dark:text-white leading-snug">{title}</p>
      {subtitle && (
        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] truncate">{subtitle}</p>
      )}
      <div className="space-y-0.5 pt-0.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 font-mono tabular-nums text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5 font-sans text-[#616161] dark:text-[#ADADAD]">
              {row.color && (
                <span
                  className="w-2 h-2 rounded-xs shrink-0"
                  style={{ backgroundColor: row.color }}
                />
              )}
              {row.label}
            </span>
            <span className="font-semibold text-[#242424] dark:text-white">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 1. RESPONSE SPLIT DONUT ---------------- */
export function ResponseSplitDonut({
  correct,
  incorrect,
  unanswered,
  height = 220,
}: {
  correct: number;
  incorrect: number;
  unanswered: number;
  height?: number;
}) {
  const palette = useChartPalette();
  const total = correct + incorrect + unanswered;
  const attempted = correct + incorrect;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  const data = useMemo(
    () =>
      [
        { name: 'Correct', value: correct, color: palette.green },
        { name: 'Incorrect', value: incorrect, color: palette.red },
        { name: 'Skipped', value: unanswered, color: palette.slate },
      ].filter((d) => d.value > 0),
    [correct, incorrect, unanswered, palette.green, palette.red, palette.slate]
  );

  if (total === 0) {
    return (
      <div className="h-[220px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No response data available yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="86%"
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const item = payload[0].payload as { name: string; value: number; color: string };
                const pct = Math.round((item.value / total) * 100);
                return (
                  <ChartTooltipBox
                    title={item.name}
                    rows={[
                      { label: 'Questions', value: String(item.value), color: item.color },
                      { label: 'Share of Paper', value: `${pct}%` },
                    ]}
                  />
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white leading-none">
            {accuracy}%
          </span>
          <span className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">Accuracy</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#EBEBEB] dark:border-[#333333] text-center">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: palette.green }} />
            Correct
          </p>
          <p className="mt-0.5 font-mono tabular-nums text-sm font-bold text-[#107C10] dark:text-[#54B054]">
            {correct} ({Math.round((correct / total) * 100)}%)
          </p>
        </div>
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: palette.red }} />
            Incorrect
          </p>
          <p className="mt-0.5 font-mono tabular-nums text-sm font-bold text-[#C50F1F] dark:text-[#F1707B]">
            {incorrect} ({Math.round((incorrect / total) * 100)}%)
          </p>
        </div>
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            <span className="w-2 h-2 rounded-xs" style={{ backgroundColor: palette.slate }} />
            Skipped
          </p>
          <p className="mt-0.5 font-mono tabular-nums text-sm font-bold text-[#616161] dark:text-[#ADADAD]">
            {unanswered} ({Math.round((unanswered / total) * 100)}%)
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. CHAPTER MASTERY DONUT ---------------- */
export function MasteryDistributionDonut({
  slices,
  height = 220,
}: {
  slices: MasteryDistributionSlice[];
  height?: number;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const strongCount = slices.find((s) => s.name === 'Strong')?.value ?? 0;

  if (total === 0) {
    return (
      <div className="h-[220px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No chapter breakdown available yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="86%"
              paddingAngle={2}
              strokeWidth={0}
            >
              {slices.map((s) => (
                <Cell key={s.name} fill={s.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const item = payload[0].payload as MasteryDistributionSlice;
                return (
                  <ChartTooltipBox
                    title={`${item.name} Chapters`}
                    rows={[
                      { label: 'Chapters', value: String(item.value), color: item.color },
                      { label: 'Share', value: `${Math.round((item.value / total) * 100)}%` },
                    ]}
                  />
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white leading-none">
            {strongCount}/{total}
          </span>
          <span className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">Strong</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 border-t border-[#EBEBEB] dark:border-[#333333] text-xs">
        {slices.map((s) => (
          <div key={s.name} className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-[#616161] dark:text-[#ADADAD]">{s.name}:</span>
            <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 3. CUMULATIVE SCORE CURVE (AREA) ---------------- */
export function CumulativeScoreAreaChart({
  data,
  height = 240,
}: {
  data: CumulativeScorePoint[];
  height?: number;
}) {
  const palette = useChartPalette();

  if (data.length === 0) {
    return (
      <div className="h-[240px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No question progression available yet.
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="famralCumScoreFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={palette.blue} stopOpacity={0.28} />
              <stop offset="95%" stopColor={palette.blue} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: palette.axis }}
            interval={data.length > 35 ? Math.floor(data.length / 10) : 'preserveStartEnd'}
          />
          <YAxis tick={{ fontSize: 11, fill: palette.axis }} />
          <ReferenceLine y={0} stroke={palette.axis} strokeOpacity={0.5} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const pt = payload[0].payload as CumulativeScorePoint;
              const outcomeText =
                pt.outcome === 'correct'
                  ? 'Correct'
                  : pt.outcome === 'incorrect'
                  ? 'Incorrect'
                  : 'Skipped';
              const outcomeColor =
                pt.outcome === 'correct'
                  ? palette.green
                  : pt.outcome === 'incorrect'
                  ? palette.red
                  : palette.slate;
              return (
                <ChartTooltipBox
                  title={`${pt.label} · ${pt.subject}`}
                  subtitle={pt.chapter}
                  rows={[
                    { label: 'Outcome', value: outcomeText, color: outcomeColor },
                    {
                      label: 'Marks Change',
                      value: pt.marksAwarded > 0 ? `+${pt.marksAwarded}` : String(pt.marksAwarded),
                    },
                    {
                      label: 'Running Score',
                      value: `${pt.runningScore} / ${pt.maxPossibleSoFar}`,
                      color: palette.blue,
                    },
                  ]}
                />
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="runningScore"
            name="Cumulative Score"
            stroke={palette.blue}
            strokeWidth={2}
            fill="url(#famralCumScoreFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 4. SUBJECT BALANCE RADAR CHART ---------------- */
export function SubjectRadarChart({
  subjects,
  height = 250,
}: {
  subjects: SubjectPerformanceMetric[];
  height?: number;
}) {
  const palette = useChartPalette();

  const radarData = useMemo(
    () =>
      subjects.map((s) => ({
        subject: s.subject,
        accuracy: s.accuracy,
        scorePercent: Math.max(0, s.scorePercent),
        attemptRate: s.total > 0 ? Math.round((s.attempted / s.total) * 100) : 0,
      })),
    [subjects]
  );

  if (subjects.length === 0) {
    return (
      <div className="h-[240px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No subject data available.
      </div>
    );
  }

  // Fallback for < 3 subjects so we never draw a degenerate 1- or 2-point radar polygon
  if (subjects.length < 3) {
    return (
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={radarData} layout="vertical" barGap={4} margin={{ left: 10, right: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} horizontal={false} />
            <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: palette.axis }} />
            <YAxis type="category" dataKey="subject" width={88} tick={{ fontSize: 11, fill: palette.axis }} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as (typeof radarData)[number];
                return (
                  <ChartTooltipBox
                    title={d.subject}
                    rows={[
                      { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.green },
                      { label: 'Score %', value: `${d.scorePercent}%`, color: palette.blue },
                      { label: 'Attempt Rate', value: `${d.attemptRate}%`, color: palette.teal },
                    ]}
                  />
                );
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="accuracy" name="Accuracy %" fill={palette.green} radius={[0, 3, 3, 0]} />
            <Bar dataKey="scorePercent" name="Score %" fill={palette.blue} radius={[0, 3, 3, 0]} />
            <Bar dataKey="attemptRate" name="Attempt Rate %" fill={palette.teal} radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarData} outerRadius="72%">
          <PolarGrid stroke={palette.grid} />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: palette.axis }} />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: palette.axis }}
            axisLine={false}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof radarData)[number];
              return (
                <ChartTooltipBox
                  title={d.subject}
                  rows={[
                    { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.green },
                    { label: 'Score %', value: `${d.scorePercent}%`, color: palette.blue },
                    { label: 'Attempt Rate', value: `${d.attemptRate}%`, color: palette.teal },
                  ]}
                />
              );
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Radar
            name="Accuracy %"
            dataKey="accuracy"
            stroke={palette.green}
            fill={palette.green}
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Radar
            name="Score %"
            dataKey="scorePercent"
            stroke={palette.blue}
            fill={palette.blue}
            fillOpacity={0.18}
            strokeWidth={2}
          />
          <Radar
            name="Attempt Rate %"
            dataKey="attemptRate"
            stroke={palette.teal}
            fill={palette.teal}
            fillOpacity={0.1}
            strokeWidth={1.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 5. MARKS BREAKDOWN (POSITIVE / NEGATIVE / UNSCORED) ---------------- */
export function MarksBreakdownChart({
  subjects,
  height = 240,
}: {
  subjects: SubjectPerformanceMetric[];
  height?: number;
}) {
  const palette = useChartPalette();

  const data = useMemo(
    () =>
      subjects.map((s) => ({
        subject: s.subject,
        earned: s.grossPositiveMarks,
        lost: s.negativeMarksLost,
        leftOnTable: Math.max(0, Number((s.maxScore - s.grossPositiveMarks).toFixed(2))),
        netScore: s.score,
        maxScore: s.maxScore,
      })),
    [subjects]
  );

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
          <XAxis dataKey="subject" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis tick={{ fontSize: 11, fill: palette.axis }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof data)[number];
              return (
                <ChartTooltipBox
                  title={d.subject}
                  rows={[
                    { label: 'Positive Earned', value: `+${d.earned}`, color: palette.green },
                    { label: 'Negative Lost', value: `-${d.lost}`, color: palette.red },
                    { label: 'Missed Potential', value: `${d.leftOnTable}`, color: palette.slate },
                    { label: 'Net Score', value: `${d.netScore} / ${d.maxScore}`, color: palette.blue },
                  ]}
                />
              );
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="earned" name="Positive (+)" fill={palette.green} radius={[3, 3, 0, 0]} />
          <Bar dataKey="lost" name="Negative (-)" fill={palette.red} radius={[3, 3, 0, 0]} />
          <Bar
            dataKey="leftOnTable"
            name="Unscored Potential"
            fill={palette.slate}
            fillOpacity={0.5}
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 6. DIFFICULTY ACCURACY & VOLUME (COMPOSED CHART) ---------------- */
export function DifficultyComposedChart({
  data,
  height = 240,
}: {
  data: DifficultyPerformanceMetric[];
  height?: number;
}) {
  const palette = useChartPalette();

  if (data.length === 0) {
    return (
      <div className="h-[240px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No difficulty breakdown available.
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
          <XAxis dataKey="difficulty" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis yAxisId="cnt" allowDecimals={false} tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis
            yAxisId="acc"
            orientation="right"
            domain={[0, 100]}
            unit="%"
            tick={{ fontSize: 11, fill: palette.axis }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as DifficultyPerformanceMetric;
              return (
                <ChartTooltipBox
                  title={`${d.difficulty} Questions (${d.total})`}
                  rows={[
                    { label: 'Correct', value: String(d.correct), color: palette.green },
                    { label: 'Incorrect', value: String(d.incorrect), color: palette.red },
                    { label: 'Skipped', value: String(d.unanswered), color: palette.slate },
                    { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.blue },
                    { label: 'Avg Time / Q', value: formatSecondsShort(d.avgTimeSec) },
                  ]}
                />
              );
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar yAxisId="cnt" dataKey="correct" name="Correct" stackId="a" fill={palette.green} />
          <Bar yAxisId="cnt" dataKey="incorrect" name="Incorrect" stackId="a" fill={palette.red} />
          <Bar
            yAxisId="cnt"
            dataKey="unanswered"
            name="Skipped"
            stackId="a"
            fill={palette.slate}
            fillOpacity={0.55}
            radius={[3, 3, 0, 0]}
          />
          <Line
            yAxisId="acc"
            type="monotone"
            dataKey="accuracy"
            name="Accuracy %"
            stroke={palette.blue}
            strokeWidth={2.2}
            dot={{ r: 4, fill: palette.blue }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 7. TIME DISTRIBUTION BUCKETS (STACKED BAR) ---------------- */
export function TimeOutcomeBucketChart({
  data,
  height = 240,
}: {
  data: TimeBucketMetric[];
  height?: number;
}) {
  const palette = useChartPalette();
  const hasAny = data.some((d) => d.total > 0);

  if (!hasAny) {
    return (
      <div className="h-[240px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        Time-per-question buckets will appear once questions are timed.
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
          <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: palette.axis }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const b = payload[0].payload as TimeBucketMetric;
              return (
                <ChartTooltipBox
                  title={`Time Bucket: ${b.bucket}`}
                  rows={[
                    { label: 'Correct', value: String(b.correct), color: palette.green },
                    { label: 'Incorrect', value: String(b.incorrect), color: palette.red },
                    { label: 'Skipped', value: String(b.unanswered), color: palette.slate },
                    { label: 'Total Qs', value: String(b.total) },
                  ]}
                />
              );
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="correct" name="Correct" stackId="t" fill={palette.green} />
          <Bar dataKey="incorrect" name="Incorrect" stackId="t" fill={palette.red} />
          <Bar
            dataKey="unanswered"
            name="Skipped"
            stackId="t"
            fill={palette.slate}
            fillOpacity={0.55}
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 8. SUBJECT TIME SHARE (HORIZONTAL BAR) ---------------- */
export function SubjectTimeShareChart({
  subjects,
  height = 220,
}: {
  subjects: SubjectPerformanceMetric[];
  height?: number;
}) {
  const palette = useChartPalette();

  const data = useMemo(
    () =>
      subjects.map((s) => ({
        subject: s.subject,
        minutes: Number((s.totalTimeSec / 60).toFixed(1)),
        totalTimeSec: s.totalTimeSec,
        avgTimeSec: s.avgTimeSec,
        totalQuestions: s.total,
      })),
    [subjects]
  );

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} horizontal={false} />
          <XAxis type="number" unit="m" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis type="category" dataKey="subject" width={88} tick={{ fontSize: 11, fill: palette.axis }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof data)[number];
              return (
                <ChartTooltipBox
                  title={d.subject}
                  rows={[
                    { label: 'Total Time', value: formatSecondsShort(d.totalTimeSec), color: palette.teal },
                    { label: 'Avg / Question', value: formatSecondsShort(d.avgTimeSec) },
                    { label: 'Questions', value: String(d.totalQuestions) },
                  ]}
                />
              );
            }}
          />
          <Bar dataKey="minutes" name="Minutes Spent" fill={palette.teal} radius={[0, 4, 4, 0]} barSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 9. QUESTION TYPE ACCURACY BAR CHART ---------------- */
export function QuestionTypeBarChart({
  data,
  height = 220,
}: {
  data: QuestionTypePerformanceMetric[];
  height?: number;
}) {
  const palette = useChartPalette();

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" barGap={4} margin={{ left: 10, right: 18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} horizontal={false} />
          <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis type="category" dataKey="label" width={92} tick={{ fontSize: 11, fill: palette.axis }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const q = payload[0].payload as QuestionTypePerformanceMetric;
              return (
                <ChartTooltipBox
                  title={`${q.label} (${q.total} Qs)`}
                  rows={[
                    { label: 'Accuracy', value: `${q.accuracy}%`, color: palette.green },
                    { label: 'Correct / Wrong', value: `${q.correct} / ${q.incorrect}` },
                    { label: 'Score', value: `${q.score} / ${q.maxScore}`, color: palette.blue },
                    { label: 'Avg Time / Q', value: formatSecondsShort(q.avgTimeSec) },
                  ]}
                />
              );
            }}
          />
          <Bar dataKey="accuracy" name="Accuracy %" fill={palette.blue} radius={[0, 4, 4, 0]} barSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 10. CHAPTER SPEED VS ACCURACY SCATTER (QUADRANT) ---------------- */
export function ChapterQuadrantScatterChart({
  chapters,
  avgTimeBenchmarkSec,
  height = 270,
}: {
  chapters: ChapterPerformanceMetric[];
  avgTimeBenchmarkSec: number;
  height?: number;
}) {
  const palette = useChartPalette();
  const attemptedChapters = useMemo(
    () => chapters.filter((c) => c.attempted > 0),
    [chapters]
  );

  if (attemptedChapters.length === 0) {
    return (
      <div className="h-[260px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        Attempt chapters to visualize speed vs accuracy quadrants.
      </div>
    );
  }

  const benchmarkX = Math.max(30, avgTimeBenchmarkSec || 90);

  return (
    <div className="space-y-2">
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 12, right: 16, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} />
            <XAxis
              type="number"
              dataKey="avgTimeSec"
              name="Avg Time"
              unit="s"
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <YAxis
              type="number"
              dataKey="accuracy"
              name="Accuracy"
              unit="%"
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <ZAxis type="number" dataKey="attempted" range={[55, 220]} name="Attempted" />
            <ReferenceLine
              y={75}
              stroke={palette.green}
              strokeDasharray="4 4"
              label={{ value: '75% Strong', position: 'insideTopRight', fill: palette.green, fontSize: 10 }}
            />
            <ReferenceLine
              x={benchmarkX}
              stroke={palette.amber}
              strokeDasharray="4 4"
              label={{ value: `Avg ${benchmarkX}s`, position: 'insideTopLeft', fill: palette.amber, fontSize: 10 }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3', stroke: palette.axis }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const ch = payload[0].payload as ChapterPerformanceMetric;
                return (
                  <ChartTooltipBox
                    title={ch.chapter}
                    subtitle={`${ch.subject} · ${ch.status}`}
                    rows={[
                      { label: 'Accuracy', value: `${ch.accuracy}%`, color: palette.blue },
                      { label: 'Avg Time / Q', value: formatSecondsShort(ch.avgTimeSec) },
                      { label: 'Solved / Attempted', value: `${ch.correct} / ${ch.attempted}` },
                    ]}
                  />
                );
              }}
            />
            <Scatter name="Chapters" data={attemptedChapters}>
              {attemptedChapters.map((ch) => (
                <Cell
                  key={ch.key}
                  fill={
                    ch.status === 'Strong'
                      ? palette.green
                      : ch.status === 'Developing'
                      ? palette.amber
                      : palette.red
                  }
                  fillOpacity={0.85}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#616161] dark:text-[#ADADAD]">
        <span>Top-left = Fast &amp; Strong · Bottom-right = Slow &amp; Needs Revision</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.green }} />
            Strong
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.amber }} />
            Developing
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.red }} />
            Weak
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 11. DASHBOARD ATTEMPT TRAJECTORY (COMPOSED: NEG BARS + SCORE/ACC LINES) ---------------- */
export function ScoreProgressComposedChart({
  data,
  height = 264,
}: {
  data: AttemptProgressPoint[];
  height?: number;
}) {
  const palette = useChartPalette();

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
          <XAxis dataKey="shortDate" tick={{ fontSize: 11, fill: palette.axis }} />
          <YAxis
            yAxisId="pct"
            domain={[0, 100]}
            unit="%"
            tick={{ fontSize: 11, fill: palette.axis }}
          />
          <YAxis
            yAxisId="neg"
            orientation="right"
            allowDecimals={false}
            tick={{ fontSize: 11, fill: palette.axis }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const pt = payload[0].payload as AttemptProgressPoint;
              return (
                <ChartTooltipBox
                  title={pt.testTitle}
                  subtitle={`${pt.shortDate} · ${pt.examName}`}
                  rows={[
                    { label: 'Score %', value: `${pt.scorePercent}% (${pt.score}/${pt.maxScore})`, color: palette.blue },
                    { label: 'Accuracy %', value: `${pt.accuracy}%`, color: palette.green },
                    { label: 'Neg. Marks Lost', value: `-${pt.negativeMarksLost}`, color: palette.red },
                    { label: 'Avg Time / Q', value: formatSecondsShort(pt.avgTimePerQuestion) },
                  ]}
                />
              );
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar
            yAxisId="neg"
            dataKey="negativeMarksLost"
            name="Neg. Marks Lost"
            fill={palette.red}
            fillOpacity={0.35}
            barSize={18}
            radius={[3, 3, 0, 0]}
          />
          <Line
            yAxisId="pct"
            type="monotone"
            dataKey="scorePercent"
            name="Score %"
            stroke={palette.blue}
            strokeWidth={2.2}
            dot={{ r: 3.5 }}
          />
          <Line
            yAxisId="pct"
            type="monotone"
            dataKey="accuracy"
            name="Accuracy %"
            stroke={palette.green}
            strokeWidth={2}
            dot={{ r: 3.5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
