import React, { useEffect, useMemo, useState } from 'react';
import { Clock, ListChecks, Lock, Play, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getQuestionPositiveMarks } from '../data/seedCatalog';
import type { DifficultyLevel, QuestionType } from '../types/exam';

const QUESTION_COUNT_OPTIONS = [5, 10, 15, 20, 25, 30] as const;

export function CustomQuizModal() {
  const {
    quizBuilderModal,
    closeQuizBuilder,
    exams,
    questions,
    hasQuestionAccess,
    createCustomQuiz,
    navigate,
    openPackageModal,
    showToast,
  } = useApp();

  const [examId, setExamId] = useState<string>('all');
  const [subject, setSubject] = useState<string>('All');
  const [chapter, setChapter] = useState<string>('All');
  const [topic, setTopic] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [questionType, setQuestionType] = useState<'All' | QuestionType>('All');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [durationMinutes, setDurationMinutes] = useState<number>(20);
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(true);
  const [creating, setCreating] = useState<boolean>(false);

  useEffect(() => {
    if (!quizBuilderModal.open) return;
    setExamId(quizBuilderModal.examId || 'all');
    setSubject(quizBuilderModal.subject || 'All');
    setChapter(quizBuilderModal.chapter || 'All');
    setTopic(quizBuilderModal.topic || 'All');
    setDifficulty('All');
    setQuestionType('All');
    setQuestionCount(10);
    setDurationMinutes(20);
    setAccessibleOnly(true);
    setCreating(false);
  }, [quizBuilderModal]);

  useEffect(() => {
    if (!quizBuilderModal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuizBuilder();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quizBuilderModal.open, closeQuizBuilder]);

  const examScoped = useMemo(() => {
    if (examId === 'all') return questions;
    return questions.filter((q) => q.examId === examId);
  }, [questions, examId]);

  const subjectOptions = useMemo(
    () => ['All', ...Array.from(new Set(examScoped.map((q) => q.subject))).sort()],
    [examScoped]
  );

  const chapterOptions = useMemo(() => {
    const base =
      subject === 'All' ? examScoped : examScoped.filter((q) => q.subject === subject);
    return ['All', ...Array.from(new Set(base.map((q) => q.chapter))).sort()];
  }, [examScoped, subject]);

  const topicOptions = useMemo(() => {
    const base = examScoped.filter((q) => {
      if (subject !== 'All' && q.subject !== subject) return false;
      if (chapter !== 'All' && q.chapter !== chapter) return false;
      return true;
    });
    return ['All', ...Array.from(new Set(base.map((q) => q.topic))).sort()];
  }, [examScoped, subject, chapter]);

  const { matchedPool, accessiblePool } = useMemo(() => {
    const allMatched = examScoped.filter((q) => {
      if (subject !== 'All' && q.subject !== subject) return false;
      if (chapter !== 'All' && q.chapter !== chapter) return false;
      if (topic !== 'All' && q.topic !== topic) return false;
      if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
      if (questionType !== 'All' && (q.questionType || 'mcq') !== questionType) return false;
      return true;
    });
    const unlocked = allMatched.filter((q) => hasQuestionAccess(q));
    return { matchedPool: allMatched, accessiblePool: unlocked };
  }, [examScoped, subject, chapter, topic, difficulty, questionType, hasQuestionAccess]);

  const activePool = accessibleOnly ? accessiblePool : matchedPool;
  const effectiveCount = Math.min(questionCount, activePool.length);

  if (!quizBuilderModal.open) return null;

  const suggestedTitle = (() => {
    const parts: string[] = [];
    if (chapter !== 'All') parts.push(chapter);
    else if (subject !== 'All') parts.push(subject);
    else if (examId !== 'all') {
      const ex = exams.find((e) => e.id === examId);
      parts.push(ex?.shortName || 'JEE');
    } else {
      parts.push('Mixed JEE');
    }
    if (topic !== 'All') parts.push(topic);
    return `${parts.join(' · ')} Timed Quiz`;
  })();

  const handleStartQuiz = async () => {
    if (activePool.length === 0) {
      if (accessibleOnly && matchedPool.length > 0) {
        showToast('No unlocked questions match these filters. Unlock a series or widen your filter.', 'error');
      } else {
        showToast('No questions match your current filters.', 'error');
      }
      return;
    }

    setCreating(true);
    try {
      // Shuffle deterministically-safe via Fisher-Yates so every quiz feels fresh
      const shuffled = [...activePool];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = tmp;
      }
      const picked = shuffled.slice(0, Math.max(1, effectiveCount));
      const maxScore = picked.reduce((acc, q) => acc + getQuestionPositiveMarks(q), 0);

      const created = await createCustomQuiz({
        title: suggestedTitle,
        examId,
        subject,
        chapter,
        topic,
        difficulty,
        questionIds: picked.map((q) => q.id),
        durationMinutes,
        maxScore,
      });

      if (created) {
        closeQuizBuilder();
        navigate({ view: 'custom-quiz', quizId: created.id });
      }
    } finally {
      setCreating(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-quiz-builder-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuizBuilder();
      }}
    >
      <div className="fluent-card w-full max-w-2xl p-6 shadow-xl relative max-h-[92vh] overflow-y-auto space-y-5">
        <button
          type="button"
          onClick={closeQuizBuilder}
          aria-label="Close quiz builder"
          className="absolute right-4 top-4 p-1 rounded hover:bg-[#F5F5F5] dark:hover:bg-[#333333] text-[#616161] dark:text-[#ADADAD] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>Custom Timed Chapter Quiz</span>
          </div>
          <h2
            id="custom-quiz-builder-title"
            className="text-xl font-bold text-[#242424] dark:text-white mt-1"
          >
            Build a focused timed drill
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-1">
            Generated quizzes save directly to your account with live countdown timer, scorecard, solutions, and mistake tracking.
          </p>
        </div>

        {/* Scope Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Exam Track
            </label>
            <select
              value={examId}
              onChange={(e) => {
                setExamId(e.target.value);
                setSubject('All');
                setChapter('All');
                setTopic('All');
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="all">All Exams</option>
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setChapter('All');
                setTopic('All');
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {subjectOptions.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === 'All' ? 'All Subjects' : sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Chapter
            </label>
            <select
              value={chapter}
              onChange={(e) => {
                setChapter(e.target.value);
                setTopic('All');
              }}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {chapterOptions.map((ch) => (
                <option key={ch} value={ch}>
                  {ch === 'All' ? 'All Chapters' : ch}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Topic
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              {topicOptions.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Topics' : t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'All' | DifficultyLevel)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1">
              Question Format
            </label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as 'All' | QuestionType)}
              className="fluent-input w-full h-9 px-3 text-xs"
            >
              <option value="All">All Formats</option>
              <option value="mcq">Single-Correct MCQ</option>
              <option value="numerical">Numerical Value</option>
              <option value="multi_mcq">Multiple Correct (Adv)</option>
            </select>
          </div>
        </div>

        {/* Length & Timer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-[#E0E0E0] dark:border-[#383838]">
          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1.5">
              <ListChecks className="w-3.5 h-3.5" />
              <span>Question Count</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {QUESTION_COUNT_OPTIONS.map((count) => {
                const selected = questionCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => {
                      setQuestionCount(count);
                      setDurationMinutes(Math.min(180, count * 2));
                    }}
                    className={`h-8 px-3 rounded border text-xs font-mono tabular-nums cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#90C5F8] font-semibold'
                        : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#424242] dark:text-[#D6D6D6] hover:border-[#0F6CBD]'
                    }`}
                  >
                    {count}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="quiz-duration-input"
              className="flex items-center gap-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mb-1.5"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Time Limit (minutes)</span>
            </label>
            <input
              id="quiz-duration-input"
              type="number"
              min={1}
              max={180}
              value={durationMinutes}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (Number.isFinite(val)) setDurationMinutes(Math.min(180, Math.max(1, Math.round(val))));
              }}
              className="fluent-input w-full h-9 px-3 text-xs font-mono tabular-nums"
            />
          </div>
        </div>

        {/* Pool Summary */}
        <div className="rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#242424] dark:text-white tabular-nums">
              {activePool.length} matching question{activePool.length === 1 ? '' : 's'} available
              {effectiveCount > 0 ? ` · Quiz will include ${effectiveCount} Qs` : ''}
            </p>
            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
              {accessiblePool.length} unlocked in your account · {matchedPool.length} total in catalog
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#424242] dark:text-[#D6D6D6] cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={accessibleOnly}
              onChange={(e) => setAccessibleOnly(e.target.checked)}
              className="rounded border-[#C7C7C7] text-[#0F6CBD] focus:ring-[#0F6CBD]"
            />
            <span>Unlocked only</span>
          </label>
        </div>

        {accessibleOnly && accessiblePool.length === 0 && matchedPool.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#0F6CBD] dark:text-[#479EF5]">
            <span>Unlock the JEE Test Series to practice all {matchedPool.length} questions here.</span>
            <button
              type="button"
              onClick={() => {
                closeQuizBuilder();
                openPackageModal();
              }}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>View Series</span>
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#E0E0E0] dark:border-[#383838]">
          <button
            type="button"
            onClick={closeQuizBuilder}
            className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={creating || effectiveCount === 0}
            onClick={() => void handleStartQuiz()}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>
              {creating
                ? 'Creating Quiz...'
                : `Start ${effectiveCount > 0 ? `${effectiveCount}-Q ` : ''}Timed Quiz`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
