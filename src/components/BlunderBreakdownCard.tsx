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
        accentText: 'text-[#C50F1F] dark:text-[#F1707B]',
        borderActive: 'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#2F181A]',
      };
    case 'time_trap':
      return {
        icon: TimerOff,
        accentText: 'text-[#C50F1F] dark:text-[#F1707B]',
        borderActive: 'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#2F181A]',
      };
    case 'concept_gap':
      return {
        icon: AlertTriangle,
        accentText: 'text-[#BC4B09] dark:text-[#F4A261]',
        borderActive: 'border-[#BC4B09] dark:border-[#F4A261] bg-[#FFF8F1] dark:bg-[#2E2115]',
      };
    case 'overtime_correct':
      return {
        icon: Clock,
        accentText: 'text-[#BC4B09] dark:text-[#F4A261]',
        borderActive: 'border-[#BC4B09] dark:border-[#F4A261] bg-[#FFF8F1] dark:bg-[#2E2115]',
      };
    case 'skipped_drain':
      return {
        icon: MinusCircle,
        accentText: 'text-[#0F6CBD] dark:text-[#479EF5]',
        borderActive: 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47]',
      };
    default:
      return {
        icon: CheckCircle2,
        accentText: 'text-[#107C10] dark:text-[#54B054]',
        borderActive: 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#132B13]',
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

  return (
    <section className="fluent-card p-5 space-y-4 print-avoid-break">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#242424] dark:text-white">{title}</h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">{resolvedSubtitle}</p>
        </div>
        <span className="font-mono tabular-nums text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
          Target: {formatSecondsShort(breakdown.targetPaceSec)} / Q
        </span>
      </div>

      {!breakdown.hasTimingData ? (
        <p className="py-5 text-center text-xs text-[#616161] dark:text-[#ADADAD]">
          Per-question timing will appear here automatically on your next timed CBT attempt.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {VISIBLE_CATEGORIES.map((cat) => {
            const stat = breakdown.byCategory[cat];
            const style = getCategoryStyle(cat);
            const Icon = style.icon;
            const isActive = activeCategory === cat;
            const marksLabel =
              stat.marksImpact > 0
                ? `+${stat.marksImpact} marks`
                : stat.marksImpact < 0
                ? `${stat.marksImpact} marks`
                : '0 marks';

            const content = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${style.accentText}`} />
                    <span className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                      {stat.label}
                    </span>
                  </div>
                  <span className={`font-mono tabular-nums text-sm font-bold shrink-0 ${style.accentText}`}>
                    {stat.count}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-[#616161] dark:text-[#ADADAD]">
                  {stat.description}
                </p>
                <div className="mt-2.5 pt-2 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between text-[11px] font-mono tabular-nums">
                  <span className="text-[#424242] dark:text-[#D6D6D6]">
                    {formatSecondsShort(stat.totalTimeSec)} spent
                  </span>
                  <span
                    className={
                      stat.marksImpact > 0
                        ? 'font-semibold text-[#107C10] dark:text-[#54B054]'
                        : stat.marksImpact < 0
                        ? 'font-semibold text-[#C50F1F] dark:text-[#F1707B]'
                        : 'text-[#616161] dark:text-[#ADADAD]'
                    }
                  >
                    {marksLabel}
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
                  className={`text-left rounded-lg border p-3.5 transition-colors ${
                    isActive
                      ? style.borderActive
                      : 'border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] hover:border-[#0F6CBD] dark:hover:border-[#479EF5]'
                  } ${stat.count === 0 ? 'opacity-55 cursor-default' : 'cursor-pointer'}`}
                >
                  {content}
                </button>
              );
            }

            return (
              <div
                key={cat}
                className="rounded-lg border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] p-3.5"
              >
                {content}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
