import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Play,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatOfficialAnswerKey,
  getQuestionsForTest,
  isOptionCorrectKey,
  JEE_ADV_FULL_MOCKS,
  JEE_ADV_FULL_MOCK_BY_ID,
  JEE_ADV_SUBJECT_MOCKS,
  JEE_ADV_SUBJECT_MOCK_BY_ID,
  JEE_MAIN_FULL_MOCKS,
  JEE_MAIN_FULL_MOCK_BY_ID,
  JEE_MAIN_SUBJECT_MOCKS,
  JEE_MAIN_SUBJECT_MOCK_BY_ID,
} from '../data/seedCatalog';
import { MathText } from '../components/MathText';
import { QuestionMedia } from '../components/QuestionMedia';
import type { Question } from '../types/exam';

interface MockPaperPageProps {
  testId: string;
}

const OPTION_NUMBERS = ['(1)', '(2)', '(3)', '(4)'] as const;
const OPTION_LETTERS = ['(A)', '(B)', '(C)', '(D)'] as const;
const SUBJECT_ORDER = ['Physics', 'Chemistry', 'Mathematics'] as const;
const BITSAT_ORDER = [
  'Physics',
  'Chemistry',
  'English Proficiency',
  'Logical Reasoning',
  'Mathematics',
] as const;

function mapDifficultyLabel(diff: string): string {
  if (diff === 'Moderate') return 'Medium';
  if (diff === 'Challenging') return 'Hard';
  return diff;
}

function buildDiagramCaption(q: Question): string {
  const hasPromptImg = Boolean(q.imageUrl);
  const hasOptImgs = Boolean(q.optionImages && q.optionImages.some(Boolean));
  if (hasPromptImg && hasOptImgs) {
    return `[Diagram: ${q.chapter} (${q.topic}) — main figure and option diagrams]`;
  }
  if (hasOptImgs) {
    return `[Diagram: ${q.chapter} (${q.topic}) — option graphs/structures]`;
  }
  return `[Diagram: ${q.chapter} (${q.topic}) — schematic/graph referenced in question]`;
}

