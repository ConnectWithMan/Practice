import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSET_IMAGES } from '../data/seedCatalog';
import { ResilientImage } from '../components/ResilientImage';

function getExamImage(imageKey?: string): string {
  if (imageKey === 'medical') return ASSET_IMAGES.medical;
  if (imageKey === 'aptitude') return ASSET_IMAGES.aptitude;
  return ASSET_IMAGES.stem;
}

export function ExamsPage() {
  const { exams, tests, testSeries, questions, navigate } = useApp();
  const [queryText, setQueryText] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(exams.map((e) => e.category)))],
    [exams]
  );

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return exams.filter((e) => {
      if (category !== 'All' && e.category !== category) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.shortName.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [exams, category, queryText]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Command Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            Exam Directory
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Select JEE Main or JEE Advanced for full-length mocks, test series, solved PYQ papers, and chapter drills.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#616161] dark:text-[#ADADAD] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Filter exams or subjects..."
            aria-label="Filter exams or subjects"
            className="fluent-input w-full h-9 pl-9 pr-3 text-xs placeholder:text-[#707070]"
          />
        </div>
      </div>

      {/* Fluent 2 Pivot Filter Tabs */}
      <div className="flex items-center gap-6 border-b border-[#E0E0E0] dark:border-[#383838] overflow-x-auto">
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`relative pb-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
              }`}
            >
              {cat}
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
            No matching exams found
          </p>
          <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
            Clear your search criteria to browse all exam tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setQueryText('');
              setCategory('All');
            }}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((exam) => {
            const mockCount = tests.filter((t) => t.examId === exam.id && t.type !== 'pyq').length;
            const pyqCount = tests.filter((t) => t.examId === exam.id && t.type === 'pyq').length;
            const seriesCount = testSeries.filter((s) => s.examId === exam.id).length;
            const qCount = questions.filter((q) => q.examId === exam.id).length;

            return (
              <article
                key={exam.id}
                onClick={() => navigate({ view: 'exam-detail', examId: exam.id })}
                className="fluent-card-interactive overflow-hidden cursor-pointer flex flex-col group"
              >
                <div className="aspect-[16/9] bg-[#F0F0F0] dark:bg-[#1F1F1F] overflow-hidden border-b border-[#E0E0E0] dark:border-[#383838]">
                  <ResilientImage
                    src={getExamImage(exam.imageKey)}
                    alt={`${exam.name} overview`}
                    fallbackTitle={exam.shortName}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                      {exam.category} · {exam.subjects.join(' / ')}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-[#242424] dark:text-white group-hover:text-[#0F6CBD] dark:group-hover:text-[#479EF5] transition-colors">
                      {exam.name}
                    </h2>
                    <p className="mt-1.5 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                      {exam.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-2 text-xs font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                    <span>
                      {mockCount} mocks · {pyqCount} PYQs · {seriesCount} series · {qCount} Qs
                    </span>
                    <span className="font-sans inline-flex items-center gap-1 font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
