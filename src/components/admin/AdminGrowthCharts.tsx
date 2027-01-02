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
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, TrendingDown, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { isCouponExpired, normalizeCouponCode } from '../../utils/coupons';
import { isPaymentActive, isPaymentExpired, toDateSafe } from '../../utils/access';
import type { AdminSection } from '../../types/exam';

type TimeRange = '7d' | '30d' | '90d' | '6m' | '12m';
type RevenueMode = 'revenue' | 'orders';
type EngagementMode = 'total' | 'activity';
type ExamMetricMode = 'attempts' | 'users' | 'revenue';

interface TimelineBucket {
  key: string;
  label: string;
  revenue: number;
  cumulativeRevenue: number;
  orders: number;
  newUsers: number;
  cumulativeUsers: number;
  attempts: number;
  completedAttempts: number;
}

interface AdminGrowthChartsProps {
  onNavigateSection?: (section: AdminSection) => void;
}

const CHART_PALETTE = {
  light: {
    blue: '#0F6CBD',
    blueSoft: '#2B88D8',
    emerald: '#107C10',
    violet: '#7C3AED',
    amber: '#BC4B09',
    rose: '#C50F1F',
    slate: '#94A3B8',
    grid: '#EAEAEA',
    axis: '#616161',
    track: '#EFEFEF',
    hoverFill: 'rgba(15, 108, 189, 0.06)',
  },
  dark: {
    blue: '#479EF5',
    blueSoft: '#62ABF5',
    emerald: '#54B054',
    violet: '#A78BFA',
    amber: '#F4A261',
    rose: '#F1707B',
    slate: '#64748B',
    grid: '#2E2E2E',
    axis: '#A3A3A3',
    track: '#2C2C2C',
    hoverFill: 'rgba(71, 158, 245, 0.1)',
  },
};

const RANGE_OPTIONS: { id: TimeRange; label: string; shortLabel: string; days: number }[] = [
  { id: '7d', label: '7D', shortLabel: '7 days', days: 7 },
  { id: '30d', label: '30D', shortLabel: '30 days', days: 30 },
  { id: '90d', label: '90D', shortLabel: '90 days', days: 90 },
  { id: '6m', label: '6M', shortLabel: '6 months', days: 180 },
  { id: '12m', label: '12M', shortLabel: '12 months', days: 365 },
];

function formatCompactInr(val: number): string {
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k`;
  return `₹${Math.round(val)}`;
}

function getBucketKey(date: Date, mode: 'day' | 'week' | 'month'): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  if (mode === 'month') return `${y}-${m}`;
  if (mode === 'week') {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = start.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    start.setDate(start.getDate() + diff);
    return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(
      start.getDate()
    ).padStart(2, '0')}`;
  }
  return `${y}-${m}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatBucketLabel(date: Date, mode: 'day' | 'week' | 'month'): string {
  if (mode === 'month') {
    return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  }
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

interface TooltipRow {
  label: string;
  value: string;
  color: string;
}

function GrowthTooltip({
  title,
  rows,
  footer,
}: {
  title: string;
  rows: TooltipRow[];
  footer?: string;
}) {
  return (
    <div className="min-w-[170px] rounded-md border border-[#D6D6D6] dark:border-[#424242] bg-white dark:bg-[#242424] px-3 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
      <p className="text-[11px] font-semibold text-[#242424] dark:text-white mb-1.5">{title}</p>
      <div className="space-y-1">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-[#616161] dark:text-[#ADADAD]">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 rounded-xs shrink-0"
                style={{ backgroundColor: r.color }}
              />
              <span>{r.label}</span>
            </span>
            <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
              {r.value}
            </span>
          </div>
        ))}
      </div>
      {footer && (
        <p className="mt-1.5 pt-1.5 border-t border-[#EBEBEB] dark:border-[#363636] text-[10.5px] text-[#616161] dark:text-[#9E9E9E]">
          {footer}
        </p>
      )}
    </div>
  );
}

function DeltaReadout({ current, previous, unit = '' }: { current: number; previous: number; unit?: string }) {
  if (previous === 0 && current === 0) {
    return (
      <span className="font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#9E9E9E]">
        No change vs prior period
      </span>
    );
  }
  if (previous === 0) {
    return (
      <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[11px] font-medium text-[#107C10] dark:text-[#54B054]">
        <TrendingUp className="w-3 h-3" />
        <span>+{unit}{current.toLocaleString()} new</span>
      </span>
    );
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  const up = pct >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 font-mono tabular-nums text-[11px] font-medium ${
        up ? 'text-[#107C10] dark:text-[#54B054]' : 'text-[#C50F1F] dark:text-[#F1707B]'
      }`}
    >
      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      <span>
        {up ? '+' : ''}
        {pct}% vs prior period
      </span>
    </span>
  );
}

function ChartLegendDot({ label, color }: { label: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
      <span
        aria-hidden="true"
        className="inline-block w-2.5 h-2.5 rounded-xs shrink-0"
        style={{ backgroundColor: color }}
      />
      <span>{label}</span>
    </span>
  );
}

