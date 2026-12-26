import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MinusCircle,
  TimerOff,
  Zap,
} from 'lucide-react';
import {
  BlunderBreakdownSummary,
  BlunderCategory,
  formatSecondsShort,
} from '../utils/performanceAnalytics';

interface BlunderBreakdownCardProps {
  breakdown: BlunderBreakdownSummary;
  title?: string;
  subtitle?: string;
  activeCategory?: BlunderCategory | null;
  onSelectCategory?: (category: BlunderCategory) => void;
}

const VISIBLE_CATEGORIES: BlunderCategory[] = [
  'rush_blunder',
  'time_trap',
  'concept_gap',
  'overtime_correct',
  'skipped_drain',
  'fast_correct',
];

function getCategoryStyle(category: BlunderCategory) {
  switch (category) {
    case 'rush_blunder':
      return {
        icon: Zap,
        accentText: 'text-[#E11D48] dark:text-[#FB7185]',
        barColor: 'bg-[#E11D48] dark:bg-[#FB7185]',
        activeBg: 'bg-[#FFF1F2] dark:bg-[#2F181A]',
      };
    case 'time_trap':
      return {
        icon: TimerOff,
        accentText: 'text-[#E11D48] dark:text-[#FB7185]',
        barColor: 'bg-[#FB7185] dark:bg-[#F43F5E]',
        activeBg: 'bg-[#FFF1F2] dark:bg-[#2F181A]',
      };
    case 'concept_gap':
      return {
        icon: AlertTriangle,
        accentText: 'text-[#D97706] dark:text-[#FBBF24]',
        barColor: 'bg-[#D97706] dark:bg-[#FBBF24]',
        activeBg: 'bg-[#FFFBEB] dark:bg-[#2E2115]',
      };
    case 'overtime_correct':
      return {
        icon: Clock,
        accentText: 'text-[#0891B2] dark:text-[#22D3EE]',
        barColor: 'bg-[#0891B2] dark:bg-[#22D3EE]',
        activeBg: 'bg-[#ECFEFF] dark:bg-[#102A30]',
      };
    case 'skipped_drain':
      return {
        icon: MinusCircle,
        accentText: 'text-[#2563EB] dark:text-[#60A5FA]',
        barColor: 'bg-[#2563EB] dark:bg-[#60A5FA]',
        activeBg: 'bg-[#EFF6FF] dark:bg-[#0E2A47]',
      };
    default:
      return {
        icon: CheckCircle2,
        accentText: 'text-[#059669] dark:text-[#34D399]',
        barColor: 'bg-[#059669] dark:bg-[#34D399]',
        activeBg: 'bg-[#ECFDF5] dark:bg-[#132B13]',
      };
  }
}

