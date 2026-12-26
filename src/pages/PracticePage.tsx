import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Lock, RotateCcw, Timer, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  isAnswerCorrect,
  isOptionCorrectKey,
  isOptionUserSelected,
  isQuestionAnswered,
  parseMultiSelection,
  serializeMultiSelection,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import { QuestionMetadataStrip } from '../components/MetadataBar';
import { resolveQuestionMetadata } from '../utils/examMetadata';
import type { DifficultyLevel, QuestionType, SyllabusTrack } from '../types/exam';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const PAGE_SIZE = 25;

interface PracticePageProps {
  initialExamId?: string;
  initialSubject?: string;
  initialChapter?: string;
  initialTopic?: string;
}

export function PracticePage({
  initialExamId,
  initialSubject,
  initialChapter,
  initialTopic,
}: PracticePageProps) {
  const {
    profile,
    exams,
    tests,
    questions,
    hasQuestionAccess,
    getSeriesForExam,
    openPackageModal,
    requireAuth,
    openQuizBuilder,
  } = useApp();

  const resolvedTargetExam =
    profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)
      ? profile.targetExamId
      : 'all';
  const [selectedExamId, setSelectedExamId] = useState<string>(initialExamId || resolvedTargetExam);
  const lastTargetRef = useRef<string>(resolvedTargetExam);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubject || 'All');
  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapter || 'All');
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic || 'All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [selectedQuestionType, setSelectedQuestionType] = useState<'All' | QuestionType>('All');
  const [selectedSyllabus, setSelectedSyllabus] = useState<'All' | SyllabusTrack>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  // Sync deep-link props whenever navigation changes
  useEffect(() => {
    if (initialExamId) setSelectedExamId(initialExamId);
    if (initialSubject) setSelectedSubject(initialSubject);
    if (initialChapter) setSelectedChapter(initialChapter);
    if (initialTopic) setSelectedTopic(initialTopic);
    setVisibleCount(PAGE_SIZE);
  }, [initialExamId, initialSubject, initialChapter, initialTopic]);

  // Default to target exam on profile load/change when not deep-linked
  useEffect(() => {
    if (initialExamId) return;
    if (lastTargetRef.current !== resolvedTargetExam) {
      lastTargetRef.current = resolvedTargetExam;
      setSelectedExamId(resolvedTargetExam);
      if (!initialSubject) setSelectedSubject('All');
      if (!initialChapter) setSelectedChapter('All');
      if (!initialTopic) setSelectedTopic('All');
      setVisibleCount(PAGE_SIZE);
    }
  }, [initialExamId, initialSubject, initialChapter, initialTopic, resolvedTargetExam]);

  const enrichedQuestions = useMemo(() => {
    return questions.map((q) => ({
      question: q,
      meta: resolveQuestionMetadata(q, exams, tests),
    }));
  }, [questions, exams, tests]);

  const examScoped = useMemo(() => {
    if (selectedExamId === 'all') return enrichedQuestions;
    return enrichedQuestions.filter((item) => item.question.examId === selectedExamId);
  }, [enrichedQuestions, selectedExamId]);

  const subjects = useMemo(() => {
    return ['All', ...Array.from(new Set(examScoped.map((i) => i.meta.subject))).sort()];
  }, [examScoped]);

  const chapters = useMemo(() => {
    const base =
      selectedSubject === 'All'
        ? examScoped
        : examScoped.filter((i) => i.meta.subject === selectedSubject);
    return ['All', ...Array.from(new Set(base.map((i) => i.meta.chapter))).sort()];
  }, [examScoped, selectedSubject]);

  const topics = useMemo(() => {
    const base = examScoped.filter((i) => {
      if (selectedSubject !== 'All' && i.meta.subject !== selectedSubject) return false;
      if (selectedChapter !== 'All' && i.meta.chapter !== selectedChapter) return false;
      return true;
    });
    return ['All', ...Array.from(new Set(base.map((i) => i.meta.topic))).sort()];
  }, [examScoped, selectedSubject, selectedChapter]);

  const years = useMemo(() => {
    const yrs = Array.from(
      new Set(
        examScoped
          .map((i) => i.meta.year)
          .filter((y): y is number => typeof y === 'number')
      )
    ).sort((a, b) => b - a);
    return ['All', ...yrs.map(String)];
  }, [examScoped]);

  const filteredQuestions = useMemo(() => {
    return examScoped.filter(({ meta }) => {
      if (selectedSubject !== 'All' && meta.subject !== selectedSubject) return false;
      if (selectedChapter !== 'All' && meta.chapter !== selectedChapter) return false;
      if (selectedTopic !== 'All' && meta.topic !== selectedTopic) return false;
      if (selectedDifficulty !== 'All' && meta.difficulty !== selectedDifficulty) return false;
      if (selectedQuestionType !== 'All' && meta.questionType !== selectedQuestionType) return false;
      if (selectedSyllabus !== 'All') {
        if (selectedSyllabus === 'JEE Main' && !meta.syllabus.jeeMain) return false;
        if (selectedSyllabus === 'JEE Advanced' && !meta.syllabus.jeeAdvanced) return false;
        if (selectedSyllabus === 'JEE Main & Advanced' && meta.syllabus.track !== 'JEE Main & Advanced')
          return false;
        if (selectedSyllabus === 'BITSAT' && meta.syllabus.track !== 'BITSAT') return false;
      }
      if (selectedYear !== 'All' && String(meta.year || '') !== selectedYear) return false;
      return true;
    });
  }, [
    examScoped,
    selectedSubject,
    selectedChapter,
    selectedTopic,
    selectedDifficulty,
    selectedQuestionType,
    selectedSyllabus,
    selectedYear,
  ]);

  const displayedQuestions = useMemo(
    () => filteredQuestions.slice(0, visibleCount),
    [filteredQuestions, visibleCount]
  );

  const sessionStats = useMemo(() => {
    const checkedKeys = Object.keys(checkedIds).filter((k) => checkedIds[k]);
    let correct = 0;
    let attempted = 0;
    for (const qId of checkedKeys) {
      const q = questions.find((item) => item.id === qId);
      if (q && hasQuestionAccess(q)) {
        attempted += 1;
        if (isAnswerCorrect(q, selectedAnswers[qId])) correct += 1;
      }
    }
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, accuracy };
  }, [checkedIds, selectedAnswers, questions, hasQuestionAccess]);

  const handleExamChange = (nextExamId: string) => {
    setSelectedExamId(nextExamId);
    setSelectedSubject('All');
    setSelectedChapter('All');
    setSelectedTopic('All');
    setVisibleCount(PAGE_SIZE);
  };

  const handleSubjectChange = (nextSubject: string) => {
    setSelectedSubject(nextSubject);
    setSelectedChapter('All');
    setSelectedTopic('All');
    setVisibleCount(PAGE_SIZE);
  };

  const handleChapterChange = (nextChapter: string) => {
    setSelectedChapter(nextChapter);
    setSelectedTopic('All');
    setVisibleCount(PAGE_SIZE);
  };

  const handleClearAllFilters = () => {
    setSelectedExamId('all');
    setSelectedSubject('All');
    setSelectedChapter('All');
    setSelectedTopic('All');
    setSelectedDifficulty('All');
    setSelectedQuestionType('All');
    setSelectedSyllabus('All');
    setSelectedYear('All');
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetSession = () => {
    setSelectedAnswers({});
    setCheckedIds({});
  };

  const hasActiveFilters =
    selectedExamId !== 'all' ||
    selectedSubject !== 'All' ||
    selectedChapter !== 'All' ||
    selectedTopic !== 'All' ||
    selectedDifficulty !== 'All' ||
    selectedQuestionType !== 'All' ||
    selectedSyllabus !== 'All' ||
    selectedYear !== 'All';

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Command Bar Header + Session Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#242424] dark:text-white">
            Question Bank
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD]">
            Filter by exam, subject, chapter, topic, question type, difficulty, PYQ year, and JEE / BITSAT syllabus mapping.
          </p>
        </div>

        <div className="fluent-card px-4 py-2.5 flex flex-wrap items-center gap-5">
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Solved</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#242424] dark:text-white">
              {sessionStats.attempted}
            </p>
          </div>
          <div className="h-7 w-px bg-[#E0E0E0] dark:bg-[#383838]" />
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Correct</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#107C10] dark:text-[#54B054]">
              {sessionStats.correct}
            </p>
          </div>
          <div className="h-7 w-px bg-[#E0E0E0] dark:bg-[#383838]" />
          <div>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Accuracy</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#0F6CBD] dark:text-[#479EF5]">
              {sessionStats.accuracy}%
            </p>
          </div>
          {sessionStats.attempted > 0 && (
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
          <div className="h-7 w-px bg-[#E0E0E0] dark:bg-[#383838]" />
          <button
            type="button"
            onClick={() =>
              openQuizBuilder({
                examId: selectedExamId === 'all' ? undefined : selectedExamId,
                subject: selectedSubject === 'All' ? undefined : selectedSubject,
                chapter: selectedChapter === 'All' ? undefined : selectedChapter,
                topic: selectedTopic === 'All' ? undefined : selectedTopic,
              })
            }
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Start Timed Quiz</span>
          </button>
        </div>
      </div>

      {/* Fluent 2 Complete Metadata Filter Command Card */}
      <div className="fluent-card p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label
              htmlFor="practice-exam"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Exam
            </label>
            <select
              id="practice-exam"
              value={selectedExamId}
              onChange={(e) => handleExamChange(e.target.value)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="all">All Exams</option>
              {exams.map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-subject"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Subject
            </label>
            <select
              id="practice-subject"
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === 'All' ? 'All Subjects' : sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-chapter"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Chapter
            </label>
            <select
              id="practice-chapter"
              value={selectedChapter}
              onChange={(e) => handleChapterChange(e.target.value)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {chapters.map((ch) => (
                <option key={ch} value={ch}>
                  {ch === 'All' ? 'All Chapters' : ch}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-topic"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Topic
            </label>
            <select
              id="practice-topic"
              value={selectedTopic}
              onChange={(e) => {
                setSelectedTopic(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {topics.map((tp) => (
                <option key={tp} value={tp}>
                  {tp === 'All' ? 'All Topics' : tp}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#EBEBEB] dark:border-[#333333]">
          <div>
            <label
              htmlFor="practice-type"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Question Type
            </label>
            <select
              id="practice-type"
              value={selectedQuestionType}
              onChange={(e) => {
                setSelectedQuestionType(e.target.value as 'All' | QuestionType);
                setVisibleCount(PAGE_SIZE);
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="All">All Question Types</option>
              <option value="mcq">Single Choice MCQ</option>
              <option value="multi_mcq">One or More Correct MCQ</option>
              <option value="numerical">Numerical Value</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-difficulty"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Difficulty
            </label>
            <select
              id="practice-difficulty"
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value as 'All' | DifficultyLevel);
                setVisibleCount(PAGE_SIZE);
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-syllabus"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              Syllabus Mapping
            </label>
            <select
              id="practice-syllabus"
              value={selectedSyllabus}
              onChange={(e) => {
                setSelectedSyllabus(e.target.value as 'All' | SyllabusTrack);
                setVisibleCount(PAGE_SIZE);
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="All">All Syllabus Tracks</option>
              <option value="JEE Main">Mapped to JEE Main</option>
              <option value="JEE Advanced">Mapped to JEE Advanced</option>
              <option value="JEE Main & Advanced">Common (Main &amp; Advanced)</option>
              <option value="BITSAT">Mapped to BITSAT</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="practice-year"
              className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1"
            >
              PYQ Year
            </label>
            <select
              id="practice-year"
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'All' ? 'All Years' : yr}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
        <p className="font-mono tabular-nums">
          Showing {displayedQuestions.length} of {filteredQuestions.length} matching questions
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearAllFilters}
            className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="fluent-card p-10 text-center">
          <p className="text-sm font-semibold text-[#242424] dark:text-white">
            No questions match this filter combination
          </p>
          <button
            type="button"
            onClick={handleClearAllFilters}
            className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedQuestions.map(({ question: q, meta }, idx) => {
            const canViewAnswer = hasQuestionAccess(q);
            const chosen = selectedAnswers[q.id];
            const isChecked = canViewAnswer && Boolean(checkedIds[q.id]);
            const isCorrect = isAnswerCorrect(q, chosen);
            const isNumerical = q.questionType === 'numerical';
            const isMulti = q.questionType === 'multi_mcq';

            return (
              <article key={q.id} className="fluent-card p-5">
                <div className="pb-3 border-b border-[#EBEBEB] dark:border-[#333333]">
                  <QuestionMetadataStrip
                    meta={meta}
                    extraRight={
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#242424] dark:text-white">
                        Q#{idx + 1}
                      </span>
                    }
                  />
                </div>

                <div className="mt-3.5 text-sm sm:text-base font-medium text-[#242424] dark:text-white leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <QuestionMedia question={q} compact />

                {isNumerical ? (
                  <div className="mt-4 max-w-xs">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={isChecked}
                      value={typeof chosen === 'string' ? chosen : ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^-?\d*\.?\d*$/.test(val) && val.length <= 20) {
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: val }));
                        }
                      }}
                      placeholder="Enter numerical value..."
                      className="fluent-input w-full h-10 px-3 font-mono text-sm font-semibold disabled:opacity-70"
                    />
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = isOptionUserSelected(q, chosen, oIdx);
                      const isKey = isOptionCorrectKey(q, oIdx);
                      const optImg = q.optionImages?.[oIdx];
                      let optionStyle =
                        'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#1F1F1F] text-[#242424] dark:text-[#D6D6D6] hover:border-[#0F6CBD] dark:hover:border-[#479EF5]';

                      if (isChecked) {
                        if (isKey) {
                          optionStyle =
                            'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium';
                        } else if (isSelected && !isKey) {
                          optionStyle =
                            'border-[#C50F1F] dark:border-[#F1707B] bg-[#FDF3F4] dark:bg-[#3D1B1F] text-[#A40B1A] dark:text-[#F6A5AC]';
                        }
                      } else if (isSelected) {
                        optionStyle =
                          'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F548C] dark:text-[#CFE4FA] font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isChecked}
                          onClick={() => {
                            if (isMulti) {
                              setSelectedAnswers((prev) => {
                                const cur = parseMultiSelection(prev[q.id]);
                                const nextList = cur.includes(oIdx)
                                  ? cur.filter((v) => v !== oIdx)
                                  : [...cur, oIdx];
                                const serialized = serializeMultiSelection(nextList);
                                if (!serialized) {
                                  const next = { ...prev };
                                  delete next[q.id];
                                  return next;
                                }
                                return { ...prev, [q.id]: serialized };
                              });
                            } else {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                            }
                          }}
                          className={`text-left px-3.5 py-2.5 rounded border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                            isChecked ? 'cursor-default' : 'cursor-pointer'
                          } ${optionStyle}`}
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
                          {isChecked && isKey && (
                            <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                          )}
                          {isChecked && isSelected && !isKey && (
                            <XCircle className="w-4 h-4 text-[#C50F1F] dark:text-[#F1707B] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {!canViewAnswer ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          openPackageModal({
                            series: getSeriesForExam(q.examId) ?? null,
                          })
                        }
                        className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs whitespace-nowrap cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unlock Answer &amp; Solution</span>
                      </button>
                      <span className="text-xs text-[#616161] dark:text-[#ADADAD]">
                        Purchase required to view official answer key and explanation
                      </span>
                    </div>
                  ) : !isChecked ? (
                    <button
                      type="button"
                      disabled={!isQuestionAnswered(chosen)}
                      onClick={() => {
                        if (!requireAuth('check answers and save your practice activity')) return;
                        setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
                      }}
                      className="fluent-btn-primary px-4 py-1.5 text-xs disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-[#107C10] dark:text-[#54B054]">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct (+{meta.positiveMarks} marks)</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#C50F1F] dark:text-[#F1707B]">
                          <XCircle className="w-4 h-4" />
                          <span>
                            Incorrect ({meta.negativeMarks > 0 ? `-${meta.negativeMarks}` : '0'} marks) · Key:{' '}
                            {formatOfficialAnswerKey(q)}
                          </span>
                        </span>
                      )}
                    </div>
                  )}

                  {isChecked && (
                    <button
                      type="button"
                      onClick={() => {
                        setCheckedIds((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                        setSelectedAnswers((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                      }}
                      className="text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                    >
                      Try Again
                    </button>
                  )}
                </div>

                {isChecked && (
                  <div className="mt-3.5 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#383838]">
                    <p className="text-xs font-semibold text-[#242424] dark:text-white">
                      Explanation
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
                )}
              </article>
            );
          })}

          {visibleCount < filteredQuestions.length && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="fluent-btn-secondary px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Load More Questions ({filteredQuestions.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
