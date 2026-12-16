import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSeriesCoveredExamIds, getSeriesExamBadgeLabel } from '../data/seedCatalog';
import { EnrollModal } from '../components/EnrollModal';
import type { TestSeries } from '../types/exam';

export function TestSeriesPage() {
  const { exams, testSeries, navigate, isSeriesEnrolled } = useApp();
  const [examFilter, setExamFilter] = useState<string>('all');
  const [enrollingSeries, setEnrollingSeries] = useState<TestSeries | null>(null);

  const filtered = useMemo(() => {
    return testSeries.filter((s) => {
      if (examFilter !== 'all' && !getSeriesCoveredExamIds(s).includes(examFilter)) return false;
      return true;
    });
  }, [testSeries, examFilter]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header + Fluent Command Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            JEE 2027 Test Series
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Full-season JEE 2027 structured test series with percentile analytics and detailed 2017–2026 solution archives.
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

      {filtered.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No test series match these filters
          </p>
          <button
            type="button"
            onClick={() => setExamFilter('all')}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Show All Test Series
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            filtered.length >= 3 ? 'lg:grid-cols-3' : ''
          } gap-4`}
        >
          {filtered.map((series) => {
            const coveredExams = getSeriesCoveredExamIds(series);
            const examBadge = getSeriesExamBadgeLabel(series, exams);
            const isCombo = coveredExams.length > 1;
            const enrolled = isSeriesEnrolled(series.id);
            return (
              <div
                key={series.id}
                className="fluent-card p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    {examBadge} ·{' '}
                    <span className="font-mono tabular-nums">{series.totalTests} tests</span> ·{' '}
                    {series.isFree ? 'Free' : isCombo ? 'Combined Pass' : 'Paid Series'}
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
                        isCombo
                          ? navigate({ view: 'mock-tests' })
                          : navigate({ view: 'exam-detail', examId: series.examId, tab: 'mocks' })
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
