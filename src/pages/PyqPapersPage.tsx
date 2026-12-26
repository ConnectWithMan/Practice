import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lock,
  Play,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionsForTest,
  isOptionCorrectKey,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import { QuestionMetadataStrip, TestMetadataStrip } from '../components/MetadataBar';
import { resolveQuestionMetadata, resolveTestMetadata } from '../utils/examMetadata';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function PyqPapersPage() {
  const { profile, exams, tests, questions, navigate, isTestSaved, toggleSaveTest, hasTestAccess, openPackageModal } = useApp();
  const resolvedTargetExam =
    profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)
      ? profile.targetExamId
      : 'all';
  const [examFilter, setExamFilter] = useState<string>(resolvedTargetExam);
  const lastTargetRef = useRef<string>(resolvedTargetExam);
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);
  const [expandedSubject, setExpandedSubject] = useState<string>('All');

  useEffect(() => {
    if (lastTargetRef.current !== resolvedTargetExam) {
      lastTargetRef.current = resolvedTargetExam;
      setExamFilter(resolvedTargetExam);
    }
  }, [resolvedTargetExam]);

  const pyqPapers = useMemo(
    () =>
      tests
        .filter((t) => t.type === 'pyq')
        .sort((a, b) => {
          if (a.isFree !== b.isFree) return a.isFree ? -1 : 1;
          return (b.year || 0) - (a.year || 0);
        })
        .map((paper) => {
          const paperQuestions = getQuestionsForTest(paper, questions);
          const meta = resolveTestMetadata(paper, exams, paperQuestions);
          return { paper, paperQuestions, meta };
        }),
    [tests, questions, exams]
  );

  const years = useMemo(() => {
    return Array.from(
      new Set(
        pyqPapers
          .map((item) => item.paper.year)
          .filter((y): y is number => typeof y === 'number')
      )
    ).sort((a, b) => b - a);
  }, [pyqPapers]);

  const filteredPapers = useMemo(() => {
    return pyqPapers.filter(({ paper }) => {
      if (examFilter !== 'all' && paper.examId !== examFilter) return false;
      if (yearFilter !== 'all' && String(paper.year || '') !== yearFilter) return false;
      return true;
    });
  }, [pyqPapers, examFilter, yearFilter]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            Previous-Year Question Papers
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Attempt official 2017–2026 previous-year papers under timed CBT conditions for JEE 2027 and BITSAT 2027 preparation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            aria-label="Filter PYQs by exam"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Exams</option>
            {exams.map((e) => (
              <option key={e.id} value={e.id}>
                {e.shortName}
              </option>
            ))}
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter PYQs by year"
            className="fluent-input h-9 px-3 text-xs font-medium"
          >
            <option value="all">All Years</option>
            {years.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredPapers.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No previous-year papers match your filters
          </p>
          <button
            type="button"
            onClick={() => {
              setExamFilter('all');
              setYearFilter('all');
            }}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Show All PYQ Papers
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPapers.map(({ paper, paperQuestions, meta }) => {
            const canAccess = hasTestAccess(paper);
            const expanded = canAccess && expandedPaperId === paper.id;
            const saved = isTestSaved(paper.id);

            return (
              <div key={paper.id} className="fluent-card overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="min-w-0 space-y-1.5">
                      <h2 className="text-base font-semibold text-[#242424] dark:text-white">
                        {paper.title}
                        {paper.isFree && (
                          <span className="ml-2 text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                            · Free
                          </span>
                        )}
                      </h2>
                      <TestMetadataStrip meta={meta} durationMinutes={paper.durationMinutes} compact />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void toggleSaveTest(paper)}
                        aria-label={saved ? 'Remove saved paper' : 'Save paper'}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded border transition-colors cursor-pointer ${
                          saved
                            ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                            : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#616161] dark:text-[#ADADAD] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>

                      {canAccess ? (
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedSubject('All');
                            setExpandedPaperId(expanded ? null : paper.id);
                          }}
                          className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{expanded ? 'Hide Solutions' : 'Answer Key & Solutions'}</span>
                          {expanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPackageModal({ test: paper })}
                          className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>Answer Key &amp; Solutions</span>
                        </button>
                      )}

                      {canAccess ? (
                        <button
                          type="button"
                          onClick={() => navigate({ view: 'test-runner', testId: paper.id })}
                          className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Attempt Timed</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPackageModal({ test: paper })}
                          className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Unlock</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {expanded && canAccess && (() => {
                  const uniqueSubjects = Array.from(new Set(paperQuestions.map((q) => q.subject)));
                  const visibleQuestions =
                    expandedSubject === 'All'
                      ? paperQuestions
                      : paperQuestions.filter((q) => q.subject === expandedSubject);

                  return (
                    <div className="border-t border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-5 py-5 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                        <span className="font-semibold text-[#242424] dark:text-[#D6D6D6]">
                          Verified Answer Key &amp; Explanations
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {uniqueSubjects.length > 1 && (
                            <div className="flex items-center gap-1">
                              {['All', ...uniqueSubjects].map((sub) => (
                                <button
                                  key={sub}
                                  type="button"
                                  onClick={() => setExpandedSubject(sub)}
                                  className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                                    expandedSubject === sub
                                      ? 'bg-[#0F6CBD] text-white'
                                      : 'bg-white dark:bg-[#242424] border border-[#D1D1D1] dark:border-[#424242] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F0F0F0] dark:hover:bg-[#333333]'
                                  }`}
                                >
                                  {sub}
                                </button>
                              ))}
                            </div>
                          )}
                          <span className="font-mono tabular-nums">
                            {visibleQuestions.length} items
                          </span>
                        </div>
                      </div>

                      {visibleQuestions.length === 0 ? (
                        <p className="text-xs text-[#616161]">
                          Questions for this paper are being prepared.
                        </p>
                      ) : (
                        <div className="space-y-5 divide-y divide-[#E0E0E0] dark:divide-[#333333]">
                          {visibleQuestions.map((q, idx) => {
                            const origNum =
                              paperQuestions.findIndex((item) => item.id === q.id) + 1;
                            const isNumerical = q.questionType === 'numerical';
                            const qMeta = resolveQuestionMetadata(q, exams, tests);

                            return (
                              <div key={q.id} className={idx > 0 ? 'pt-5' : ''}>
                                <QuestionMetadataStrip
                                  meta={qMeta}
                                  extraRight={
                                    <span className="font-mono tabular-nums text-xs font-semibold text-[#242424] dark:text-white">
                                      Q{origNum}
                                    </span>
                                  }
                                />
                                <div className="mt-2 text-sm font-medium text-[#242424] dark:text-white leading-relaxed">
                                  <MathText text={q.prompt} />
                                </div>
                                <QuestionMedia question={q} compact />
                                {isNumerical ? (
                                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-2 rounded border border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] text-xs sm:text-sm font-medium">
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    <span>Official Numerical Key:</span>
                                    <span className="font-mono font-bold">
                                      {formatOfficialAnswerKey(q)}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {q.options.map((opt, oIdx) => {
                                      const isAnswer = isOptionCorrectKey(q, oIdx);
                                      const optImg = q.optionImages?.[oIdx];
                                      return (
                                        <div
                                          key={oIdx}
                                          className={`px-3 py-2 rounded border text-xs sm:text-sm flex items-start gap-2 ${
                                            isAnswer
                                              ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium'
                                              : 'border-[#E0E0E0] dark:border-[#383838] bg-white dark:bg-[#242424] text-[#424242] dark:text-[#D6D6D6]'
                                          }`}
                                        >
                                          <span className="font-mono text-xs font-semibold shrink-0 mt-0.5">
                                            {OPTION_LABELS[oIdx]}.
                                          </span>
                                          <div className="flex-1 min-w-0 space-y-1.5">
                                            {opt && <MathText text={opt} />}
                                            {optImg && (
                                              <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                                <img
                                                  src={optImg}
                                                  alt={`Option ${OPTION_LABELS[oIdx]} graph`}
                                                  loading="lazy"
                                                  className="max-h-[150px] w-auto max-w-full object-contain"
                                                />
                                              </div>
                                            )}
                                          </div>
                                          {isAnswer && (
                                            <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                                <div className="mt-3 p-3.5 rounded bg-white dark:bg-[#242424] border border-[#E0E0E0] dark:border-[#383838]">
                                  <p className="text-xs font-semibold text-[#242424] dark:text-white">
                                    Solution · Correct Answer: {formatOfficialAnswerKey(q)}
                                  </p>
                                  <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                                    <MathText text={q.explanation} />
                                  </div>
                                  {q.explanationImageUrl && (
                                    <div className="mt-2.5 rounded-lg border border-[#E0E0E0] dark:border-[#383838] bg-white p-2.5 flex justify-center overflow-x-auto">
                                      <img
                                        src={q.explanationImageUrl}
                                        alt={`Solution diagram for ${q.chapter}`}
                                        loading="lazy"
                                        className="max-h-[280px] w-auto max-w-full object-contain"
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
