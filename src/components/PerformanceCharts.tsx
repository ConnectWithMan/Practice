import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceArea,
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

const PALETTE = {
  light: {
    blue: '#2563EB',
    blueSoft: '#3B82F6',
    emerald: '#059669',
    rose: '#E11D48',
    amber: '#D97706',
    teal: '#0891B2',
    violet: '#7C3AED',
    slate: '#94A3B8',
    track: '#F1F5F9',
    grid: '#E5E7EB',
    axis: '#6B7280',
    hoverCursor: 'rgba(37, 99, 235, 0.06)',
    zoneGreen: 'rgba(5, 150, 105, 0.06)',
    zoneRose: 'rgba(225, 29, 72, 0.05)',
  },
  dark: {
    blue: '#60A5FA',
    blueSoft: '#93C5FD',
    emerald: '#34D399',
    rose: '#FB7185',
    amber: '#FBBF24',
    teal: '#22D3EE',
    violet: '#A78BFA',
    slate: '#64748B',
    track: '#2B2B2B',
    grid: '#333333',
    axis: '#A3A3A3',
    hoverCursor: 'rgba(96, 165, 250, 0.09)',
    zoneGreen: 'rgba(52, 211, 153, 0.07)',
    zoneRose: 'rgba(251, 113, 133, 0.06)',
  },
};