export function MockPaperPage({ testId }: MockPaperPageProps) {
  const {
    tests,
    questions,
    user,
    profile,
    navigate,
    hasTestAccess,
    getSeriesForTest,
    openPackageModal,
  } = useApp();
  const [showSolutions, setShowSolutions] = useState(false);
  const [candidateName, setCandidateName] = useState(
    profile?.displayName || user?.displayName || ''
  );
  const [rollNumber, setRollNumber] = useState('');

  const test = tests.find((t) => t.id === testId);
  const isJeeAdv = test?.examId === 'jee-advanced';
  const isBitsat = test?.examId === 'bitsat';
  const isSubjectMock = test?.type === 'mock_subject';
  const bundledMeta = isBitsat
    ? undefined
    : isJeeAdv
    ? isSubjectMock
      ? JEE_ADV_SUBJECT_MOCK_BY_ID[testId]
      : JEE_ADV_FULL_MOCK_BY_ID[testId]
    : isSubjectMock
    ? JEE_MAIN_SUBJECT_MOCK_BY_ID[testId]
    : JEE_MAIN_FULL_MOCK_BY_ID[testId];
  const seriesMocks = useMemo(() => {
    if (isBitsat) {
      return tests
        .filter(
          (t) =>
            t.examId === 'bitsat' &&
            t.type === test?.type &&
            (!isSubjectMock || t.subject === test?.subject)
        )
        .sort((a, b) => (a.mockPaperNumber ?? 99) - (b.mockPaperNumber ?? 99))
        .map((t, idx) => ({ testId: t.id, mockNumber: t.mockPaperNumber ?? idx + 1 }));
    }
    return isJeeAdv
      ? isSubjectMock
        ? JEE_ADV_SUBJECT_MOCKS.filter((m) => m.subject === test?.subject)
        : JEE_ADV_FULL_MOCKS
      : isSubjectMock
      ? JEE_MAIN_SUBJECT_MOCKS.filter((m) => m.subject === test?.subject)
      : JEE_MAIN_FULL_MOCKS;
  }, [isBitsat, isJeeAdv, isSubjectMock, test?.subject, test?.type, tests]);

  const orderedQuestions = useMemo(
    () => (test ? getQuestionsForTest(test, questions) : []),
    [test, questions]
  );

  const planById = useMemo(() => {
    const map = new Map<string, { section: string; difficulty: string; syllabusBucket: string }>();
    if (bundledMeta) {
      for (const item of bundledMeta.questionPlan) {
        map.set(item.questionId, item);
      }
    }
    return map;
  }, [bundledMeta]);

  const activeSubjectOrder = isBitsat ? BITSAT_ORDER : SUBJECT_ORDER;

  const groupedSubjects = useMemo(() => {
    let runningNum = 1;
    return activeSubjectOrder.map((subject) => {
      const subQuestions = orderedQuestions.filter((q) => q.subject === subject);
      const startNum = runningNum;
      const singleMcqs = subQuestions
        .filter((q) => (q.questionType || 'mcq') === 'mcq')
        .map((q) => ({ q, number: runningNum++ }));
      const multiMcqs = subQuestions
        .filter((q) => q.questionType === 'multi_mcq')
        .map((q) => ({ q, number: runningNum++ }));
      const numericals = subQuestions
        .filter((q) => q.questionType === 'numerical')
        .map((q) => ({ q, number: runningNum++ }));
      const endNum = runningNum - 1;
      const subjectMarks = subQuestions.reduce(
        (sum, q) => sum + (q.positiveMarks ?? (test?.positiveMarks || 4)),
        0
      );
      return {
        subject,
        singleMcqs,
        multiMcqs,
        numericals,
        startNum,
        endNum,
        subjectMarks,
        total: singleMcqs.length + multiMcqs.length + numericals.length,
      };
    }).filter((g) => g.total > 0);
  }, [activeSubjectOrder, orderedQuestions, test]);

  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }, []);

  if (!test || orderedQuestions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-sm text-[#616161] dark:text-[#ADADAD]">
          Mock test paper could not be found.
        </p>
        <button
          type="button"
          onClick={() => navigate({ view: 'mock-tests' })}
          className="fluent-btn-primary mt-4 px-4 py-2 text-xs cursor-pointer"
        >
          Back to Mock Tests
        </button>
      </div>
    );
  }

  if (!hasTestAccess(test)) {
    const requiredSeries = getSeriesForTest(test);
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="fluent-card p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#EBF3FC] dark:bg-[#0E2A47] border border-[#B4D6FA] dark:border-[#1E4B7A] flex items-center justify-center text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                Purchase Required to View Paper &amp; Solutions
              </p>
              <h1 className="mt-1 text-lg sm:text-xl font-bold text-[#242424] dark:text-white leading-snug">
                {test.title}
              </h1>
              <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
                Full question papers, printable PDFs, and verified answer keys with solutions are unlocked for active Test Series subscribers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
              <p className="text-[#616161] dark:text-[#ADADAD]">Questions</p>
              <p className="mt-0.5 font-mono font-bold text-[#242424] dark:text-white">
                {orderedQuestions.length} Qs
              </p>
            </div>
            <div className="p-3 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
              <p className="text-[#616161] dark:text-[#ADADAD]">Duration</p>
              <p className="mt-0.5 font-mono font-bold text-[#242424] dark:text-white">
                {test.durationMinutes} min
              </p>
            </div>
            <div className="p-3 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
              <p className="text-[#616161] dark:text-[#ADADAD]">Total Marks</p>
              <p className="mt-0.5 font-mono font-bold text-[#242424] dark:text-white">
                {test.totalMarks}
              </p>
            </div>
          </div>

          {requiredSeries && (
            <div className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] p-4 space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#242424] dark:text-white">
                    {requiredSeries.title}
                  </p>
                  <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums mt-0.5">
                    {requiredSeries.totalTests} tests · 1-year CBT &amp; paper access
                  </p>
                </div>
                <span className="font-mono tabular-nums text-lg font-bold text-[#242424] dark:text-white shrink-0">
                  ₹{requiredSeries.price.toLocaleString()}
                </span>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-[#E0E0E0] dark:border-[#333333]">
                {requiredSeries.highlights.slice(0, 4).map((h) => (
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
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate({ view: 'mock-tests' })}
                className="fluent-btn-secondary px-3.5 py-2 text-xs cursor-pointer"
              >
                Back to Mock Tests
              </button>
              <button
                type="button"
                onClick={() => navigate({ view: 'test-series' })}
                className="fluent-btn-secondary px-3.5 py-2 text-xs cursor-pointer"
              >
                Browse All Plans
              </button>
            </div>
            <button
              type="button"
              onClick={() => openPackageModal({ series: requiredSeries ?? null, test })}
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Buy Package to Unlock</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const optionLabels = isJeeAdv || isBitsat ? OPTION_LETTERS : OPTION_NUMBERS;
  const totalSingleCount = groupedSubjects.reduce((s, g) => s + g.singleMcqs.length, 0);
  const totalMultiCount = groupedSubjects.reduce((s, g) => s + g.multiMcqs.length, 0);
  const totalNumCount = groupedSubjects.reduce((s, g) => s + g.numericals.length, 0);

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="print:hidden space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ view: 'mock-tests' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Mock Tests</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSolutions((prev) => !prev)}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3 text-xs cursor-pointer"
            >
              {showSolutions ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showSolutions ? 'Hide Answer Key & Solutions' : 'Show Answer Key & Solutions'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3 text-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            {hasTestAccess(test) ? (
              <button
                type="button"
                onClick={() => navigate({ view: 'test-runner', testId: test.id })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Attempt Timed CBT</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openPackageModal({ test })}
                className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock to Attempt</span>
              </button>
            )}
          </div>
        </div>

        <div className="fluent-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD] mr-1">
              {isBitsat
                ? isSubjectMock
                  ? `BITSAT ${test.subject || 'Section'} Series:`
                  : 'BITSAT Series:'
                : isJeeAdv
                ? isSubjectMock
                  ? `JEE Adv ${test.subject || 'Subject'} Series:`
                  : 'JEE Advanced Series:'
                : isSubjectMock
                ? `${test.subject || 'Subject'} Mock Series:`
                : 'JEE Main Series:'}
            </span>
            {seriesMocks.map((mk) => {
              const active = mk.testId === test.id;
              return (
                <button
                  key={mk.testId}
                  type="button"
                  onClick={() => navigate({ view: 'mock-paper', testId: mk.testId })}
                  className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0F6CBD] text-white font-semibold'
                      : 'bg-[#F5F5F5] dark:bg-[#292929] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#333333]'
                  }`}
                >
                  Mock {mk.mockNumber}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => scrollToAnchor('part-1-cover')}
              className="text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
            >
              Cover
            </button>
            {groupedSubjects.map((g) => (
              <React.Fragment key={g.subject}>
                <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
                <button
                  type="button"
                  onClick={() => scrollToAnchor(`subject-${g.subject}`)}
                  className="text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                >
                  {g.subject} ({g.startNum}–{g.endNum})
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* PART 1: COVER PAGE / GENERAL INSTRUCTIONS */}
      <section
        id="part-1-cover"
        className="fluent-card p-6 sm:p-8 space-y-6 border-t-4 border-t-[#0F6CBD] dark:border-t-[#479EF5]"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E0E0E0] dark:border-[#383838] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F6CBD] dark:text-[#479EF5]">
              Part 1 · Cover Page &amp; General Instructions ·{' '}
              {isBitsat ? 'BITSAT Standard Pattern' : isJeeAdv ? 'IIT Standard Pattern' : 'NTA Standard Pattern'}
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white">
              {test.title}
            </h1>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
              Curated exclusively from verified{' '}
              {isBitsat ? 'BITSAT' : isJeeAdv ? 'official JEE Advanced' : 'official JEE Main'} Question Bank items ·{' '}
              {isSubjectMock ? `${test.subject} Subject Test` : 'Full Syllabus'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] text-xs font-mono shrink-0">
            <FileText className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
            <span>Date: {formattedDate}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">Duration</p>
            <p className="mt-0.5 font-mono text-base font-bold text-[#242424] dark:text-white">
              {Math.round((test.durationMinutes / 60) * 10) / 10}{' '}
              {test.durationMinutes === 60 ? 'Hour' : 'Hours'} ({test.durationMinutes} min)
            </p>
          </div>
          <div className="p-3.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">Maximum Marks</p>
            <p className="mt-0.5 font-mono text-base font-bold text-[#242424] dark:text-white">
              {test.totalMarks}
            </p>
          </div>
          <div className="p-3.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">Total Questions</p>
            <p className="mt-0.5 font-mono text-base font-bold text-[#242424] dark:text-white">
              {orderedQuestions.length}
            </p>
          </div>
          <div className="p-3.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F]">
            <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
              {isSubjectMock ? 'Subject' : 'Order of Subjects'}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#242424] dark:text-white">
              {isSubjectMock
                ? test.subject || test.sections[0]
                : isBitsat
                ? 'Phy · Chem · Eng · LR · Math'
                : 'Physics · Chem · Math'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded border border-[#D1D1D1] dark:border-[#424242] bg-[#FAFAFA] dark:bg-[#1B1B1B]">
          <div>
            <label
              htmlFor="mock-candidate-name"
              className="block text-[11px] font-semibold uppercase tracking-wide text-[#616161] dark:text-[#ADADAD]"
            >
              Candidate Name
            </label>
            <input
              id="mock-candidate-name"
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              placeholder="Write full name here..."
              className="mt-1.5 w-full bg-transparent border-b border-dashed border-[#8A8A8A] dark:border-[#666666] pb-1 text-sm font-medium text-[#242424] dark:text-white focus:outline-none focus:border-[#0F6CBD]"
            />
          </div>
          <div>
            <label
              htmlFor="mock-candidate-roll"
              className="block text-[11px] font-semibold uppercase tracking-wide text-[#616161] dark:text-[#ADADAD]"
            >
              Roll Number
            </label>
            <input
              id="mock-candidate-roll"
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="Enter Roll No. / Application No."
              className="mt-1.5 w-full bg-transparent border-b border-dashed border-[#8A8A8A] dark:border-[#666666] pb-1 text-sm font-mono font-medium text-[#242424] dark:text-white focus:outline-none focus:border-[#0F6CBD]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-bold text-[#242424] dark:text-white">
            Paper Pattern &amp; Marking Scheme
          </h2>
          <div className="overflow-x-auto rounded border border-[#E0E0E0] dark:border-[#383838]">
            {isBitsat ? (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F0F0F0] dark:bg-[#242424] text-[#242424] dark:text-white border-b border-[#E0E0E0] dark:border-[#383838]">
                    <th className="px-3.5 py-2.5 font-semibold">Section</th>
                    <th className="px-3.5 py-2.5 font-semibold">Format &amp; Marking</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Questions</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Max Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333] text-[#424242] dark:text-[#D6D6D6]">
                  {groupedSubjects.map((g) => (
                    <tr key={g.subject}>
                      <td className="px-3.5 py-2.5 font-semibold text-[#242424] dark:text-white">
                        {g.subject} (Q{g.startNum}–Q{g.endNum})
                      </td>
                      <td className="px-3.5 py-2.5">Single-Correct MCQs (+3 correct, −1 wrong, 0 skipped)</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.total}</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.subjectMarks}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] font-bold text-[#242424] dark:text-white">
                    <td className="px-3.5 py-2.5">Total</td>
                    <td className="px-3.5 py-2.5">{totalSingleCount} Single-Correct MCQs (+3 / −1)</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{orderedQuestions.length}</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{test.totalMarks}</td>
                  </tr>
                </tbody>
              </table>
            ) : isJeeAdv ? (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F0F0F0] dark:bg-[#242424] text-[#242424] dark:text-white border-b border-[#E0E0E0] dark:border-[#383838]">
                    <th className="px-3.5 py-2.5 font-semibold">Subject</th>
                    <th className="px-3.5 py-2.5 font-semibold">Sec 1 (Single MCQ)</th>
                    <th className="px-3.5 py-2.5 font-semibold">Sec 2 (Multi-Correct)</th>
                    <th className="px-3.5 py-2.5 font-semibold">Sec 3 (Numerical)</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Questions</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Max Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333] text-[#424242] dark:text-[#D6D6D6]">
                  {groupedSubjects.map((g) => (
                    <tr key={g.subject}>
                      <td className="px-3.5 py-2.5 font-semibold text-[#242424] dark:text-white">
                        {g.subject} (Q{g.startNum}–Q{g.endNum})
                      </td>
                      <td className="px-3.5 py-2.5">{g.singleMcqs.length} Qs (+3 / −1)</td>
                      <td className="px-3.5 py-2.5">{g.multiMcqs.length} Qs (+4 / −2, partial +1)</td>
                      <td className="px-3.5 py-2.5">{g.numericals.length} Qs (+4 / 0)</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.total}</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.subjectMarks}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] font-bold text-[#242424] dark:text-white">
                    <td className="px-3.5 py-2.5">Total</td>
                    <td className="px-3.5 py-2.5">{totalSingleCount} Single MCQs</td>
                    <td className="px-3.5 py-2.5">{totalMultiCount} Multi-Correct</td>
                    <td className="px-3.5 py-2.5">{totalNumCount} Numericals</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{orderedQuestions.length}</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{test.totalMarks}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F0F0F0] dark:bg-[#242424] text-[#242424] dark:text-white border-b border-[#E0E0E0] dark:border-[#383838]">
                    <th className="px-3.5 py-2.5 font-semibold">Subject</th>
                    <th className="px-3.5 py-2.5 font-semibold">Section A (MCQ)</th>
                    <th className="px-3.5 py-2.5 font-semibold">Section B (Numerical)</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Questions</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Max Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333] text-[#424242] dark:text-[#D6D6D6]">
                  {groupedSubjects.map((g) => (
                    <tr key={g.subject}>
                      <td className="px-3.5 py-2.5 font-semibold text-[#242424] dark:text-white">
                        {g.subject} (Q{g.startNum}–Q{g.endNum})
                      </td>
                      <td className="px-3.5 py-2.5">{g.singleMcqs.length} MCQs (+4 correct, −1 wrong, 0 unattempted)</td>
                      <td className="px-3.5 py-2.5">{g.numericals.length} Numericals (+4 correct, 0 wrong, 0 unattempted)</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.total}</td>
                      <td className="px-3.5 py-2.5 font-mono text-right">{g.subjectMarks}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] font-bold text-[#242424] dark:text-white">
                    <td className="px-3.5 py-2.5">Total</td>
                    <td className="px-3.5 py-2.5">{totalSingleCount} Single-Correct MCQs ({totalSingleCount * 4} Marks)</td>
                    <td className="px-3.5 py-2.5">{totalNumCount} Numerical Value Questions ({totalNumCount * 4} Marks)</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{orderedQuestions.length}</td>
                    <td className="px-3.5 py-2.5 font-mono text-right">{test.totalMarks}</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>

        {isBitsat ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#424242] dark:text-[#D6D6D6]">
            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Marking Scheme (+3 / −1)
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>All {orderedQuestions.length} questions are single-correct MCQs with four options (A)–(D).</li>
                <li>+3 marks awarded for each correct answer; −1 mark deducted for each incorrect answer.</li>
                <li>0 marks for unattempted questions. No partial marking applies.</li>
              </ul>
            </div>

            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Section Navigation &amp; Pacing
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `Dedicated ${test.subject || 'section'} drill timed at ${test.durationMinutes} minutes.`
                    : 'Sections: Physics, Chemistry, English Proficiency, Logical Reasoning, and Mathematics.'}
                </li>
                <li>There is no sectional time lock — move freely between sections and review marked items anytime.</li>
                <li>Total Duration: {test.durationMinutes} minutes · Maximum Marks: {test.totalMarks}.</li>
              </ul>
            </div>
          </div>
        ) : isJeeAdv ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#424242] dark:text-[#D6D6D6]">
            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Section 1 · Single-Correct MCQs
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `${totalSingleCount} questions in ${test.subject || 'this subject'} with four options (A)–(D).`
                    : `8 questions per subject (${totalSingleCount} total) with four options (A)–(D).`}
                </li>
                <li>Only ONE option is correct.</li>
                <li>Marking: +3 for correct, −1 for incorrect, 0 if unattempted.</li>
              </ul>
            </div>

            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Section 2 · One or More Correct
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `${totalMultiCount} questions in ${test.subject || 'this subject'} with one or more correct options.`
                    : `3 questions per subject (${totalMultiCount} total) with one or more correct options.`}
                </li>
                <li>Full Marks: +4 if all correct options chosen; Partial: +1 per correct option (if no wrong option chosen).</li>
                <li>Negative Marking: −2 if any incorrect option is chosen; 0 if unattempted.</li>
              </ul>
            </div>

            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Section 3 · Numerical Value
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `${totalNumCount} numerical questions in ${test.subject || 'this subject'}.`
                    : `6 numerical questions per subject (${totalNumCount} total).`}
                </li>
                <li>Answer is an integer or decimal up to two places; enter numeric value only.</li>
                <li>Marking: +4 for correct answer; NO negative marking (0) for wrong or unattempted.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#424242] dark:text-[#D6D6D6]">
            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Instructions for Section A (MCQs)
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `Contains ${totalSingleCount} Multiple-Choice Questions in ${test.subject || 'this subject'}.`
                    : `Contains 20 Multiple-Choice Questions per subject (${totalSingleCount} total).`}
                </li>
                <li>Each question has four options (1), (2), (3), and (4) with only ONE correct option.</li>
                <li>Marking: +4 marks for each correct response, −1 mark for each incorrect response, and 0 marks for unattempted questions.</li>
              </ul>
            </div>

            <div className="p-4 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] space-y-2">
              <h3 className="font-bold text-[#242424] dark:text-white">
                Instructions for Section B (Numerical Value)
              </h3>
              <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                <li>
                  {isSubjectMock
                    ? `Contains ${totalNumCount} mandatory Numerical Value Questions in ${test.subject || 'this subject'}.`
                    : `Contains 5 mandatory Numerical Value Questions per subject (${totalNumCount} total).`}
                </li>
                <li>The answer is an integer or decimal value up to two decimal places. Enter only the numeric value without units.</li>
                <li>Marking: +4 marks for each correct answer. There is NO negative marking (0 marks) for incorrect or unattempted responses.</li>
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* PART 2: QUESTION PAPER */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E0E0E0] dark:border-[#383838] pb-2">
          <h2 className="text-base sm:text-lg font-bold text-[#242424] dark:text-white">
            Part 2 · Question Paper (Questions 1 – {orderedQuestions.length})
          </h2>
          <span className="text-xs font-mono text-[#616161] dark:text-[#ADADAD]">
            {isSubjectMock
              ? test.subject || test.sections[0]
              : isBitsat
              ? 'Physics → Chemistry → English → LR → Mathematics'
              : 'Physics → Chemistry → Mathematics'}
          </span>
        </div>

        {groupedSubjects.map(({ subject, singleMcqs, multiMcqs, numericals, total, subjectMarks }) => (
          <div key={subject} id={`subject-${subject}`} className="space-y-5">
            <div className="px-4 py-2.5 rounded bg-[#0F6CBD] dark:bg-[#115EA3] text-white flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide">{subject}</h3>
              <span className="text-xs font-mono">
                {isBitsat
                  ? `${total} Questions · ${subjectMarks} Marks (${singleMcqs.length} Single-Correct MCQs)`
                  : isJeeAdv
                  ? `${total} Questions · ${subjectMarks} Marks (Sec 1: ${singleMcqs.length} · Sec 2: ${multiMcqs.length} · Sec 3: ${numericals.length})`
                  : `${total} Questions · ${subjectMarks} Marks (Sec A: ${singleMcqs.length} MCQs · Sec B: ${numericals.length} Numericals)`}
              </span>
            </div>

            {singleMcqs.length > 0 && (
              <div className="fluent-card overflow-hidden">
                <div className="px-5 py-3 bg-[#F5F5F5] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#242424] dark:text-white">
                    {subject} — {isBitsat ? 'Single-Correct MCQs' : isJeeAdv ? 'Section 1 (Single-Correct MCQs)' : 'Section A (Single-Correct MCQs)'}
                  </span>
                  <span className="text-xs font-mono text-[#616161] dark:text-[#ADADAD]">
                    {singleMcqs.length} Questions · {isBitsat || isJeeAdv ? '+3 / −1 / 0' : '+4 / −1 / 0'}
                  </span>
                </div>

                <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                  {singleMcqs.map(({ q, number }) => {
                    const plan = planById.get(q.id);
                    const diffLabel = plan?.difficulty || mapDifficultyLabel(q.difficulty);
                    const hasDiagram = Boolean(
                      q.imageUrl || (q.optionImages && q.optionImages.some(Boolean))
                    );

                    return (
                      <article key={q.id} className="p-5 space-y-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-sm font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                            Q{number}.
                          </span>
                          <span className="text-[11px] font-mono text-[#616161] dark:text-[#9E9E9E]">
                            [{q.chapter} | {diffLabel} | Source: {q.id}]
                          </span>
                        </div>

                        <div className="text-sm text-[#242424] dark:text-white leading-relaxed">
                          <MathText text={q.prompt} />
                        </div>

                        {hasDiagram && (
                          <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                            {buildDiagramCaption(q)}
                          </p>
                        )}

                        <QuestionMedia question={q} compact />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = showSolutions && isOptionCorrectKey(q, oIdx);
                            const optImg = q.optionImages?.[oIdx];
                            return (
                              <div
                                key={oIdx}
                                className={`px-3 py-2 rounded border text-xs sm:text-sm flex items-start gap-2 ${
                                  isCorrect
                                    ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium'
                                    : 'border-[#E0E0E0] dark:border-[#383838] bg-white dark:bg-[#242424] text-[#242424] dark:text-[#E5E5E5]'
                                }`}
                              >
                                <span className="font-mono font-semibold shrink-0">
                                  {optionLabels[oIdx]}
                                </span>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                  {opt && <MathText text={opt} />}
                                  {optImg && (
                                    <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                      <img
                                        src={optImg}
                                        alt={`Question ${number} Option ${oIdx + 1}`}
                                        loading="lazy"
                                        className="max-h-[140px] w-auto max-w-full object-contain"
                                      />
                                    </div>
                                  )}
                                </div>
                                {isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {showSolutions && (
                          <div className="mt-2 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#383838]">
                            <p className="text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                              Correct Answer:{' '}
                              {isJeeAdv || isBitsat
                                ? formatOfficialAnswerKey(q)
                                : `Option (${q.correctIndex + 1})`}
                            </p>
                            <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                              <MathText text={q.explanation} />
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {multiMcqs.length > 0 && (
              <div className="fluent-card overflow-hidden">
                <div className="px-5 py-3 bg-[#F5F5F5] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#242424] dark:text-white">
                    {subject} — Section 2 (One or More Than One Correct MCQs)
                  </span>
                  <span className="text-xs font-mono text-[#616161] dark:text-[#ADADAD]">
                    {multiMcqs.length} Questions · +4 / −2 (Partial +1)
                  </span>
                </div>

                <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                  {multiMcqs.map(({ q, number }) => {
                    const plan = planById.get(q.id);
                    const diffLabel = plan?.difficulty || mapDifficultyLabel(q.difficulty);
                    const hasDiagram = Boolean(
                      q.imageUrl || (q.optionImages && q.optionImages.some(Boolean))
                    );

                    return (
                      <article key={q.id} className="p-5 space-y-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-sm font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                            Q{number}. <span className="text-xs font-normal text-[#616161] dark:text-[#ADADAD]">(Multi-Correct)</span>
                          </span>
                          <span className="text-[11px] font-mono text-[#616161] dark:text-[#9E9E9E]">
                            [{q.chapter} | {diffLabel} | Source: {q.id}]
                          </span>
                        </div>

                        <div className="text-sm text-[#242424] dark:text-white leading-relaxed">
                          <MathText text={q.prompt} />
                        </div>

                        {hasDiagram && (
                          <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                            {buildDiagramCaption(q)}
                          </p>
                        )}

                        <QuestionMedia question={q} compact />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = showSolutions && isOptionCorrectKey(q, oIdx);
                            const optImg = q.optionImages?.[oIdx];
                            return (
                              <div
                                key={oIdx}
                                className={`px-3 py-2 rounded border text-xs sm:text-sm flex items-start gap-2 ${
                                  isCorrect
                                    ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#0B5A0B] dark:text-[#9FD89F] font-medium'
                                    : 'border-[#E0E0E0] dark:border-[#383838] bg-white dark:bg-[#242424] text-[#242424] dark:text-[#E5E5E5]'
                                }`}
                              >
                                <span className="font-mono font-semibold shrink-0">
                                  {optionLabels[oIdx]}
                                </span>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                  {opt && <MathText text={opt} />}
                                  {optImg && (
                                    <div className="rounded border border-[#E0E0E0] bg-white p-1.5 flex justify-center">
                                      <img
                                        src={optImg}
                                        alt={`Question ${number} Option ${oIdx + 1}`}
                                        loading="lazy"
                                        className="max-h-[140px] w-auto max-w-full object-contain"
                                      />
                                    </div>
                                  )}
                                </div>
                                {isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {showSolutions && (
                          <div className="mt-2 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#383838]">
                            <p className="text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                              Correct Options: {formatOfficialAnswerKey(q)}
                            </p>
                            <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                              <MathText text={q.explanation} />
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {numericals.length > 0 && (
              <div className="fluent-card overflow-hidden">
                <div className="px-5 py-3 bg-[#F5F5F5] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#242424] dark:text-white">
                    {subject} — {isJeeAdv ? 'Section 3 (Numerical Value Questions)' : 'Section B (Numerical Value Questions)'}
                  </span>
                  <span className="text-xs font-mono text-[#616161] dark:text-[#ADADAD]">
                    {numericals.length} Questions · +4 / 0 (No Negative Marking)
                  </span>
                </div>

                <div className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                  {numericals.map(({ q, number }) => {
                    const plan = planById.get(q.id);
                    const diffLabel = plan?.difficulty || mapDifficultyLabel(q.difficulty);
                    const hasDiagram = Boolean(q.imageUrl);

                    return (
                      <article key={q.id} className="p-5 space-y-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-sm font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                            Q{number}.
                          </span>
                          <span className="text-[11px] font-mono text-[#616161] dark:text-[#9E9E9E]">
                            [{q.chapter} | {diffLabel} | Source: {q.id}]
                          </span>
                        </div>

                        <div className="text-sm text-[#242424] dark:text-white leading-relaxed">
                          <MathText text={q.prompt} />
                        </div>

                        {hasDiagram && (
                          <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
                            {buildDiagramCaption(q)}
                          </p>
                        )}

                        <QuestionMedia question={q} compact />

                        <div className="pt-1 flex items-center gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                          <span className="font-semibold">Numerical Answer:</span>
                          <span className="inline-block w-36 border-b border-dashed border-[#8A8A8A] dark:border-[#666666]" />
                        </div>

                        {showSolutions && (
                          <div className="mt-2 p-3.5 rounded bg-[#FAFAFA] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#383838]">
                            <p className="text-xs font-semibold text-[#107C10] dark:text-[#54B054]">
                              Official Numerical Answer: {formatOfficialAnswerKey(q)}
                            </p>
                            <div className="mt-1 text-xs sm:text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
                              <MathText text={q.explanation} />
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      {showSolutions && (
        <section className="fluent-card p-6 space-y-4">
          <h2 className="text-base font-bold text-[#242424] dark:text-white">
            Quick Official Answer Key (Q1 – Q{orderedQuestions.length})
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2 text-xs font-mono">
            {orderedQuestions.map((q, idx) => {
              const keyText =
                q.questionType === 'numerical'
                  ? q.numericalAnswer || ''
                  : isJeeAdv || isBitsat
                  ? formatOfficialAnswerKey(q)
                  : `(${q.correctIndex + 1})`;
              return (
                <div
                  key={q.id}
                  className="px-2.5 py-1.5 rounded border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1F1F1F] flex items-center justify-between gap-1"
                >
                  <span className="text-[#616161] dark:text-[#ADADAD]">Q{idx + 1}</span>
                  <span className="font-bold text-[#107C10] dark:text-[#54B054]">{keyText}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