export function BlunderBreakdownCard({
  breakdown,
  title = 'Time-Spent & Blunder Breakdown',
  subtitle,
  activeCategory,
  onSelectCategory,
}: BlunderBreakdownCardProps) {
  const interactive = Boolean(onSelectCategory);
  const resolvedSubtitle =
    subtitle ||
    `Benchmarked against your target pace of ${formatSecondsShort(breakdown.targetPaceSec)}/Q.`;

  const totalCategoryQuestions = VISIBLE_CATEGORIES.reduce(
    (sum, cat) => sum + breakdown.byCategory[cat].count,
    0
  );
  const totalTimeSec = VISIBLE_CATEGORIES.reduce(
    (sum, cat) => sum + breakdown.byCategory[cat].totalTimeSec,
    0
  );

  return (
    <section className="fluent-card overflow-hidden print-avoid-break">
      <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EBEBEB] dark:border-[#333333]">
        <div>
          <h2 className="text-sm font-semibold text-[#242424] dark:text-white">{title}</h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">{resolvedSubtitle}</p>
        </div>
        <span className="font-mono tabular-nums text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] whitespace-nowrap shrink-0">
          Target: {formatSecondsShort(breakdown.targetPaceSec)} / Q
        </span>
      </div>

      {!breakdown.hasTimingData ? (
        <p className="py-8 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
          Per-question timing will appear here automatically on your next timed CBT attempt.
        </p>
      ) : (
        <>
          {/* Proportional Time Allocation Bar */}
          {totalTimeSec > 0 && (
            <div className="px-5 py-3.5 border-b border-[#EBEBEB] dark:border-[#333333] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#616161] dark:text-[#ADADAD]">
                <span>Share of Total Time Spent</span>
                <span className="font-mono tabular-nums">{formatSecondsShort(totalTimeSec)} total</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B] gap-px">
                {VISIBLE_CATEGORIES.map((cat) => {
                  const stat = breakdown.byCategory[cat];
                  if (stat.totalTimeSec <= 0) return null;
                  const pct = (stat.totalTimeSec / totalTimeSec) * 100;
                  const style = getCategoryStyle(cat);
                  return (
                    <div
                      key={cat}
                      title={`${stat.label}: ${formatSecondsShort(stat.totalTimeSec)} (${Math.round(pct)}%)`}
                      className={`h-full transition-opacity ${style.barColor}`}
                      style={{ width: `${Math.max(pct, 1.5)}%` }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Hairline-Divided Single-Elevation Grid (No Nested Bordered Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 divide-[#EBEBEB] dark:divide-[#333333]">
            {VISIBLE_CATEGORIES.map((cat, idx) => {
              const stat = breakdown.byCategory[cat];
              const style = getCategoryStyle(cat);
              const Icon = style.icon;
              const isActive = activeCategory === cat;
              const sharePct =
                totalCategoryQuestions > 0
                  ? Math.round((stat.count / totalCategoryQuestions) * 100)
                  : 0;
              const marksLabel =
                stat.marksImpact > 0
                  ? `+${stat.marksImpact}`
                  : stat.marksImpact < 0
                  ? `${stat.marksImpact}`
                  : '0';

              const borderClasses = `${idx >= 3 ? 'lg:border-t lg:border-[#EBEBEB] dark:lg:border-[#333333]' : ''} ${
                idx % 3 !== 0 ? 'lg:border-l lg:border-[#EBEBEB] dark:lg:border-[#333333]' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-[#EBEBEB] dark:sm:border-[#333333] lg:border-t-0' : ''} ${
                idx % 2 !== 0 ? 'sm:border-l sm:border-[#EBEBEB] dark:sm:border-[#333333] lg:border-l-0' : ''
              }`;

              const content = (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${style.accentText}`} />
                      <span className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                        {stat.label}
                      </span>
                    </div>
                    <span className={`font-mono tabular-nums text-lg font-bold leading-none shrink-0 ${style.accentText}`}>
                      {stat.count}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#616161] dark:text-[#ADADAD]">
                    {stat.description}
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-[#F1F5F9] dark:bg-[#2B2B2B] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${style.barColor}`}
                        style={{ width: `${sharePct}%` }}
                      />
                    </div>
                    <span className="font-mono tabular-nums text-[10px] text-[#616161] dark:text-[#ADADAD] w-8 text-right">
                      {sharePct}%
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono tabular-nums">
                    <span className="text-[#424242] dark:text-[#D6D6D6]">
                      {formatSecondsShort(stat.totalTimeSec)} spent
                    </span>
                    <span
                      className={
                        stat.marksImpact > 0
                          ? 'font-semibold text-[#059669] dark:text-[#34D399]'
                          : stat.marksImpact < 0
                          ? 'font-semibold text-[#E11D48] dark:text-[#FB7185]'
                          : 'text-[#616161] dark:text-[#ADADAD]'
                      }
                    >
                      {marksLabel} marks
                    </span>
                  </div>
                </>
              );

              if (interactive) {
                return (
                  <button
                    key={cat}
                    type="button"
                    disabled={stat.count === 0}
                    onClick={() => onSelectCategory?.(cat)}
                    className={`p-4 text-left transition-colors ${borderClasses} ${
                      isActive
                        ? style.activeBg
                        : 'hover:bg-[#FAFAFA] dark:hover:bg-[#2A2A2A]/60'
                    } ${stat.count === 0 ? 'opacity-50 cursor-default' : 'cursor-pointer'}`}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <div key={cat} className={`p-4 ${borderClasses}`}>
                  {content}
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