export function AdminGrowthCharts({ onNavigateSection }: AdminGrowthChartsProps) {
  const {
    theme,
    exams,
    tests,
    questions,
    adminUsers,
    adminPayments,
    adminAttempts,
    adminCoupons,
    testSeries,
  } = useApp();

  const [range, setRange] = useState<TimeRange>('6m');
  const [revenueMode, setRevenueMode] = useState<RevenueMode>('revenue');
  const [engagementMode, setEngagementMode] = useState<EngagementMode>('total');
  const [examMetric, setExamMetric] = useState<ExamMetricMode>('attempts');

  const isDark = theme === 'dark';
  const palette = isDark ? CHART_PALETTE.dark : CHART_PALETTE.light;
  const activeRangeMeta = RANGE_OPTIONS.find((r) => r.id === range) || RANGE_OPTIONS[3];

  const { timelineData, periodStats } = useMemo(() => {
    const now = new Date();
    const mode: 'day' | 'week' | 'month' =
      range === '7d' || range === '30d' ? 'day' : range === '90d' ? 'week' : 'month';

    const buckets: { key: string; label: string; startMs: number }[] = [];
    if (range === '7d' || range === '30d') {
      const days = range === '7d' ? 7 : 30;
      for (let i = days - 1; i >= 0; i -= 1) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        buckets.push({
          key: getBucketKey(d, 'day'),
          label: formatBucketLabel(d, 'day'),
          startMs: d.getTime(),
        });
      }
    } else if (range === '90d') {
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const dayOfWeek = today.getDay();
      const thisMondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      const thisMonday = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + thisMondayOffset
      );
      for (let w = 12; w >= 0; w -= 1) {
        const d = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - w * 7);
        buckets.push({
          key: getBucketKey(d, 'week'),
          label: formatBucketLabel(d, 'week'),
          startMs: d.getTime(),
        });
      }
    } else {
      const monthCount = range === '6m' ? 6 : 12;
      for (let i = monthCount - 1; i >= 0; i -= 1) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        buckets.push({
          key: getBucketKey(d, 'month'),
          label: formatBucketLabel(d, 'month'),
          startMs: d.getTime(),
        });
      }
    }

    const firstStartMs = buckets[0]?.startMs ?? 0;
    const windowMs = Math.max(24 * 60 * 60 * 1000, now.getTime() - firstStartMs);
    const prevStartMs = firstStartMs - windowMs;

    const revByKey = new Map<string, number>();
    const ordersByKey = new Map<string, number>();
    const usersByKey = new Map<string, number>();
    const attemptsByKey = new Map<string, number>();
    const completedByKey = new Map<string, number>();

    let baselineRevenue = 0;
    let baselineUsers = 0;

    let currentRevenue = 0;
    let previousRevenue = 0;
    let currentOrders = 0;
    let previousOrders = 0;
    let currentUsers = 0;
    let previousUsers = 0;
    let currentAttempts = 0;
    let previousAttempts = 0;

    for (const p of adminPayments) {
      if (p.status !== 'completed') continue;
      const d = toDateSafe(p.createdAt);
      if (!d) continue;
      const ms = d.getTime();
      if (ms < firstStartMs) {
        baselineRevenue += p.amount;
        if (ms >= prevStartMs) {
          previousRevenue += p.amount;
          previousOrders += 1;
        }
        continue;
      }
      currentRevenue += p.amount;
      currentOrders += 1;
      const key = getBucketKey(d, mode);
      revByKey.set(key, (revByKey.get(key) || 0) + p.amount);
      ordersByKey.set(key, (ordersByKey.get(key) || 0) + 1);
    }

    for (const u of adminUsers) {
      const d = toDateSafe(u.createdAt);
      if (!d) continue;
      const ms = d.getTime();
      if (ms < firstStartMs) {
        baselineUsers += 1;
        if (ms >= prevStartMs) {
          previousUsers += 1;
        }
        continue;
      }
      currentUsers += 1;
      const key = getBucketKey(d, mode);
      usersByKey.set(key, (usersByKey.get(key) || 0) + 1);
    }

    for (const a of adminAttempts) {
      const d = toDateSafe(a.createdAt || a.updatedAt);
      if (!d) continue;
      const ms = d.getTime();
      if (ms < firstStartMs) {
        if (ms >= prevStartMs) previousAttempts += 1;
        continue;
      }
      currentAttempts += 1;
      const key = getBucketKey(d, mode);
      attemptsByKey.set(key, (attemptsByKey.get(key) || 0) + 1);
      if (a.status === 'completed') {
        completedByKey.set(key, (completedByKey.get(key) || 0) + 1);
      }
    }

    let runningRev = baselineRevenue;
    let runningUsers = baselineUsers;

    const points: TimelineBucket[] = buckets.map((b) => {
      const revenue = revByKey.get(b.key) || 0;
      const orders = ordersByKey.get(b.key) || 0;
      const newUsers = usersByKey.get(b.key) || 0;
      const attempts = attemptsByKey.get(b.key) || 0;
      const completedAttempts = completedByKey.get(b.key) || 0;
      runningRev += revenue;
      runningUsers += newUsers;
      return {
        key: b.key,
        label: b.label,
        revenue,
        cumulativeRevenue: runningRev,
        orders,
        newUsers,
        cumulativeUsers: runningUsers,
        attempts,
        completedAttempts,
      };
    });

    return {
      timelineData: points,
      periodStats: {
        currentRevenue,
        previousRevenue,
        currentOrders,
        previousOrders,
        currentUsers,
        previousUsers,
        currentAttempts,
        previousAttempts,
      },
    };
  }, [adminAttempts, adminPayments, adminUsers, range]);

  const summary = useMemo(() => {
    const now = Date.now();
    let grossRevenue = 0;
    let refundedAmount = 0;
    let activePasses = 0;
    let expiredPasses = 0;
    let refundedPasses = 0;
    let razorpayRevenue = 0;
    let razorpayCount = 0;
    let manualRevenue = 0;
    let manualCount = 0;
    let paidOrderCount = 0;

    const uniquePaidUserIds = new Set<string>();
    const uniqueActivePaidUserIds = new Set<string>();
    const uniqueAttemptUserIds = new Set<string>();
    const uniqueCompletedUserIds = new Set<string>();

    for (const p of adminPayments) {
      if (p.status === 'refunded') {
        refundedAmount += p.amount;
        refundedPasses += 1;
      } else {
        grossRevenue += p.amount;
        if (p.amount > 0) paidOrderCount += 1;
        uniquePaidUserIds.add(p.userId);
        if (isPaymentActive(p, now)) {
          activePasses += 1;
          uniqueActivePaidUserIds.add(p.userId);
        } else if (isPaymentExpired(p, now)) {
          expiredPasses += 1;
        }

        if (p.paymentMethod.toLowerCase().includes('razorpay') || p.razorpayPaymentId) {
          razorpayRevenue += p.amount;
          razorpayCount += 1;
        } else {
          manualRevenue += p.amount;
          manualCount += 1;
        }
      }
    }

    let completedAttemptCount = 0;
    for (const a of adminAttempts) {
      uniqueAttemptUserIds.add(a.userId);
      if (a.status === 'completed') {
        completedAttemptCount += 1;
        uniqueCompletedUserIds.add(a.userId);
      }
    }

    const avgOrderValue = paidOrderCount > 0 ? Math.round(grossRevenue / paidOrderCount) : 0;
    const paidUserCount = uniquePaidUserIds.size;
    const activeConversionPct =
      adminUsers.length > 0
        ? Math.min(100, Math.round((uniqueActivePaidUserIds.size / adminUsers.length) * 100))
        : 0;
    const completionRatePct =
      adminAttempts.length > 0
        ? Math.round((completedAttemptCount / adminAttempts.length) * 100)
        : 0;
    const activeCouponsCount = adminCoupons.filter(
      (c) => c.isActive && !isCouponExpired(c, now)
    ).length;

    return {
      grossRevenue,
      refundedAmount,
      activePasses,
      expiredPasses,
      refundedPasses,
      razorpayRevenue,
      razorpayCount,
      manualRevenue,
      manualCount,
      paidOrderCount,
      paidUserCount,
      activePaidUsers: uniqueActivePaidUserIds.size,
      attemptUsers: uniqueAttemptUserIds.size,
      completedUsers: uniqueCompletedUserIds.size,
      completedAttemptCount,
      completionRatePct,
      avgOrderValue,
      activeConversionPct,
      activeCouponsCount,
    };
  }, [adminAttempts, adminCoupons, adminPayments, adminUsers.length]);

  const seriesPerformance = useMemo(() => {
    const map = new Map<string, { name: string; revenue: number; enrollments: number }>();

    for (const s of testSeries) {
      const shortName = s.title
        .replace(' 2027 ', ' ')
        .replace(' Complete Mock Series', ' Main')
        .replace(' IIT Ranker Series', ' Adv')
        .replace(' Combined Series', ' Combo')
        .replace(' Complete Prep Series', '')
        .slice(0, 26);
      map.set(s.id, { name: shortName, revenue: 0, enrollments: 0 });
    }

    for (const p of adminPayments) {
      if (p.status !== 'completed') continue;
      const existing = map.get(p.seriesId) || {
        name: p.seriesTitle.slice(0, 26),
        revenue: 0,
        enrollments: 0,
      };
      existing.revenue += p.amount;
      existing.enrollments += 1;
      map.set(p.seriesId, existing);
    }

    const list = Array.from(map.values()).sort((a, b) => b.revenue - a.revenue);
    const total = list.reduce((sum, item) => sum + item.revenue, 0);
    return list.map((item) => ({
      ...item,
      sharePct: total > 0 ? Math.round((item.revenue / total) * 100) : 0,
    }));
  }, [adminPayments, testSeries]);

  const examDemandData = useMemo(() => {
    const map = new Map<string, { name: string; users: number; attempts: number; revenue: number }>();
    for (const ex of exams) {
      map.set(ex.id, { name: ex.shortName || ex.name, users: 0, attempts: 0, revenue: 0 });
    }
    for (const u of adminUsers) {
      if (!u.targetExamId) continue;
      const entry = map.get(u.targetExamId);
      if (entry) entry.users += 1;
    }
    for (const a of adminAttempts) {
      const entry = map.get(a.examId) || { name: a.examId, users: 0, attempts: 0, revenue: 0 };
      entry.attempts += 1;
      map.set(a.examId, entry);
    }
    for (const p of adminPayments) {
      if (p.status !== 'completed') continue;
      const entry = map.get(p.examId) || { name: p.examId, users: 0, attempts: 0, revenue: 0 };
      entry.revenue += p.amount;
      map.set(p.examId, entry);
    }
    return Array.from(map.values()).sort((a, b) => b[examMetric] - a[examMetric]);
  }, [adminAttempts, adminPayments, adminUsers, examMetric, exams]);

  const subscriptionSlices = useMemo(() => {
    return [
      { name: 'Active 1-Yr Passes', value: summary.activePasses, color: palette.emerald },
      { name: 'Expired Passes', value: summary.expiredPasses, color: palette.amber },
      { name: 'Refunded', value: summary.refundedPasses, color: palette.rose },
    ].filter((s) => s.value > 0);
  }, [palette.amber, palette.emerald, palette.rose, summary.activePasses, summary.expiredPasses, summary.refundedPasses]);

  const funnelSteps = useMemo(() => {
    const total = Math.max(1, adminUsers.length);
    const steps = [
      {
        label: 'Registered Accounts',
        count: adminUsers.length,
        pctOfTop: adminUsers.length > 0 ? 100 : 0,
        stepRate: null as number | null,
        color: palette.blue,
      },
      {
        label: 'Started a Test',
        count: summary.attemptUsers,
        pctOfTop: adminUsers.length > 0 ? Math.min(100, Math.round((summary.attemptUsers / total) * 100)) : 0,
        stepRate:
          adminUsers.length > 0 ? Math.min(100, Math.round((summary.attemptUsers / total) * 100)) : 0,
        color: palette.blueSoft,
      },
      {
        label: 'Completed a Test',
        count: summary.completedUsers,
        pctOfTop: adminUsers.length > 0 ? Math.min(100, Math.round((summary.completedUsers / total) * 100)) : 0,
        stepRate:
          summary.attemptUsers > 0
            ? Math.min(100, Math.round((summary.completedUsers / summary.attemptUsers) * 100))
            : 0,
        color: palette.violet,
      },
      {
        label: 'Active Paid Pass',
        count: summary.activePaidUsers,
        pctOfTop: adminUsers.length > 0 ? Math.min(100, Math.round((summary.activePaidUsers / total) * 100)) : 0,
        stepRate:
          summary.completedUsers > 0
            ? Math.min(100, Math.round((summary.activePaidUsers / summary.completedUsers) * 100))
            : summary.activeConversionPct,
        color: palette.emerald,
      },
    ];
    return steps;
  }, [
    adminUsers.length,
    palette.blue,
    palette.blueSoft,
    palette.emerald,
    palette.violet,
    summary.activeConversionPct,
    summary.activePaidUsers,
    summary.attemptUsers,
    summary.completedUsers,
  ]);

  const activePassRate =
    adminPayments.length > 0 ? Math.round((summary.activePasses / adminPayments.length) * 100) : 0;

  const couponPerformance = useMemo(() => {
    const map = new Map<
      string,
      { code: string; orders: number; revenue: number; discountGiven: number; isManaged: boolean }
    >();
    for (const c of adminCoupons) {
      const code = normalizeCouponCode(c.code);
      if (!code) continue;
      map.set(code, { code, orders: 0, revenue: 0, discountGiven: 0, isManaged: true });
    }
    for (const p of adminPayments) {
      if (p.status !== 'completed') continue;
      const code = p.couponCode ? normalizeCouponCode(p.couponCode) : '';
      if (!code) continue;
      const existing = map.get(code) || {
        code,
        orders: 0,
        revenue: 0,
        discountGiven: 0,
        isManaged: false,
      };
      existing.orders += 1;
      existing.revenue += Number(p.amount) || 0;
      existing.discountGiven += Number(p.discountAmount) || 0;
      map.set(code, existing);
    }
    const rows = Array.from(map.values()).sort(
      (a, b) => b.revenue - a.revenue || b.orders - a.orders || a.code.localeCompare(b.code)
    );
    const totalOrders = rows.reduce((sum, r) => sum + r.orders, 0);
    const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0);
    const totalDiscount = rows.reduce((sum, r) => sum + r.discountGiven, 0);
    return { rows, totalOrders, totalRevenue, totalDiscount };
  }, [adminCoupons, adminPayments]);

  const examChartHeight = Math.max(250, examDemandData.length * 48);

  return (
    <div className="space-y-5">
      {/* Analytics Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#242424] dark:text-white tracking-tight">
            Platform Growth &amp; Revenue Overview
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            Live metrics comparing the last {activeRangeMeta.shortLabel} against the preceding window
          </p>
        </div>

        <div
          role="group"
          aria-label="Growth timeframe"
          className="inline-flex items-center gap-0.5 p-1 rounded-md bg-[#F3F2F1] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#333333] self-start sm:self-auto"
        >
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRange(opt.id)}
              className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6CBD] ${
                range === opt.id
                  ? 'bg-white dark:bg-[#333333] text-[#242424] dark:text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Consolidated Executive KPI Row (5 high-signal metrics, zero duplication) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="fluent-card p-4 sm:p-5 flex flex-col justify-between gap-2">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Total Revenue</p>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
              ₹{summary.grossRevenue.toLocaleString()}
            </p>
            <div className="mt-1">
              <DeltaReadout
                current={periodStats.currentRevenue}
                previous={periodStats.previousRevenue}
                unit="₹"
              />
            </div>
          </div>
        </div>

        <div className="fluent-card p-4 sm:p-5 flex flex-col justify-between gap-2">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Active 1-Yr Passes</p>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#107C10] dark:text-[#54B054]">
              {summary.activePasses}
            </p>
            <p className="mt-1 font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#9E9E9E]">
              {summary.activeConversionPct}% paid conversion
            </p>
          </div>
        </div>

        <div className="fluent-card p-4 sm:p-5 flex flex-col justify-between gap-2">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Registered Accounts</p>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
              {adminUsers.length}
            </p>
            <div className="mt-1">
              <DeltaReadout
                current={periodStats.currentUsers}
                previous={periodStats.previousUsers}
              />
            </div>
          </div>
        </div>

        <div className="fluent-card p-4 sm:p-5 flex flex-col justify-between gap-2">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Test Attempts</p>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#0F6CBD] dark:text-[#479EF5]">
              {adminAttempts.length}
            </p>
            <p className="mt-1 font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#9E9E9E]">
              {summary.completionRatePct}% completed · {periodStats.currentAttempts} recent
            </p>
          </div>
        </div>

        <div className="fluent-card p-4 sm:p-5 flex flex-col justify-between gap-2 col-span-2 lg:col-span-1">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Avg Order Value</p>
          <div>
            <p className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
              ₹{summary.avgOrderValue.toLocaleString()}
            </p>
            <p className="mt-1 font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#9E9E9E]">
              {summary.paidOrderCount} paid · ₹{summary.refundedAmount.toLocaleString()} refunded
            </p>
          </div>
        </div>
      </div>

      {/* Row 1: Hero Revenue & Order Momentum (8 cols) + Activation Funnel (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 min-w-0 fluent-card p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Revenue &amp; Order Momentum
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                {revenueMode === 'revenue' ? (
                  <>
                    <ChartLegendDot label="Period Revenue" color={palette.blue} />
                    <ChartLegendDot label="Cumulative Revenue" color={palette.emerald} />
                  </>
                ) : (
                  <ChartLegendDot label="Completed Orders" color={palette.blueSoft} />
                )}
                <span className="text-[11px] text-[#616161] dark:text-[#9E9E9E] font-mono tabular-nums">
                  {revenueMode === 'revenue'
                    ? `₹${periodStats.currentRevenue.toLocaleString()} in ${activeRangeMeta.shortLabel}`
                    : `${periodStats.currentOrders} orders in ${activeRangeMeta.shortLabel}`}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded bg-[#F3F2F1] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#333333] self-start">
              {(
                [
                  { id: 'revenue', label: 'Revenue' },
                  { id: 'orders', label: 'Orders' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRevenueMode(opt.id)}
                  className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                    revenueMode === opt.id
                      ? 'bg-white dark:bg-[#333333] text-[#242424] dark:text-white font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[270px] w-full min-w-0">
            {revenueMode === 'revenue' ? (
              <ResponsiveContainer key="rev-composed" width="100%" height={270} minWidth={0}>
                <ComposedChart data={timelineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="adminRevBarGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={palette.blue} stopOpacity={0.95} />
                      <stop offset="100%" stopColor={palette.blue} stopOpacity={0.55} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={{ stroke: palette.grid }}
                    tickLine={false}
                    minTickGap={16}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={46}
                    domain={[0, (dataMax: number) => Math.max(100, Math.ceil(dataMax * 1.15))]}
                    tickFormatter={formatCompactInr}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={48}
                    domain={[0, (dataMax: number) => Math.max(100, Math.ceil(dataMax * 1.15))]}
                    tickFormatter={formatCompactInr}
                  />
                  <Tooltip
                    cursor={{ fill: palette.hoverFill }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const pt = payload[0]?.payload as TimelineBucket | undefined;
                      if (!pt) return null;
                      return (
                        <GrowthTooltip
                          title={String(label || pt.label)}
                          rows={[
                            {
                              label: 'Period Revenue',
                              value: `₹${pt.revenue.toLocaleString()}`,
                              color: palette.blue,
                            },
                            {
                              label: 'Cumulative',
                              value: `₹${pt.cumulativeRevenue.toLocaleString()}`,
                              color: palette.emerald,
                            },
                          ]}
                          footer={`${pt.orders} completed ${pt.orders === 1 ? 'order' : 'orders'}`}
                        />
                      );
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="revenue"
                    fill="url(#adminRevBarGrad)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="cumulativeRevenue"
                    stroke={palette.emerald}
                    strokeWidth={2.25}
                    dot={{ r: 2.5, strokeWidth: 0, fill: palette.emerald }}
                    activeDot={{ r: 4, strokeWidth: 0, fill: palette.emerald }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer key="rev-orders" width="100%" height={270} minWidth={0}>
                <BarChart data={timelineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={{ stroke: palette.grid }}
                    tickLine={false}
                    minTickGap={16}
                  />
                  <YAxis
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={36}
                    allowDecimals={false}
                    domain={[0, (dataMax: number) => Math.max(1, Math.ceil(dataMax * 1.2))]}
                  />
                  <Tooltip
                    cursor={{ fill: palette.hoverFill }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const pt = payload[0]?.payload as TimelineBucket | undefined;
                      if (!pt) return null;
                      return (
                        <GrowthTooltip
                          title={String(label || pt.label)}
                          rows={[
                            {
                              label: 'Completed Orders',
                              value: `${pt.orders}`,
                              color: palette.blueSoft,
                            },
                            {
                              label: 'Revenue',
                              value: `₹${pt.revenue.toLocaleString()}`,
                              color: palette.emerald,
                            },
                          ]}
                        />
                      );
                    }}
                  />
                  <Bar
                    dataKey="orders"
                    fill={palette.blueSoft}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Conversion & Activation Funnel */}
        <div className="xl:col-span-4 min-w-0 fluent-card p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
              Student Activation Funnel
            </h3>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Unique learners moving from signup to active pass
            </p>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {funnelSteps.map((step, idx) => (
              <div key={step.label} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-[#242424] dark:text-white">
                    {step.label}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                    {step.count}
                    <span className="ml-1.5 text-[11px] font-normal text-[#616161] dark:text-[#9E9E9E]">
                      {step.pctOfTop}%
                    </span>
                  </span>
                </div>
                <div className="h-2.5 w-full rounded bg-[#EFEFEF] dark:bg-[#2C2C2C] overflow-hidden">
                  <div
                    className="h-full rounded transition-all duration-300"
                    style={{
                      width: `${Math.max(step.count > 0 ? 4 : 0, step.pctOfTop)}%`,
                      backgroundColor: step.color,
                    }}
                  />
                </div>
                {idx > 0 && step.stepRate !== null && (
                  <p className="text-[10.5px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
                    {step.stepRate}% progression from previous stage
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EAEAEA] dark:border-[#333333] flex items-center justify-between text-xs">
            <span className="text-[#616161] dark:text-[#ADADAD]">Attempt completion</span>
            <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
              {summary.completedAttemptCount} / {adminAttempts.length} ({summary.completionRatePct}%)
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Acquisition & Engagement (6 cols) + Exam Track Demand (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="min-w-0 fluent-card p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Acquisition &amp; Engagement
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                {engagementMode === 'total' ? (
                  <>
                    <ChartLegendDot label="Total Accounts" color={palette.blue} />
                    <ChartLegendDot label="Test Attempts" color={palette.violet} />
                  </>
                ) : (
                  <>
                    <ChartLegendDot label="New Signups" color={palette.blue} />
                    <ChartLegendDot label="Completed Attempts" color={palette.emerald} />
                  </>
                )}
              </div>
            </div>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded bg-[#F3F2F1] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#333333] self-start">
              {(
                [
                  { id: 'total', label: 'Total Base' },
                  { id: 'activity', label: 'New Activity' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEngagementMode(opt.id)}
                  className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                    engagementMode === opt.id
                      ? 'bg-white dark:bg-[#333333] text-[#242424] dark:text-white font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[250px] w-full min-w-0">
            <ResponsiveContainer key={`eng-${engagementMode}`} width="100%" height={250} minWidth={0}>
              <AreaChart data={timelineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="adminUsersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.blue} stopOpacity={0.24} />
                    <stop offset="100%" stopColor={palette.blue} stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="adminAttemptsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={engagementMode === 'total' ? palette.violet : palette.emerald}
                      stopOpacity={0.22}
                    />
                    <stop
                      offset="100%"
                      stopColor={engagementMode === 'total' ? palette.violet : palette.emerald}
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: palette.axis, fontSize: 11 }}
                  axisLine={{ stroke: palette.grid }}
                  tickLine={false}
                  minTickGap={16}
                />
                <YAxis
                  tick={{ fill: palette.axis, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                  allowDecimals={false}
                  domain={[0, (dataMax: number) => Math.max(1, Math.ceil(dataMax * 1.15))]}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    const pt = payload[0]?.payload as TimelineBucket | undefined;
                    if (!pt) return null;
                    return (
                      <GrowthTooltip
                        title={String(label || pt.label)}
                        rows={
                          engagementMode === 'total'
                            ? [
                                {
                                  label: 'Total Accounts',
                                  value: `${pt.cumulativeUsers}`,
                                  color: palette.blue,
                                },
                                {
                                  label: 'Attempts',
                                  value: `${pt.attempts}`,
                                  color: palette.violet,
                                },
                              ]
                            : [
                                {
                                  label: 'New Signups',
                                  value: `${pt.newUsers}`,
                                  color: palette.blue,
                                },
                                {
                                  label: 'Completed Attempts',
                                  value: `${pt.completedAttempts}`,
                                  color: palette.emerald,
                                },
                              ]
                        }
                        footer={
                          engagementMode === 'total'
                            ? `+${pt.newUsers} new signups in bucket`
                            : `${pt.attempts} total attempts started`
                        }
                      />
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={engagementMode === 'total' ? 'cumulativeUsers' : 'newUsers'}
                  stroke={palette.blue}
                  fill="url(#adminUsersGrad)"
                  strokeWidth={2}
                  activeDot={{ r: 4, strokeWidth: 0, fill: palette.blue }}
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey={engagementMode === 'total' ? 'attempts' : 'completedAttempts'}
                  stroke={engagementMode === 'total' ? palette.violet : palette.emerald}
                  fill="url(#adminAttemptsGrad)"
                  strokeWidth={2}
                  activeDot={{
                    r: 4,
                    strokeWidth: 0,
                    fill: engagementMode === 'total' ? palette.violet : palette.emerald,
                  }}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Exam Track Demand Breakdown */}
        <div className="min-w-0 fluent-card p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Demand by Exam Track
              </h3>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Compare traction across JEE Main, JEE Advanced, and BITSAT
              </p>
            </div>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded bg-[#F3F2F1] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#333333] self-start">
              {(
                [
                  { id: 'attempts', label: 'Attempts' },
                  { id: 'users', label: 'Users' },
                  { id: 'revenue', label: 'Revenue' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExamMetric(opt.id)}
                  className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                    examMetric === opt.id
                      ? 'bg-white dark:bg-[#333333] text-[#242424] dark:text-white font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full min-w-0" style={{ height: examChartHeight }}>
            {examDemandData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-[#616161] dark:text-[#ADADAD]">
                No exam track data recorded yet.
              </div>
            ) : (
              <ResponsiveContainer key={`exam-${examMetric}`} width="100%" height={examChartHeight} minWidth={0}>
                <BarChart
                  data={examDemandData}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 4, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={palette.grid} horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: palette.axis, fontSize: 11 }}
                    axisLine={{ stroke: palette.grid }}
                    tickLine={false}
                    allowDecimals={false}
                    domain={[
                      0,
                      (dataMax: number) =>
                        examMetric === 'revenue'
                          ? Math.max(100, Math.ceil(dataMax * 1.15))
                          : Math.max(1, Math.ceil(dataMax * 1.15)),
                    ]}
                    tickFormatter={(v: number) =>
                      examMetric === 'revenue' ? formatCompactInr(v) : String(v)
                    }
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={96}
                    tick={{ fill: palette.axis, fontSize: 11.5 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: palette.hoverFill }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const row = payload[0]?.payload as
                        | {
                            name: string;
                            users: number;
                            attempts: number;
                            revenue: number;
                          }
                        | undefined;
                      if (!row) return null;
                      return (
                        <GrowthTooltip
                          title={row.name}
                          rows={[
                            { label: 'Target Users', value: `${row.users}`, color: palette.blue },
                            { label: 'Attempts', value: `${row.attempts}`, color: palette.violet },
                            {
                              label: 'Revenue',
                              value: `₹${row.revenue.toLocaleString()}`,
                              color: palette.emerald,
                            },
                          ]}
                        />
                      );
                    }}
                  />
                  <Bar
                    dataKey={examMetric}
                    fill={
                      examMetric === 'revenue'
                        ? palette.emerald
                        : examMetric === 'users'
                        ? palette.blue
                        : palette.violet
                    }
                    radius={[0, 4, 4, 0]}
                    barSize={24}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Series Revenue Mix (7 cols) + Subscription Health Donut & Channels (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-7 min-w-0 fluent-card p-5 flex flex-col">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Revenue by Test Series Package
              </h3>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Completed revenue share and enrollment count per package
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
              {testSeries.length} packages
            </span>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {seriesPerformance.length === 0 ? (
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] text-center py-8">
                No test series packages configured yet.
              </p>
            ) : (
              seriesPerformance.map((row) => {
                const maxRev = Math.max(1, seriesPerformance[0]?.revenue || 0);
                const widthPct = row.revenue > 0 ? Math.max(4, Math.round((row.revenue / maxRev) * 100)) : 0;
                return (
                  <div key={row.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <span className="font-medium text-[#242424] dark:text-white truncate">
                        {row.name}
                      </span>
                      <span className="font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap shrink-0">
                        <span className="font-semibold">₹{row.revenue.toLocaleString()}</span>
                        <span className="ml-2 text-[11px] text-[#616161] dark:text-[#9E9E9E]">
                          {row.enrollments} {row.enrollments === 1 ? 'order' : 'orders'} · {row.sharePct}%
                        </span>
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded bg-[#EFEFEF] dark:bg-[#2C2C2C] overflow-hidden">
                      <div
                        className="h-full rounded transition-all duration-300"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: palette.emerald,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Subscription Health Donut + Payment Channels */}
        <div className="xl:col-span-5 min-w-0 fluent-card p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
              Subscription Health &amp; Channels
            </h3>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Pass lifecycle and payment method mix
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="relative h-[160px] w-[160px] shrink-0">
              {subscriptionSlices.length === 0 ? (
                <div className="h-full w-full rounded-full border-[14px] border-[#EFEFEF] dark:border-[#2C2C2C] flex flex-col items-center justify-center">
                  <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white">
                    0
                  </span>
                  <span className="text-[10.5px] text-[#616161] dark:text-[#9E9E9E]">orders</span>
                </div>
              ) : (
                <>
                  <ResponsiveContainer width={160} height={160}>
                    <PieChart>
                      <Pie
                        data={subscriptionSlices}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={52}
                        outerRadius={72}
                        paddingAngle={2}
                        stroke="none"
                        isAnimationActive={false}
                      >
                        {subscriptionSlices.map((slice) => (
                          <Cell key={slice.name} fill={slice.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const s = payload[0]?.payload as
                            | {
                                name: string;
                                value: number;
                                color: string;
                              }
                            | undefined;
                          if (!s) return null;
                          return (
                            <GrowthTooltip
                              title={s.name}
                              rows={[{ label: 'Passes', value: `${s.value}`, color: s.color }]}
                            />
                          );
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white leading-none">
                      {activePassRate}%
                    </span>
                    <span className="mt-1 text-[10.5px] text-[#616161] dark:text-[#9E9E9E]">
                      active
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex-1 w-full space-y-2.5 text-xs">
              {[
                { label: 'Active 1-Yr Passes', value: summary.activePasses, color: palette.emerald },
                { label: 'Expired (> 365 days)', value: summary.expiredPasses, color: palette.amber },
                { label: 'Refunded Orders', value: summary.refundedPasses, color: palette.rose },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2">
                  <ChartLegendDot label={item.label} color={item.color} />
                  <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                    {item.value}
                  </span>
                </div>
              ))}

              <div className="pt-2.5 border-t border-[#EAEAEA] dark:border-[#333333] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#616161] dark:text-[#ADADAD]">Razorpay Online</span>
                  <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                    ₹{summary.razorpayRevenue.toLocaleString()} ({summary.razorpayCount})
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#616161] dark:text-[#ADADAD]">Admin / Direct</span>
                  <span className="font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                    ₹{summary.manualRevenue.toLocaleString()} ({summary.manualCount})
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EAEAEA] dark:border-[#333333] flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#616161] dark:text-[#9E9E9E] font-mono tabular-nums">
            <span>{exams.length} exams</span>
            <span aria-hidden="true">·</span>
            <span>{tests.length} tests</span>
            <span aria-hidden="true">·</span>
            <span>{questions.length.toLocaleString()} questions</span>
            <span aria-hidden="true">·</span>
            <span>{summary.activeCouponsCount} active coupons</span>
          </div>
        </div>
      </div>

      {/* Row 4: Coupon Code Orders & Revenue Breakdown */}
      <div className="fluent-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EAEAEA] dark:border-[#333333] flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
              Coupon Code Performance
            </h3>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Total completed orders, net amount collected, and discounts given per code
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6]">
            <span>
              <span className="font-semibold text-[#242424] dark:text-white">
                {couponPerformance.totalOrders}
              </span>{' '}
              orders
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-semibold text-[#107C10] dark:text-[#54B054]">
                ₹{couponPerformance.totalRevenue.toLocaleString()}
              </span>{' '}
              revenue
            </span>
            {couponPerformance.totalDiscount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#BC4B09] dark:text-[#F4A261]">
                  ₹{couponPerformance.totalDiscount.toLocaleString()} discounted
                </span>
              </>
            )}
          </div>
        </div>

        {couponPerformance.rows.length === 0 ? (
          <p className="px-5 py-8 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
            No coupons created or redeemed yet. Create codes in the Coupons tab to track order totals here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#EBEBEB] dark:border-[#333333] text-[#616161] dark:text-[#ADADAD]">
                  <th className="px-5 py-2.5 font-semibold">Coupon Code</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Total Orders</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Discount Given</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {couponPerformance.rows.map((row) => (
                  <tr key={row.code} className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40">
                    <td className="px-5 py-3">
                      <span className="font-mono font-bold text-[#242424] dark:text-white">
                        {row.code}
                      </span>
                      {!row.isManaged && (
                        <span className="ml-2 text-[10.5px] text-[#616161] dark:text-[#9E9E9E]">
                          (unlisted)
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                      {row.orders}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-[#BC4B09] dark:text-[#F4A261]">
                      ₹{row.discountGiven.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#107C10] dark:text-[#54B054]">
                      ₹{row.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Compact Unboxed Quick Navigation Strip */}
      {onNavigateSection && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-[#E0E0E0] dark:border-[#333333] text-xs">
          <span className="font-medium text-[#616161] dark:text-[#9E9E9E]">Jump to</span>
          {(
            [
              { id: 'users', label: 'Manage Users' },
              { id: 'payments', label: 'View Payments' },
              { id: 'coupons', label: 'Manage Coupons' },
              { id: 'tests', label: 'Mock Tests & PYQs' },
              { id: 'questions', label: 'Question Bank' },
            ] as const
          ).map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigateSection(link.id)}
              className="inline-flex items-center gap-1 font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
