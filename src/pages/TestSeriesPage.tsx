import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EnrollModal } from '../components/EnrollModal';
import type { TestSeries } from '../types/exam';

export function TestSeriesPage() {
  const { exams, testSeries, navigate, isSeriesEnrolled } = useApp();
  const [examFilter, setExamFilter] = useState<string>('all');
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [enrollingSeries, setEnrollingSeries] = useState<TestSeries | null>(null);

  const filtered = useMemo(() => {
    return testSeries.filter((s) => {
      if (examFilter !== 'all' && s.examId !== examFilter) return false;
      if (pricingFilter === 'free' && !s.isFree) return false;
      if (pricingFilter === 'paid' && s.isFree) return false;
      return true;
    });
  }, [testSeries, examFilter, pricingFilter]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header + Fluent Command Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            Exam-Wise Test Series
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Free baseline series and full-season paid test calendars with percentile analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            aria-label="Filter test series by exam"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Exams</option>
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Fluent 2 Pivot Filter Bar */}
      <div className="flex items-center gap-6 border-b border-[#E0E0E0] dark:border-[#383838]">
        {(
          [
            { id: 'all', label: 'All Plans' },
            { id: 'free', label: 'Free Series' },
            { id: 'paid', label: 'Paid Series' },
          ] as const
        ).map((opt) => {
          const active = pricingFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPricingFilter(opt.id)}
              className={`relative pb-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
              }`}
            >
              {opt.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                />
              )}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No test series match these filters
          </p>
          <button
            type="button"
            onClick={() => {
              setExamFilter('all');
              setPricingFilter('all');
            }}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Show All Test Series
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((series) => {
            const exam = exams.find((e) => e.id === series.examId);
            const enrolled = isSeriesEnrolled(series.id);
            return (
              <div
                key={series.id}
                className="fluent-card p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    {exam?.shortName || series.examId} ·{' '}
                    <span className="font-mono tabular-nums">{series.totalTests} tests</span> ·{' '}
                    {series.isFree ? 'Free' : 'Paid Series'}
                  </p>
                  <h2 className="mt-1.5 text-base font-semibold text-[#242424] dark:text-white">
                    {series.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                    {series.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {series.highlights.map((h) => (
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

                <div className="mt-5 pt-4 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
                      {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
                    </p>
                    <p className="text-[11px] text-[#616161] dark:text-[#9E9E9E]">
                      Instant CBT access
                    </p>
                  </div>

                  {enrolled ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigate({ view: 'exam-detail', examId: series.examId, tab: 'mocks' })
                      }
                      className="px-3.5 py-2 text-xs font-semibold text-[#107C10] dark:text-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] border border-[#9FD89F] dark:border-[#245A24] rounded cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Enrolled · Open
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEnrollingSeries(series)}
                      className="fluent-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {series.isFree ? 'Enroll Free' : 'Enroll Now'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <EnrollModal series={enrollingSeries} onClose={() => setEnrollingSeries(null)} />
    </div>
  );
}