function useChartPalette() {
  const { theme } = useApp();
  const isDark = theme === 'dark';
  const tokens = isDark ? PALETTE.dark : PALETTE.light;
  return {
    isDark,
    ...tokens,
    green: tokens.emerald,
    red: tokens.rose,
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
    <div className="rounded-lg border border-[#E0E0E0]/90 dark:border-[#424242]/90 bg-white/95 dark:bg-[#1F1F1F]/95 backdrop-blur-md px-3.5 py-2.5 shadow-lg text-xs space-y-1.5 max-w-[268px]">
      <div className="space-y-0.5">
        <p className="font-semibold text-[#1A1A1A] dark:text-white leading-snug">{title}</p>
        {subtitle && (
          <p className="text-[11px] text-[#6B7280] dark:text-[#A3A3A3] truncate">{subtitle}</p>
        )}
      </div>
      <div className="space-y-1 pt-1 border-t border-[#F0F0F0] dark:border-[#333333]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-5 font-mono tabular-nums text-[11px]"
          >
            <span className="inline-flex items-center gap-2 font-sans text-[#6B7280] dark:text-[#A3A3A3]">
              {row.color && (
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: row.color }}
                />
              )}
              {row.label}
            </span>
            <span className="font-semibold text-[#1A1A1A] dark:text-white">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartLegendRow({
  items,
}: {
  items: Array<{ label: string; color: string; value?: string; muted?: boolean }>;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
      {items.map((item) => (
        <span
          key={item.label}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap ${
            item.muted ? 'opacity-45' : ''
          }`}
        >
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: item.color }}
          />
          <span>{item.label}</span>
          {item.value !== undefined && (
            <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
              {item.value}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

/* ---------------- 0. MINI TREND SPARKLINE (KPI CARDS) ---------------- */
export function MiniTrendSparkline({
  values,
  color,
  height = 36,
}: {
  values: number[];
  color?: string;
  height?: number;
}) {
  const palette = useChartPalette();
  const stroke = color || palette.blue;
  const chartData = useMemo(
    () => values.map((v, i) => ({ idx: i, value: v })),
    [values]
  );

  if (values.length < 2) return null;

  const gradId = `sparkFill-${stroke.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className="w-full min-w-[72px]" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity={0.32} />
              <stop offset="100%" stopColor={stroke} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <YAxis domain={['dataMin - 6', 'dataMax + 6']} hide />
          <Area
            type="monotone"
            dataKey="value"
            stroke={stroke}
            strokeWidth={2}
            fill={`url(#${gradId})`}
            dot={false}
            activeDot={{ r: 3, fill: stroke, strokeWidth: 0 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 1. RESPONSE SPLIT DONUT ---------------- */
export function ResponseSplitDonut({
  correct,
  incorrect,
  unanswered,
  height = 200,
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
        { name: 'Correct', value: correct, color: palette.emerald },
        { name: 'Incorrect', value: incorrect, color: palette.rose },
        { name: 'Skipped', value: unanswered, color: palette.slate },
      ].filter((d) => d.value > 0),
    [correct, incorrect, unanswered, palette.emerald, palette.rose, palette.slate]
  );

  if (total === 0) {
    return (
      <div className="h-[200px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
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
              innerRadius="68%"
              outerRadius="90%"
              paddingAngle={data.length > 1 ? 3 : 0}
              cornerRadius={6}
              strokeWidth={0}
              startAngle={90}
              endAngle={-270}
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
          <span className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white leading-none">
            {accuracy}%
          </span>
          <span className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">Accuracy</span>
        </div>
      </div>

      {/* Inline proportional bar + clean unboxed stats */}
      <div className="space-y-2 pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B]">
          {correct > 0 && (
            <div
              style={{
                width: `${(correct / total) * 100}%`,
                backgroundColor: palette.emerald,
              }}
            />
          )}
          {incorrect > 0 && (
            <div
              style={{
                width: `${(incorrect / total) * 100}%`,
                backgroundColor: palette.rose,
              }}
            />
          )}
          {unanswered > 0 && (
            <div
              style={{
                width: `${(unanswered / total) * 100}%`,
                backgroundColor: palette.slate,
              }}
            />
          )}
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Correct</p>
            <p className="mt-0.5 font-mono tabular-nums text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              {correct} ({Math.round((correct / total) * 100)}%)
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Incorrect</p>
            <p className="mt-0.5 font-mono tabular-nums text-xs font-semibold text-[#E11D48] dark:text-[#FB7185]">
              {incorrect} ({Math.round((incorrect / total) * 100)}%)
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Skipped</p>
            <p className="mt-0.5 font-mono tabular-nums text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
              {unanswered} ({Math.round((unanswered / total) * 100)}%)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. CHAPTER MASTERY DONUT ---------------- */
export function MasteryDistributionDonut({
  slices,
  height = 200,
}: {
  slices: MasteryDistributionSlice[];
  height?: number;
}) {
  const palette = useChartPalette();
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const strongCount = slices.find((s) => s.name === 'Strong')?.value ?? 0;

  const styledSlices = useMemo(
    () =>
      slices.map((s) => ({
        ...s,
        fill:
          s.name === 'Strong'
            ? palette.emerald
            : s.name === 'Developing'
            ? palette.amber
            : s.name === 'Weak'
            ? palette.rose
            : palette.slate,
      })),
    [slices, palette.emerald, palette.amber, palette.rose, palette.slate]
  );

  if (total === 0) {
    return (
      <div className="h-[200px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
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
              data={styledSlices}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="68%"
              outerRadius="90%"
              paddingAngle={styledSlices.length > 1 ? 3 : 0}
              cornerRadius={6}
              strokeWidth={0}
              startAngle={90}
              endAngle={-270}
            >
              {styledSlices.map((s) => (
                <Cell key={s.name} fill={s.fill} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const item = payload[0].payload as MasteryDistributionSlice & { fill: string };
                return (
                  <ChartTooltipBox
                    title={`${item.name} Chapters`}
                    rows={[
                      { label: 'Chapters', value: String(item.value), color: item.fill },
                      { label: 'Share', value: `${Math.round((item.value / total) * 100)}%` },
                    ]}
                  />
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white leading-none">
            {strongCount}/{total}
          </span>
          <span className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">Strong</span>
        </div>
      </div>

      <div className="pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
        <ChartLegendRow
          items={styledSlices.map((s) => ({
            label: s.name,
            color: s.fill,
            value: String(s.value),
          }))}
        />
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
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="modernCumScoreFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.blue} stopOpacity={0.28} />
              <stop offset="100%" stopColor={palette.blue} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.65} vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: palette.axis }}
            interval={data.length > 35 ? Math.floor(data.length / 10) : 'preserveStartEnd'}
          />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
          <ReferenceLine y={0} stroke={palette.axis} strokeOpacity={0.35} />
          <Tooltip
            cursor={{ stroke: palette.blue, strokeWidth: 1, strokeDasharray: '4 4' }}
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
                  ? palette.emerald
                  : pt.outcome === 'incorrect'
                  ? palette.rose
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
            strokeWidth={2.5}
            fill="url(#modernCumScoreFill)"
            activeDot={{ r: 5, fill: palette.blue, stroke: '#FFFFFF', strokeWidth: 2 }}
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

  const legendItems = [
    { label: 'Accuracy %', color: palette.emerald },
    { label: 'Score %', color: palette.blue },
    { label: 'Attempt Rate %', color: palette.violet },
  ];

  // Fallback for < 3 subjects so we never draw a degenerate 1- or 2-point radar polygon
  if (subjects.length < 3) {
    return (
      <div className="space-y-3">
        <ChartLegendRow items={legendItems} />
        <div style={{ height: Math.max(190, height - 28) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={radarData}
              layout="vertical"
              barGap={5}
              margin={{ left: 6, right: 16, top: 4, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.6} horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: palette.axis }}
              />
              <YAxis
                type="category"
                dataKey="subject"
                width={90}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: palette.axis }}
              />
              <Tooltip
                cursor={{ fill: palette.hoverCursor }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload as (typeof radarData)[number];
                  return (
                    <ChartTooltipBox
                      title={d.subject}
                      rows={[
                        { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.emerald },
                        { label: 'Score %', value: `${d.scorePercent}%`, color: palette.blue },
                        { label: 'Attempt Rate', value: `${d.attemptRate}%`, color: palette.violet },
                      ]}
                    />
                  );
                }}
              />
              <Bar
                dataKey="accuracy"
                name="Accuracy %"
                fill={palette.emerald}
                background={{ fill: palette.track, radius: 6 }}
                radius={[0, 6, 6, 0]}
                barSize={10}
              />
              <Bar
                dataKey="scorePercent"
                name="Score %"
                fill={palette.blue}
                background={{ fill: palette.track, radius: 6 }}
                radius={[0, 6, 6, 0]}
                barSize={10}
              />
              <Bar
                dataKey="attemptRate"
                name="Attempt Rate %"
                fill={palette.violet}
                background={{ fill: palette.track, radius: 6 }}
                radius={[0, 6, 6, 0]}
                barSize={10}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <ChartLegendRow items={legendItems} />
      <div style={{ height: Math.max(210, height - 24) }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="74%">
            <PolarGrid gridType="circle" stroke={palette.grid} strokeOpacity={0.85} />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: palette.axis, fontWeight: 500 }} />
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
                      { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.emerald },
                      { label: 'Score %', value: `${d.scorePercent}%`, color: palette.blue },
                      { label: 'Attempt Rate', value: `${d.attemptRate}%`, color: palette.violet },
                    ]}
                  />
                );
              }}
            />
            <Radar
              name="Attempt Rate %"
              dataKey="attemptRate"
              stroke={palette.violet}
              fill={palette.violet}
              fillOpacity={0.12}
              strokeWidth={1.75}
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
              name="Accuracy %"
              dataKey="accuracy"
              stroke={palette.emerald}
              fill={palette.emerald}
              fillOpacity={0.22}
              strokeWidth={2.2}
              dot={{ r: 3, fill: palette.emerald, strokeWidth: 0 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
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
    <div className="space-y-3">
      <ChartLegendRow
        items={[
          { label: 'Positive (+)', color: palette.emerald },
          { label: 'Negative (-)', color: palette.rose },
          { label: 'Unscored Potential', color: palette.slate },
        ]}
      />
      <div style={{ height: Math.max(190, height - 26) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={6} margin={{ top: 6, right: 6, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.65} vertical={false} />
            <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <Tooltip
              cursor={{ fill: palette.hoverCursor }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as (typeof data)[number];
                return (
                  <ChartTooltipBox
                    title={d.subject}
                    rows={[
                      { label: 'Positive Earned', value: `+${d.earned}`, color: palette.emerald },
                      { label: 'Negative Lost', value: `-${d.lost}`, color: palette.rose },
                      { label: 'Missed Potential', value: `${d.leftOnTable}`, color: palette.slate },
                      { label: 'Net Score', value: `${d.netScore} / ${d.maxScore}`, color: palette.blue },
                    ]}
                  />
                );
              }}
            />
            <Bar dataKey="earned" name="Positive (+)" fill={palette.emerald} radius={[6, 6, 0, 0]} maxBarSize={26} />
            <Bar dataKey="lost" name="Negative (-)" fill={palette.rose} radius={[6, 6, 0, 0]} maxBarSize={26} />
            <Bar
              dataKey="leftOnTable"
              name="Unscored Potential"
              fill={palette.slate}
              fillOpacity={0.45}
              radius={[6, 6, 0, 0]}
              maxBarSize={26}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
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
    <div className="space-y-3">
      <ChartLegendRow
        items={[
          { label: 'Correct', color: palette.emerald },
          { label: 'Incorrect', color: palette.rose },
          { label: 'Skipped', color: palette.slate },
          { label: 'Accuracy %', color: palette.blue },
        ]}
      />
      <div style={{ height: Math.max(190, height - 26) }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.65} vertical={false} />
            <XAxis dataKey="difficulty" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <YAxis yAxisId="cnt" allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <YAxis
              yAxisId="acc"
              orientation="right"
              domain={[0, 100]}
              unit="%"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <Tooltip
              cursor={{ fill: palette.hoverCursor }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as DifficultyPerformanceMetric;
                return (
                  <ChartTooltipBox
                    title={`${d.difficulty} Questions (${d.total})`}
                    rows={[
                      { label: 'Correct', value: String(d.correct), color: palette.emerald },
                      { label: 'Incorrect', value: String(d.incorrect), color: palette.rose },
                      { label: 'Skipped', value: String(d.unanswered), color: palette.slate },
                      { label: 'Accuracy', value: `${d.accuracy}%`, color: palette.blue },
                      { label: 'Avg Time / Q', value: formatSecondsShort(d.avgTimeSec) },
                    ]}
                  />
                );
              }}
            />
            <Bar yAxisId="cnt" dataKey="correct" name="Correct" stackId="a" fill={palette.emerald} maxBarSize={30} />
            <Bar yAxisId="cnt" dataKey="incorrect" name="Incorrect" stackId="a" fill={palette.rose} maxBarSize={30} />
            <Bar
              yAxisId="cnt"
              dataKey="unanswered"
              name="Skipped"
              stackId="a"
              fill={palette.slate}
              fillOpacity={0.5}
              radius={[6, 6, 0, 0]}
              maxBarSize={30}
            />
            <Line
              yAxisId="acc"
              type="monotone"
              dataKey="accuracy"
              name="Accuracy %"
              stroke={palette.blue}
              strokeWidth={2.5}
              dot={{ r: 4, fill: palette.blue, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
              activeDot={{ r: 6, fill: palette.blue, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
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
    <div className="space-y-3">
      <ChartLegendRow
        items={[
          { label: 'Correct', color: palette.emerald },
          { label: 'Incorrect', color: palette.rose },
          { label: 'Skipped', color: palette.slate },
        ]}
      />
      <div style={{ height: Math.max(190, height - 26) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 6, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.65} vertical={false} />
            <XAxis dataKey="bucket" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.axis }} />
            <Tooltip
              cursor={{ fill: palette.hoverCursor }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const b = payload[0].payload as TimeBucketMetric;
                const attempted = b.correct + b.incorrect;
                const acc = attempted > 0 ? Math.round((b.correct / attempted) * 100) : 0;
                return (
                  <ChartTooltipBox
                    title={`Time Bucket: ${b.bucket}`}
                    rows={[
                      { label: 'Correct', value: String(b.correct), color: palette.emerald },
                      { label: 'Incorrect', value: String(b.incorrect), color: palette.rose },
                      { label: 'Skipped', value: String(b.unanswered), color: palette.slate },
                      { label: 'Accuracy', value: attempted > 0 ? `${acc}%` : '—', color: palette.blue },
                    ]}
                  />
                );
              }}
            />
            <Bar dataKey="correct" name="Correct" stackId="t" fill={palette.emerald} maxBarSize={28} />
            <Bar dataKey="incorrect" name="Incorrect" stackId="t" fill={palette.rose} maxBarSize={28} />
            <Bar
              dataKey="unanswered"
              name="Skipped"
              stackId="t"
              fill={palette.slate}
              fillOpacity={0.5}
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ---------------- 8. SUBJECT TIME SHARE (MODERN CAPSULE BAR) ---------------- */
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

  const totalSec = subjects.reduce((sum, s) => sum + s.totalTimeSec, 0);

  if (data.length === 0) {
    return (
      <div className="h-[200px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        No subject timing recorded yet.
      </div>
    );
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 6, right: 16, top: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.55} horizontal={false} />
          <XAxis
            type="number"
            unit="m"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: palette.axis }}
          />
          <YAxis
            type="category"
            dataKey="subject"
            width={92}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: palette.axis, fontWeight: 500 }}
          />
          <Tooltip
            cursor={{ fill: palette.hoverCursor }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof data)[number];
              const share = totalSec > 0 ? Math.round((d.totalTimeSec / totalSec) * 100) : 0;
              return (
                <ChartTooltipBox
                  title={d.subject}
                  rows={[
                    { label: 'Total Time', value: formatSecondsShort(d.totalTimeSec), color: palette.teal },
                    { label: 'Time Share', value: `${share}%` },
                    { label: 'Avg / Question', value: formatSecondsShort(d.avgTimeSec) },
                    { label: 'Questions', value: String(d.totalQuestions) },
                  ]}
                />
              );
            }}
          />
          <Bar
            dataKey="minutes"
            name="Minutes Spent"
            fill={palette.teal}
            background={{ fill: palette.track, radius: 8 }}
            radius={[8, 8, 8, 8]}
            barSize={16}
          />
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
        <BarChart data={data} layout="vertical" margin={{ left: 6, right: 16, top: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.55} horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            unit="%"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: palette.axis }}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={94}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: palette.axis, fontWeight: 500 }}
          />
          <Tooltip
            cursor={{ fill: palette.hoverCursor }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const q = payload[0].payload as QuestionTypePerformanceMetric;
              return (
                <ChartTooltipBox
                  title={`${q.label} (${q.total} Qs)`}
                  rows={[
                    { label: 'Accuracy', value: `${q.accuracy}%`, color: palette.violet },
                    { label: 'Correct / Wrong', value: `${q.correct} / ${q.incorrect}` },
                    { label: 'Score', value: `${q.score} / ${q.maxScore}`, color: palette.blue },
                    { label: 'Avg Time / Q', value: formatSecondsShort(q.avgTimeSec) },
                  ]}
                />
              );
            }}
          />
          <Bar
            dataKey="accuracy"
            name="Accuracy %"
            fill={palette.violet}
            background={{ fill: palette.track, radius: 8 }}
            radius={[8, 8, 8, 8]}
            barSize={16}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- 10. CHAPTER SPEED VS ACCURACY SCATTER (QUADRANT) ---------------- */
export function ChapterQuadrantScatterChart({
  chapters,
  avgTimeBenchmarkSec,
  height = 280,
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
  const maxChapterTime = Math.max(
    benchmarkX * 1.6,
    ...attemptedChapters.map((c) => c.avgTimeSec)
  );
  const xDomainMax = Math.ceil(maxChapterTime / 20) * 20;

  return (
    <div className="space-y-2.5">
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 14, right: 18, bottom: 8, left: -12 }}>
            <CartesianGrid strokeDasharray="3 4" stroke={palette.grid} strokeOpacity={0.55} />
            {/* Subtle shaded target quadrant (Fast & Strong) and priority quadrant (Slow & Weak) */}
            <ReferenceArea
              x1={0}
              x2={benchmarkX}
              y1={75}
              y2={100}
              fill={palette.zoneGreen}
              strokeOpacity={0}
            />
            <ReferenceArea
              x1={benchmarkX}
              x2={xDomainMax}
              y1={0}
              y2={45}
              fill={palette.zoneRose}
              strokeOpacity={0}
            />
            <XAxis
              type="number"
              dataKey="avgTimeSec"
              name="Avg Time"
              unit="s"
              domain={[0, xDomainMax]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <YAxis
              type="number"
              dataKey="accuracy"
              name="Accuracy"
              unit="%"
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <ZAxis type="number" dataKey="attempted" range={[65, 260]} name="Attempted" />
            <ReferenceLine
              y={75}
              stroke={palette.emerald}
              strokeDasharray="4 4"
              strokeOpacity={0.7}
              label={{
                value: '75% Strong',
                position: 'insideTopRight',
                fill: palette.emerald,
                fontSize: 10,
                fontWeight: 600,
              }}
            />
            <ReferenceLine
              x={benchmarkX}
              stroke={palette.amber}
              strokeDasharray="4 4"
              strokeOpacity={0.7}
              label={{
                value: `Avg ${benchmarkX}s`,
                position: 'insideTopLeft',
                fill: palette.amber,
                fontSize: 10,
                fontWeight: 600,
              }}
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
              {attemptedChapters.map((ch) => {
                const fill =
                  ch.status === 'Strong'
                    ? palette.emerald
                    : ch.status === 'Developing'
                    ? palette.amber
                    : palette.rose;
                return (
                  <Cell
                    key={ch.key}
                    fill={fill}
                    fillOpacity={0.82}
                    stroke={palette.isDark ? '#1A1A1A' : '#FFFFFF'}
                    strokeWidth={1.5}
                  />
                );
              })}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#616161] dark:text-[#ADADAD]">
        <span>Top-left shaded = Fast &amp; Strong · Bottom-right shaded = Slow &amp; Priority Revision</span>
        <ChartLegendRow
          items={[
            { label: 'Strong', color: palette.emerald },
            { label: 'Developing', color: palette.amber },
            { label: 'Weak', color: palette.rose },
          ]}
        />
      </div>
    </div>
  );
}

/* ---------------- 11. DASHBOARD ATTEMPT TRAJECTORY (MODERN GRADIENT AREA + TOGGLEABLE SERIES) ---------------- */
export function ScoreProgressComposedChart({
  data,
  height = 264,
}: {
  data: AttemptProgressPoint[];
  height?: number;
}) {
  const palette = useChartPalette();
  const [showScore, setShowScore] = useState(true);
  const [showAccuracy, setShowAccuracy] = useState(true);
  const [showPenalty, setShowPenalty] = useState(true);

  if (data.length === 0) {
    return (
      <div className="h-[240px] flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
        Complete tests to view your score trajectory.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Interactive series filter toggles */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap items-center gap-1 p-0.5 rounded-lg bg-[#F3F4F6] dark:bg-[#1B1B1B]">
          {[
            {
              key: 'score',
              label: 'Score %',
              color: palette.blue,
              active: showScore,
              toggle: () => setShowScore((v) => !v || (!showAccuracy && !showPenalty)),
            },
            {
              key: 'acc',
              label: 'Accuracy %',
              color: palette.emerald,
              active: showAccuracy,
              toggle: () => setShowAccuracy((v) => !v || (!showScore && !showPenalty)),
            },
            {
              key: 'neg',
              label: 'Neg. Marks',
              color: palette.rose,
              active: showPenalty,
              toggle: () => setShowPenalty((v) => !v || (!showScore && !showAccuracy)),
            },
          ].map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={s.toggle}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                s.active
                  ? 'bg-white dark:bg-[#2E2E2E] text-[#1A1A1A] dark:text-white shadow-xs'
                  : 'text-[#6B7280] dark:text-[#A3A3A3] opacity-65 hover:opacity-100'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
          {data.length} test{data.length === 1 ? '' : 's'}
        </span>
      </div>

      <div style={{ height: Math.max(210, height - 34) }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 0, left: -14, bottom: 0 }}>
            <defs>
              <linearGradient id="modernScoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.blue} stopOpacity={0.26} />
                <stop offset="95%" stopColor={palette.blue} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 4"
              stroke={palette.grid}
              strokeOpacity={0.65}
              vertical={false}
            />
            <XAxis
              dataKey="shortDate"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <YAxis
              yAxisId="pct"
              domain={[0, 100]}
              unit="%"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <YAxis
              yAxisId="neg"
              orientation="right"
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              hide={!showPenalty}
              tick={{ fontSize: 11, fill: palette.axis }}
            />
            <ReferenceLine
              yAxisId="pct"
              y={75}
              stroke={palette.emerald}
              strokeDasharray="4 4"
              strokeOpacity={0.45}
            />
            <Tooltip
              cursor={{ fill: palette.hoverCursor }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const pt = payload[0].payload as AttemptProgressPoint;
                return (
                  <ChartTooltipBox
                    title={pt.testTitle}
                    subtitle={`${pt.shortDate} · ${pt.examName}`}
                    rows={[
                      {
                        label: 'Score %',
                        value: `${pt.scorePercent}% (${pt.score}/${pt.maxScore})`,
                        color: palette.blue,
                      },
                      { label: 'Accuracy %', value: `${pt.accuracy}%`, color: palette.emerald },
                      {
                        label: 'Neg. Marks Lost',
                        value: `-${pt.negativeMarksLost}`,
                        color: palette.rose,
                      },
                      {
                        label: 'Avg Time / Q',
                        value: formatSecondsShort(pt.avgTimePerQuestion),
                      },
                    ]}
                  />
                );
              }}
            />
            {showPenalty && (
              <Bar
                yAxisId="neg"
                dataKey="negativeMarksLost"
                name="Neg. Marks Lost"
                fill={palette.rose}
                fillOpacity={0.28}
                maxBarSize={20}
                radius={[6, 6, 0, 0]}
              />
            )}
            {showScore && (
              <Area
                yAxisId="pct"
                type="monotone"
                dataKey="scorePercent"
                name="Score %"
                stroke={palette.blue}
                strokeWidth={2.5}
                fill="url(#modernScoreAreaGrad)"
                dot={{ r: 3.5, fill: palette.blue, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: palette.blue, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
              />
            )}
            {showAccuracy && (
              <Line
                yAxisId="pct"
                type="monotone"
                dataKey="accuracy"
                name="Accuracy %"
                stroke={palette.emerald}
                strokeWidth={2.2}
                strokeDasharray="0"
                dot={{ r: 3.5, fill: palette.emerald, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 1.5 }}
                activeDot={{ r: 5.5, fill: palette.emerald, stroke: palette.isDark ? '#1F1F1F' : '#FFFFFF', strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
