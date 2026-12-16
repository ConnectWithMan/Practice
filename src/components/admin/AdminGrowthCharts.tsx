import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { isPaymentActive, isPaymentExpired, toDateSafe } from '../../utils/access';

type TimeRange = '30d' | '6m' | '12m';

interface BucketPoint {
  key: string;
  label: string;
  revenue: number;
  cumulativeRevenue: number;
  orders: number;
  newUsers: number;
  cumulativeUsers: number;
  attempts: number;
}

function getBucketKey(date: Date, mode: 'day' | 'month'): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  if (mode === 'month') return `${y}-${m}`;
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatBucketLabel(date: Date, mode: 'day' | 'month'): string {
  if (mode === 'month') {
    return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  }
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

export function AdminGrowthCharts() {
  const { theme, adminUsers, adminPayments, adminAttempts, testSeries } = useApp();
  const [range, setRange] = useState<TimeRange>('6m');

  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#333333' : '#EAEAEA';
  const axisTickColor = isDark ? '#ADADAD' : '#616161';
  const tooltipStyle: React.CSSProperties = {
    backgroundColor: isDark ? '#242424' : '#FFFFFF',
    borderColor: isDark ? '#424242' : '#D1D1D1',
    borderRadius: '6px',
    fontSize: '12px',
    color: isDark ? '#F5F5F5' : '#242424',
  };

  const timelineData = useMemo<BucketPoint[]>(() => {
    const now = new Date();
    const mode: 'day' | 'month' = range === '30d' ? 'day' : 'month';
    const buckets: { key: string; label: string; startMs: number }[] = [];

    if (range === '30d') {
      for (let i = 29; i >= 0; i -= 1) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        buckets.push({
          key: getBucketKey(d, 'day'),
          label: formatBucketLabel(d, 'day'),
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
    const revByKey = new Map<string, number>();
    const ordersByKey = new Map<string, number>();
    const usersByKey = new Map<string, number>();
    const attemptsByKey = new Map<string, number>();

    let baselineRevenue = 0;
    let baselineUsers = 0;

    for (const p of adminPayments) {
      if (p.status !== 'completed') continue;
      const d = toDateSafe(p.createdAt);
      if (!d) continue;
      if (d.getTime() < firstStartMs) {
        baselineRevenue += p.amount;
        continue;
      }
      const key = getBucketKey(d, mode);
      revByKey.set(key, (revByKey.get(key) || 0) + p.amount);
      ordersByKey.set(key, (ordersByKey.get(key) || 0) + 1);
    }

    for (const u of adminUsers) {
      const d = toDateSafe(u.createdAt);
      if (!d) continue;
      if (d.getTime() < firstStartMs) {
        baselineUsers += 1;
        continue;
      }
      const key = getBucketKey(d, mode);
      usersByKey.set(key, (usersByKey.get(key) || 0) + 1);
    }

    for (const a of adminAttempts) {
      const d = toDateSafe(a.createdAt || a.updatedAt);
      if (!d || d.getTime() < firstStartMs) continue;
      const key = getBucketKey(d, mode);
      attemptsByKey.set(key, (attemptsByKey.get(key) || 0) + 1);
    }

    let runningRev = baselineRevenue;
    let runningUsers = baselineUsers;

    return buckets.map((b) => {
      const revenue = revByKey.get(b.key) || 0;
      const orders = ordersByKey.get(b.key) || 0;
      const newUsers = usersByKey.get(b.key) || 0;
      const attempts = attemptsByKey.get(b.key) || 0;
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
      };
    });
  }, [adminAttempts, adminPayments, adminUsers, range]);

  const seriesPerformance = useMemo(() => {
    const map = new Map<
      string,
      { name: string; revenue: number; enrollments: number }
    >();

    for (const s of testSeries) {
      const shortName = s.title
        .replace(' 2027 ', ' ')
        .replace(' Complete Mock Series', ' Main')
        .replace(' IIT Ranker Series', ' Adv')
        .replace(' Combined Series', ' Combo')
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

    return Array.from(map.values());
  }, [adminPayments, testSeries]);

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

    for (const p of adminPayments) {
      if (p.status === 'refunded') {
        refundedAmount += p.amount;
        refundedPasses += 1;
      } else {
        grossRevenue += p.amount;
        if (isPaymentActive(p, now)) activePasses += 1;
        else if (isPaymentExpired(p, now)) expiredPasses += 1;

        if (p.paymentMethod.toLowerCase().includes('razorpay') || p.razorpayPaymentId) {
          razorpayRevenue += p.amount;
          razorpayCount += 1;
        } else {
          manualRevenue += p.amount;
          manualCount += 1;
        }
      }
    }

    const paidOrders = adminPayments.filter((p) => p.status === 'completed' && p.amount > 0);
    const avgOrderValue =
      paidOrders.length > 0 ? Math.round(grossRevenue / paidOrders.length) : 0;
    const conversionPct =
      adminUsers.length > 0
        ? Math.min(100, Math.round((activePasses / adminUsers.length) * 100))
        : 0;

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
      avgOrderValue,
      conversionPct,
    };
  }, [adminPayments, adminUsers.length]);

  const totalPurchaseRows = Math.max(1, adminPayments.length);

  return (
    <div className="space-y-4">
      {/* Header & Timeframe Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
            Platform &amp; Financial Growth Analytics
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            Live revenue, 1-year subscription volume, registrations, and test attempts
          </p>
        </div>

        <div
          role="group"
          aria-label="Growth timeframe"
          className="inline-flex items-center gap-1 p-1 rounded-md bg-[#F3F2F1] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#383838] self-start"
        >
          {(
            [
              { id: '30d', label: '30 Days' },
              { id: '6m', label: '6 Months' },
              { id: '12m', label: '12 Months' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRange(opt.id)}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                range === opt.id
                  ? 'bg-white dark:bg-[#333333] text-[#242424] dark:text-white shadow-xs font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Financial Snapshot Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Active 1-Yr Subscriptions
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#107C10] dark:text-[#54B054]">
            {summary.activePasses}
          </p>
          <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
            {summary.conversionPct}% of registered accounts
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Avg Order Value
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
            ₹{summary.avgOrderValue.toLocaleString()}
          </p>
          <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
            Across paid enrollments
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Razorpay Checkout Share
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            ₹{summary.razorpayRevenue.toLocaleString()}
          </p>
          <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
            {summary.razorpayCount} online orders
          </p>
        </div>

        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Refunded Volume
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#C50F1F] dark:text-[#F1707B]">
            ₹{summary.refundedAmount.toLocaleString()}
          </p>
          <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
            {summary.refundedPasses} refunded · {summary.expiredPasses} expired
          </p>
        </div>
      </div>

      {/* Row 1: Financial Growth + Platform User & Attempt Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="fluent-card p-5">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Financial Growth (INR)
              </h3>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Period revenue vs cumulative net revenue
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
              ₹{summary.grossRevenue.toLocaleString()} total
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={timelineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={{ stroke: gridStroke }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `₹${v}`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `₹${v}`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: unknown, name: unknown) => [
                    `₹${Number(value || 0).toLocaleString()}`,
                    String(name || ''),
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  name="Period Revenue"
                  fill="#0F6CBD"
                  radius={[3, 3, 0, 0]}
                  barSize={range === '30d' ? 8 : 22}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="cumulativeRevenue"
                  name="Cumulative Revenue"
                  stroke="#107C10"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="fluent-card p-5">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                Platform Growth (Accounts &amp; Attempts)
              </h3>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                Cumulative accounts and test attempt activity
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
              {adminUsers.length} users · {adminAttempts.length} attempts
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={{ stroke: gridStroke }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area
                  type="monotone"
                  dataKey="cumulativeUsers"
                  name="Total Accounts"
                  stroke="#0F6CBD"
                  fill="#0F6CBD"
                  fillOpacity={0.16}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="attempts"
                  name="Test Attempts"
                  stroke="#8764B8"
                  fill="#8764B8"
                  fillOpacity={0.14}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Series Revenue Mix + Subscription Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="fluent-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
              Revenue by Test Series Package
            </h3>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Completed revenue (₹) and order count per package
            </p>
          </div>

          <div className="h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={seriesPerformance}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={{ stroke: gridStroke }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `₹${v}`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: unknown, name: unknown) => [
                    String(name) === 'Revenue'
                      ? `₹${Number(value || 0).toLocaleString()}`
                      : String(value || 0),
                    String(name || ''),
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="#107C10"
                  radius={[3, 3, 0, 0]}
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="fluent-card p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
              1-Year Access &amp; Payment Channel Distribution
            </h3>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Current standing of all recorded purchases
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              {
                label: 'Active 1-Year Passes',
                count: summary.activePasses,
                color: 'bg-[#107C10] dark:bg-[#54B054]',
                text: 'text-[#107C10] dark:text-[#54B054]',
              },
              {
                label: 'Expired (> 365 days)',
                count: summary.expiredPasses,
                color: 'bg-[#BC4B09] dark:bg-[#F4A261]',
                text: 'text-[#BC4B09] dark:text-[#F4A261]',
              },
              {
                label: 'Refunded Orders',
                count: summary.refundedPasses,
                color: 'bg-[#C50F1F] dark:bg-[#F1707B]',
                text: 'text-[#C50F1F] dark:text-[#F1707B]',
              },
            ].map((row) => {
              const pct = Math.round((row.count / totalPurchaseRows) * 100);
              return (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#242424] dark:text-white">{row.label}</span>
                    <span className={`font-mono tabular-nums font-semibold ${row.text}`}>
                      {row.count} ({adminPayments.length === 0 ? 0 : pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#ECEBE9] dark:bg-[#333333] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${adminPayments.length === 0 ? 0 : pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E0E0E0] dark:border-[#383838] grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-[#616161] dark:text-[#ADADAD]">Razorpay Verified</p>
              <p className="mt-0.5 font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                ₹{summary.razorpayRevenue.toLocaleString()} · {summary.razorpayCount} orders
              </p>
            </div>
            <div>
              <p className="text-[#616161] dark:text-[#ADADAD]">Admin Grants / Direct</p>
              <p className="mt-0.5 font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                ₹{summary.manualRevenue.toLocaleString()} · {summary.manualCount} orders
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
