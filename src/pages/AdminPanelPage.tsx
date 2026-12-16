import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CreditCard,
  Database,
  FileQuestion,
  FileText,
  Layers,
  LayoutGrid,
  Plus,
  ShieldAlert,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuestionMetadataStrip } from '../components/MetadataBar';
import { getQuestionsForTest, getSeriesExamBadgeLabel } from '../data/seedCatalog';
import { resolveQuestionMetadata, resolveTestMetadata } from '../utils/examMetadata';
import type {
  AdminSection,
  DifficultyLevel,
  QuestionType,
  SyllabusTrack,
  TestType,
} from '../types/exam';

interface AdminPanelPageProps {
  initialSection?: AdminSection;
}

export function AdminPanelPage({ initialSection }: AdminPanelPageProps) {
  const {
    user,
    isAdmin,
    signInWithGoogle,
    catalogSeededInDb,
    seedCatalogToFirestore,
    exams,
    testSeries,
    tests,
    questions,
    adminUsers,
    adminPayments,
    adminAttempts,
    upsertExam,
    deleteExam,
    upsertTestSeries,
    deleteTestSeries,
    upsertTest,
    deleteTest,
    upsertQuestion,
    deleteQuestion,
    updateUserAdminFields,
    updatePaymentStatus,
    navigate,
  } = useApp();

  const [section, setSection] = useState<AdminSection>(initialSection || 'overview');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (initialSection) {
      setSection(initialSection);
    }
  }, [initialSection]);

  // Exam Form State
  const [examForm, setExamForm] = useState({
    id: '',
    name: '',
    shortName: '',
    category: 'Engineering',
    description: '',
    subjectsText: 'Physics, Chemistry, Mathematics',
    imageKey: 'stem' as 'stem' | 'medical' | 'aptitude',
    isPublished: true,
  });

  // Series Form State
  const [seriesForm, setSeriesForm] = useState({
    id: '',
    examId: exams[0]?.id || 'jee-main',
    title: '',
    description: '',
    price: 299,
    isFree: false,
    totalTests: 15,
    highlightsText: 'Full-length CBT mocks\nDetailed solutions\nRank analytics',
    featured: false,
    isPublished: true,
  });

  // Test / PYQ Form State
  const [testForm, setTestForm] = useState({
    id: '',
    examId: exams[0]?.id || 'jee-main',
    type: 'mock_full' as TestType,
    title: '',
    chapter: '',
    topic: '',
    year: 2026,
    source: '',
    syllabusTrack: 'JEE Main' as SyllabusTrack,
    durationMinutes: 180,
    totalMarks: 300,
    positiveMarks: 4,
    negativeMarks: 1,
    sectionsText: 'Physics, Chemistry, Mathematics',
    difficulty: 'Moderate' as DifficultyLevel,
    isFree: false,
    isPopular: false,
    isPublished: true,
  });

  // Question Form State
  const [qFilterExam, setQFilterExam] = useState<string>('all');
  const [questionForm, setQuestionForm] = useState({
    examId: exams[0]?.id || 'jee-main',
    testId: '',
    subject: 'Physics',
    chapter: 'Kinematics',
    topic: 'Motion in a Plane',
    section: 'Physics',
    questionType: 'mcq' as QuestionType,
    positiveMarks: 4,
    negativeMarks: 1,
    source: '',
    year: 2026,
    syllabusTrack: 'JEE Main & Advanced' as SyllabusTrack,
    numericalAnswer: '',
    prompt: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0,
    explanation: '',
    difficulty: 'Moderate' as DifficultyLevel,
  });

  const totalRevenue = useMemo(
    () =>
      adminPayments
        .filter((p) => p.status === 'completed')
        .reduce((acc, p) => acc + p.amount, 0),
    [adminPayments]
  );

  const filteredQuestions = useMemo(() => {
    if (qFilterExam === 'all') return questions;
    return questions.filter((q) => q.examId === qFilterExam);
  }, [questions, qFilterExam]);

  if (!user || !isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="fluent-card p-8">
          <ShieldAlert className="w-10 h-10 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
          <h1 className="mt-4 text-xl font-bold text-[#242424] dark:text-white">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
            Sign in with an authorized administrator Google account to manage exams, question banks, previous-year papers, test series, users, and payments.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            {!user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="fluent-btn-primary h-9 px-4 text-xs cursor-pointer"
              >
                Sign In with Google
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="fluent-btn-secondary h-9 px-4 text-xs cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSeed = async () => {
    setBusy(true);
    try {
      await seedCatalogToFirestore();
    } finally {
      setBusy(false);
    }
  };

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examForm.name.trim() || !examForm.shortName.trim() || !examForm.description.trim()) return;
    setBusy(true);
    try {
      const subjects = examForm.subjectsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await upsertExam(
        {
          id: examForm.id || examForm.shortName,
          name: examForm.name,
          shortName: examForm.shortName,
          category: examForm.category,
          description: examForm.description,
          subjects: subjects.length > 0 ? subjects : ['General'],
          imageKey: examForm.imageKey,
          aspirantCount: 10000,
          isPublished: examForm.isPublished,
        },
        false
      );
      setExamForm({
        id: '',
        name: '',
        shortName: '',
        category: 'Engineering',
        description: '',
        subjectsText: 'Physics, Chemistry, Mathematics',
        imageKey: 'stem',
        isPublished: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleCreateSeries = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seriesForm.title.trim() || !seriesForm.description.trim()) return;
    setBusy(true);
    try {
      const highlights = seriesForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await upsertTestSeries(
        {
          id: seriesForm.id || seriesForm.title,
          examId: seriesForm.examId,
          title: seriesForm.title,
          description: seriesForm.description,
          price: seriesForm.isFree ? 0 : Number(seriesForm.price),
          currency: 'INR',
          isFree: seriesForm.isFree,
          totalTests: Number(seriesForm.totalTests),
          highlights: highlights.length > 0 ? highlights : ['Structured mock schedule'],
          featured: seriesForm.featured,
          isPublished: seriesForm.isPublished,
        },
        false
      );
      setSeriesForm((prev) => ({ ...prev, id: '', title: '', description: '' }));
    } finally {
      setBusy(false);
    }
  };

  const handleCreateTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testForm.title.trim()) return;
    setBusy(true);
    try {
      const sections = testForm.sectionsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await upsertTest(
        {
          id: testForm.id || testForm.title,
          examId: testForm.examId,
          type: testForm.type,
          title: testForm.title,
          chapter: testForm.chapter.trim() || undefined,
          topic: testForm.topic.trim() || undefined,
          year: Number(testForm.year) >= 1990 ? Number(testForm.year) : undefined,
          source: testForm.source.trim() || undefined,
          syllabusTrack: testForm.syllabusTrack,
          durationMinutes: Number(testForm.durationMinutes),
          totalMarks: Number(testForm.totalMarks),
          positiveMarks: Number(testForm.positiveMarks),
          negativeMarks: Number(testForm.negativeMarks),
          sections: sections.length > 0 ? sections : ['General'],
          difficulty: testForm.difficulty,
          isFree: testForm.isFree,
          isPopular: testForm.isPopular,
          isPublished: testForm.isPublished,
        },
        false
      );
      setTestForm((prev) => ({ ...prev, id: '', title: '', source: '', chapter: '', topic: '' }));
    } finally {
      setBusy(false);
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const isNum = questionForm.questionType === 'numerical';
    if (
      !questionForm.prompt.trim() ||
      !questionForm.explanation.trim() ||
      (!isNum &&
        (!questionForm.opt0.trim() ||
          !questionForm.opt1.trim() ||
          !questionForm.opt2.trim() ||
          !questionForm.opt3.trim())) ||
      (isNum && !questionForm.numericalAnswer.trim())
    ) {
      return;
    }
    setBusy(true);
    try {
      await upsertQuestion(
        {
          id: `q-${Date.now()}`,
          examId: questionForm.examId,
          testId: questionForm.testId || undefined,
          subject: questionForm.subject,
          chapter: questionForm.chapter,
          topic: questionForm.topic,
          section: questionForm.section || questionForm.subject,
          questionType: questionForm.questionType,
          positiveMarks: Number(questionForm.positiveMarks),
          negativeMarks: Number(questionForm.negativeMarks),
          source: questionForm.source.trim() || undefined,
          year: Number(questionForm.year) >= 1990 ? Number(questionForm.year) : undefined,
          syllabusTrack: questionForm.syllabusTrack,
          numericalAnswer: isNum ? questionForm.numericalAnswer.trim() : undefined,
          prompt: questionForm.prompt,
          options: isNum
            ? ['Numerical', 'Numerical', 'Numerical', 'Numerical']
            : [questionForm.opt0, questionForm.opt1, questionForm.opt2, questionForm.opt3],
          correctIndex: Number(questionForm.correctIndex),
          explanation: questionForm.explanation,
          difficulty: questionForm.difficulty,
          isPublished: true,
        },
        false
      );
      setQuestionForm((prev) => ({
        ...prev,
        prompt: '',
        opt0: '',
        opt1: '',
        opt2: '',
        opt3: '',
        numericalAnswer: '',
        explanation: '',
      }));
    } finally {
      setBusy(false);
    }
  };

  const navTabs: {
    id: AdminSection;
    label: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'exams', label: 'Exams', count: exams.length, icon: BookOpen },
    { id: 'series', label: 'Test Series', count: testSeries.length, icon: Layers },
    { id: 'tests', label: 'Mock Tests & PYQs', count: tests.length, icon: FileText },
    { id: 'questions', label: 'Question Bank', count: questions.length, icon: FileQuestion },
    { id: 'users', label: 'Users', count: adminUsers.length, icon: Users },
    { id: 'payments', label: 'Payments', count: adminPayments.length, icon: CreditCard },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Fluent 2 Console Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            Admin Console · {user.email}
          </p>
          <h1 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white">
            Famral Practice Operations
          </h1>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={() => void handleSeed()}
          className="fluent-btn-secondary inline-flex items-center gap-2 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
        >
          <Database className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
          <span>
            {catalogSeededInDb ? 'Re-sync Starter Catalog' : 'Sync Starter Catalog to Firestore'}
          </span>
        </button>
      </div>

      {/* Fluent 2 Horizontal Pivot Navigation */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex items-center gap-1 overflow-x-auto border-b border-[#E0E0E0] dark:border-[#383838]"
      >
        {navTabs.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setSection(item.id)}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'text-[#242424] dark:text-white font-semibold'
                  : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-[#0F6CBD] dark:text-[#479EF5]' : 'text-[#616161] dark:text-[#ADADAD]'
                }`}
              />
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span className="font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#ADADAD]">
                  ({item.count})
                </span>
              )}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-t bg-[#0F6CBD] dark:bg-[#479EF5]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* SECTION: OVERVIEW */}
      {section === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Published Exams
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {exams.length}
              </p>
            </div>
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Mock Tests & PYQs
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {tests.length}
              </p>
            </div>
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Question Bank
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {questions.length}
              </p>
            </div>
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Registered Users
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
                {adminUsers.length}
              </p>
            </div>
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Total Attempts
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
                {adminAttempts.length}
              </p>
            </div>
            <div className="fluent-card p-5">
              <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                Series Revenue
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
                ₹{totalRevenue.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="fluent-card p-5">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Quick Catalog Actions
            </h2>
            <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD]">
              Manage live Firestore records directly. All changes propagate immediately to students across the platform.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setSection('exams')}
                className="fluent-btn-primary h-9 px-4 text-xs cursor-pointer"
              >
                Add Exam
              </button>
              <button
                type="button"
                onClick={() => setSection('tests')}
                className="fluent-btn-secondary h-9 px-4 text-xs cursor-pointer"
              >
                Create Mock / PYQ
              </button>
              <button
                type="button"
                onClick={() => setSection('questions')}
                className="fluent-btn-secondary h-9 px-4 text-xs cursor-pointer"
              >
                Add Question
              </button>
              <button
                type="button"
                onClick={() => setSection('series')}
                className="fluent-btn-secondary h-9 px-4 text-xs cursor-pointer"
              >
                Create Test Series
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: EXAMS CRUD */}
      {section === 'exams' && (
        <div className="space-y-6">
          <form onSubmit={(e) => void handleCreateExam(e)} className="fluent-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Add New Exam Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <input
                required
                placeholder="Exam Name (e.g., CLAT 2027)"
                value={examForm.name}
                onChange={(e) => setExamForm((p) => ({ ...p, name: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                required
                placeholder="Short Name (e.g., CLAT)"
                value={examForm.shortName}
                onChange={(e) => setExamForm((p) => ({ ...p, shortName: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                required
                placeholder="Category (e.g., Law)"
                value={examForm.category}
                onChange={(e) => setExamForm((p) => ({ ...p, category: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
            </div>
            <input
              required
              placeholder="Subjects (comma-separated, e.g., Legal Reasoning, GK, English)"
              value={examForm.subjectsText}
              onChange={(e) => setExamForm((p) => ({ ...p, subjectsText: e.target.value }))}
              className="fluent-input w-full h-9 px-3 text-[13px]"
            />
            <textarea
              required
              rows={2}
              placeholder="Concise description of exam syllabus and audience (min 10 chars)"
              value={examForm.description}
              onChange={(e) => setExamForm((p) => ({ ...p, description: e.target.value }))}
              className="fluent-input w-full px-3 py-2 text-[13px]"
            />
            <button
              type="submit"
              disabled={busy}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Exam</span>
            </button>
          </form>

          <div className="fluent-card overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Exam</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Category</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Subjects</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {exams.map((ex) => (
                  <tr
                    key={ex.id}
                    className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                  >
                    <td className="px-5 py-3 font-semibold text-[#242424] dark:text-white">
                      {ex.name}
                    </td>
                    <td className="px-4 py-3 text-[#424242] dark:text-[#D6D6D6]">
                      {ex.category}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                      {ex.subjects.join(', ')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => void deleteExam(ex.id)}
                        aria-label={`Delete ${ex.name}`}
                        className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: TEST SERIES CRUD */}
      {section === 'series' && (
        <div className="space-y-6">
          <form onSubmit={(e) => void handleCreateSeries(e)} className="fluent-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Create Test Series
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <select
                value={seriesForm.examId}
                onChange={(e) => setSeriesForm((p) => ({ ...p, examId: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
              <input
                required
                placeholder="Series Title"
                value={seriesForm.title}
                onChange={(e) => setSeriesForm((p) => ({ ...p, title: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Series description (min 10 chars)"
              value={seriesForm.description}
              onChange={(e) => setSeriesForm((p) => ({ ...p, description: e.target.value }))}
              className="fluent-input w-full px-3 py-2 text-[13px]"
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 items-center">
              <input
                type="number"
                min={0}
                disabled={seriesForm.isFree}
                placeholder="Price (INR)"
                value={seriesForm.price}
                onChange={(e) => setSeriesForm((p) => ({ ...p, price: Number(e.target.value) }))}
                className="fluent-input h-9 px-3 text-[13px] font-mono tabular-nums disabled:opacity-50"
              />
              <input
                type="number"
                min={1}
                placeholder="Total Tests"
                value={seriesForm.totalTests}
                onChange={(e) =>
                  setSeriesForm((p) => ({ ...p, totalTests: Number(e.target.value) }))
                }
                className="fluent-input h-9 px-3 text-[13px] font-mono tabular-nums"
              />
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#424242] dark:text-[#D6D6D6] cursor-pointer">
                <input
                  type="checkbox"
                  checked={seriesForm.isFree}
                  onChange={(e) => setSeriesForm((p) => ({ ...p, isFree: e.target.checked }))}
                  className="accent-[#0F6CBD]"
                />
                <span>Free Series</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#424242] dark:text-[#D6D6D6] cursor-pointer">
                <input
                  type="checkbox"
                  checked={seriesForm.featured}
                  onChange={(e) => setSeriesForm((p) => ({ ...p, featured: e.target.checked }))}
                  className="accent-[#0F6CBD]"
                />
                <span>Featured</span>
              </label>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Test Series</span>
            </button>
          </form>

          <div className="fluent-card overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Series Title</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Exam</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Tests</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Price</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {testSeries.map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                  >
                    <td className="px-5 py-3 font-semibold text-[#242424] dark:text-white">
                      {s.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                      {getSeriesExamBadgeLabel(s, exams)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                      {s.totalTests}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white">
                      {s.isFree ? 'Free' : `₹${s.price}`}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => void deleteTestSeries(s.id)}
                        aria-label={`Delete ${s.title}`}
                        className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: MOCK TESTS & PYQS CRUD */}
      {section === 'tests' && (
        <div className="space-y-6">
          <form onSubmit={(e) => void handleCreateTest(e)} className="fluent-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Create Mock Test or PYQ Paper
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <select
                value={testForm.examId}
                onChange={(e) => setTestForm((p) => ({ ...p, examId: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
              <select
                value={testForm.type}
                onChange={(e) =>
                  setTestForm((p) => ({ ...p, type: e.target.value as TestType }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="mock_full">Full-Length Mock</option>
                <option value="mock_subject">Subject-Wise Mock</option>
                <option value="pyq">Previous-Year Paper (PYQ)</option>
              </select>
              <select
                value={testForm.difficulty}
                onChange={(e) =>
                  setTestForm((p) => ({
                    ...p,
                    difficulty: e.target.value as DifficultyLevel,
                  }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Challenging">Challenging</option>
              </select>
            </div>

            <input
              required
              placeholder="Paper Title (e.g., JEE Main Full Mock 02)"
              value={testForm.title}
              onChange={(e) => setTestForm((p) => ({ ...p, title: e.target.value }))}
              className="fluent-input w-full h-9 px-3 text-[13px]"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
                  Duration (min)
                </label>
                <input
                  type="number"
                  min={5}
                  max={360}
                  value={testForm.durationMinutes}
                  onChange={(e) =>
                    setTestForm((p) => ({ ...p, durationMinutes: Number(e.target.value) }))
                  }
                  className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
                  Total Marks
                </label>
                <input
                  type="number"
                  min={1}
                  value={testForm.totalMarks}
                  onChange={(e) =>
                    setTestForm((p) => ({ ...p, totalMarks: Number(e.target.value) }))
                  }
                  className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
                  +Marks
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={testForm.positiveMarks}
                  onChange={(e) =>
                    setTestForm((p) => ({ ...p, positiveMarks: Number(e.target.value) }))
                  }
                  className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
                  -Marks
                </label>
                <input
                  type="number"
                  step="0.25"
                  value={testForm.negativeMarks}
                  onChange={(e) =>
                    setTestForm((p) => ({ ...p, negativeMarks: Number(e.target.value) }))
                  }
                  className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <input
                placeholder="Source (e.g., NTA Official PYQ · Shift 1)"
                value={testForm.source}
                onChange={(e) => setTestForm((p) => ({ ...p, source: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                type="number"
                min={1990}
                max={2035}
                placeholder="Year (e.g., 2026)"
                value={testForm.year}
                onChange={(e) => setTestForm((p) => ({ ...p, year: Number(e.target.value) }))}
                className="fluent-input h-9 px-3 text-[13px] font-mono tabular-nums"
              />
              <select
                value={testForm.syllabusTrack}
                onChange={(e) =>
                  setTestForm((p) => ({ ...p, syllabusTrack: e.target.value as SyllabusTrack }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="JEE Main">Syllabus: JEE Main</option>
                <option value="JEE Advanced">Syllabus: JEE Advanced</option>
                <option value="JEE Main & Advanced">Syllabus: JEE Main &amp; Advanced</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <input
                placeholder="Sections / Subjects (comma-separated)"
                value={testForm.sectionsText}
                onChange={(e) => setTestForm((p) => ({ ...p, sectionsText: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                placeholder="Primary Chapter (optional for full mocks)"
                value={testForm.chapter}
                onChange={(e) => setTestForm((p) => ({ ...p, chapter: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                placeholder="Primary Topic (optional)"
                value={testForm.topic}
                onChange={(e) => setTestForm((p) => ({ ...p, topic: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Paper</span>
            </button>
          </form>

          <div className="fluent-card overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Paper &amp; Metadata</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Source &amp; Syllabus</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Marking</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Time / Marks</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {tests.map((t) => {
                  const meta = resolveTestMetadata(t, exams, getQuestionsForTest(t, questions));
                  return (
                    <tr
                      key={t.id}
                      className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                    >
                      <td className="px-5 py-3">
                        <p className="font-semibold text-[#242424] dark:text-white">{t.title}</p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                          {meta.examName} · {meta.subjectSummary} · {meta.difficulty} ·{' '}
                          {meta.questionTypeBreakdown}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                        <p className="text-[#242424] dark:text-[#E0E0E0]">{meta.sourceAndYear}</p>
                        <p className="text-[11px] text-[#0F6CBD] dark:text-[#479EF5]">
                          {meta.syllabusTrack}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6]">
                        {meta.markingRule}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white">
                        {t.durationMinutes}m · {t.totalMarks}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => void deleteTest(t.id)}
                          aria-label={`Delete ${t.title}`}
                          className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: QUESTION BANK CRUD */}
      {section === 'questions' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => void handleCreateQuestion(e)}
            className="fluent-card p-5 space-y-4"
          >
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Add Question to Bank
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <select
                value={questionForm.examId}
                onChange={(e) => setQuestionForm((p) => ({ ...p, examId: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.shortName}
                  </option>
                ))}
              </select>
              <select
                value={questionForm.testId}
                onChange={(e) => setQuestionForm((p) => ({ ...p, testId: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="">Question Bank Only</option>
                {tests
                  .filter((t) => t.examId === questionForm.examId)
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
              </select>
              <select
                value={questionForm.difficulty}
                onChange={(e) =>
                  setQuestionForm((p) => ({
                    ...p,
                    difficulty: e.target.value as DifficultyLevel,
                  }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Challenging">Challenging</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <input
                required
                placeholder="Subject"
                value={questionForm.subject}
                onChange={(e) =>
                  setQuestionForm((p) => ({
                    ...p,
                    subject: e.target.value,
                    section: e.target.value,
                  }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                required
                placeholder="Chapter"
                value={questionForm.chapter}
                onChange={(e) => setQuestionForm((p) => ({ ...p, chapter: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <input
                required
                placeholder="Topic"
                value={questionForm.topic}
                onChange={(e) => setQuestionForm((p) => ({ ...p, topic: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              <select
                value={questionForm.questionType}
                onChange={(e) =>
                  setQuestionForm((p) => ({
                    ...p,
                    questionType: e.target.value as QuestionType,
                  }))
                }
                className="fluent-input h-9 px-3 text-[13px]"
              >
                <option value="mcq">Single Choice MCQ</option>
                <option value="multi_mcq">One or More Correct</option>
                <option value="numerical">Numerical Value</option>
              </select>
              <input
                type="number"
                step="0.5"
                min={0}
                max={20}
                placeholder="+Marks"
                value={questionForm.positiveMarks}
                onChange={(e) =>
                  setQuestionForm((p) => ({ ...p, positiveMarks: Number(e.target.value) }))
                }
                className="fluent-input h-9 px-3 text-[13px] font-mono tabular-nums"
              />
              <input
                type="number"
                step="0.25"
                min={0}
                max={20}
                placeholder="-Marks"
                value={questionForm.negativeMarks}
                onChange={(e) =>
                  setQuestionForm((p) => ({ ...p, negativeMarks: Number(e.target.value) }))
                }
                className="fluent-input h-9 px-3 text-[13px] font-mono tabular-nums"
              />
              <input
                placeholder="PYQ Source (e.g., NTA Shift 1)"
                value={questionForm.source}
                onChange={(e) => setQuestionForm((p) => ({ ...p, source: e.target.value }))}
                className="fluent-input h-9 px-3 text-[13px]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={1990}
                  max={2035}
                  placeholder="Year"
                  value={questionForm.year}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, year: Number(e.target.value) }))
                  }
                  className="fluent-input h-9 px-2.5 text-[13px] font-mono tabular-nums"
                />
                <select
                  value={questionForm.syllabusTrack}
                  onChange={(e) =>
                    setQuestionForm((p) => ({
                      ...p,
                      syllabusTrack: e.target.value as SyllabusTrack,
                    }))
                  }
                  className="fluent-input h-9 px-2 text-xs"
                >
                  <option value="JEE Main & Advanced">Main &amp; Adv</option>
                  <option value="JEE Main">JEE Main</option>
                  <option value="JEE Advanced">JEE Adv</option>
                </select>
              </div>
            </div>

            <textarea
              required
              rows={2}
              placeholder="Question statement..."
              value={questionForm.prompt}
              onChange={(e) => setQuestionForm((p) => ({ ...p, prompt: e.target.value }))}
              className="fluent-input w-full px-3 py-2 text-[13px]"
            />

            {questionForm.questionType === 'numerical' ? (
              <input
                required
                placeholder="Official Numerical Answer (e.g., 42 or 3.14)"
                value={questionForm.numericalAnswer}
                onChange={(e) =>
                  setQuestionForm((p) => ({ ...p, numericalAnswer: e.target.value }))
                }
                className="fluent-input w-full sm:max-w-xs h-9 px-3 text-[13px] font-mono"
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  required
                  placeholder="Option A"
                  value={questionForm.opt0}
                  onChange={(e) => setQuestionForm((p) => ({ ...p, opt0: e.target.value }))}
                  className="fluent-input h-9 px-3 text-[13px]"
                />
                <input
                  required
                  placeholder="Option B"
                  value={questionForm.opt1}
                  onChange={(e) => setQuestionForm((p) => ({ ...p, opt1: e.target.value }))}
                  className="fluent-input h-9 px-3 text-[13px]"
                />
                <input
                  required
                  placeholder="Option C"
                  value={questionForm.opt2}
                  onChange={(e) => setQuestionForm((p) => ({ ...p, opt2: e.target.value }))}
                  className="fluent-input h-9 px-3 text-[13px]"
                />
                <input
                  required
                  placeholder="Option D"
                  value={questionForm.opt3}
                  onChange={(e) => setQuestionForm((p) => ({ ...p, opt3: e.target.value }))}
                  className="fluent-input h-9 px-3 text-[13px]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {questionForm.questionType !== 'numerical' && (
                <select
                  value={questionForm.correctIndex}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, correctIndex: Number(e.target.value) }))
                  }
                  className="fluent-input h-9 px-3 text-[13px]"
                >
                  <option value={0}>Correct Answer: Option A</option>
                  <option value={1}>Correct Answer: Option B</option>
                  <option value={2}>Correct Answer: Option C</option>
                  <option value={3}>Correct Answer: Option D</option>
                </select>
              )}
              <input
                required
                placeholder="Step-by-step explanation..."
                value={questionForm.explanation}
                onChange={(e) =>
                  setQuestionForm((p) => ({ ...p, explanation: e.target.value }))
                }
                className={`fluent-input h-9 px-3 text-[13px] ${
                  questionForm.questionType === 'numerical' ? 'sm:col-span-3' : 'sm:col-span-2'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Question</span>
            </button>
          </form>

          <div className="fluent-card overflow-hidden">
            <div className="px-5 py-3.5 bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
              <p className="text-xs font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                Showing {Math.min(60, filteredQuestions.length)} of {filteredQuestions.length}{' '}
                questions
              </p>
              <select
                value={qFilterExam}
                onChange={(e) => setQFilterExam(e.target.value)}
                className="fluent-input h-8 px-2.5 text-xs"
              >
                <option value="all">All Exams</option>
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
              {filteredQuestions.slice(0, 60).map((q) => (
                <div
                  key={q.id}
                  className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <QuestionMetadataStrip
                      meta={resolveQuestionMetadata(q, exams, tests)}
                      compact
                    />
                    <p className="text-[13px] text-[#242424] dark:text-white line-clamp-2">
                      {q.prompt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteQuestion(q.id)}
                    aria-label="Delete question"
                    className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION: USERS MANAGEMENT */}
      {section === 'users' && (
        <div className="fluent-card overflow-x-auto">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838]">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Registered Students & Admins
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Update user roles and account status in real time
            </p>
          </div>
          {adminUsers.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
              No user profiles synced yet.
            </p>
          ) : (
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Name</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Email</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Role</th>
                  <th className="text-left px-5 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {adminUsers.map((u) => (
                  <tr
                    key={u.uid}
                    className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                  >
                    <td className="px-5 py-3 font-semibold text-[#242424] dark:text-white">
                      {u.displayName}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                      {u.email}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role || 'student'}
                        onChange={(e) =>
                          void updateUserAdminFields(
                            u.uid,
                            e.target.value as 'student' | 'admin',
                            u.status || 'active'
                          )
                        }
                        className="fluent-input h-8 px-2.5 text-xs"
                      >
                        <option value="student">Student</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-3">
                      <select
                        value={u.status || 'active'}
                        onChange={(e) =>
                          void updateUserAdminFields(
                            u.uid,
                            u.role || 'student',
                            e.target.value as 'active' | 'suspended'
                          )
                        }
                        className="fluent-input h-8 px-2.5 text-xs"
                      >
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* SECTION: PAYMENTS LEDGER */}
      {section === 'payments' && (
        <div className="fluent-card overflow-x-auto">
          <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                Test Series Enrollments & Payments
              </h2>
              <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                Transaction history and refund controls
              </p>
            </div>
            <span className="font-mono tabular-nums text-sm font-bold text-[#107C10] dark:text-[#54B054]">
              Net ₹{totalRevenue.toLocaleString()}
            </span>
          </div>
          {adminPayments.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
              No test series payments or enrollments recorded yet.
            </p>
          ) : (
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Student</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Series</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Amount</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Method</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {adminPayments.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                  >
                    <td className="px-5 py-3">
                      <p className="font-semibold text-[#242424] dark:text-white">{p.userName}</p>
                      <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">{p.userEmail}</p>
                    </td>
                    <td className="px-4 py-3 text-[#424242] dark:text-[#D6D6D6]">
                      {p.seriesTitle}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                      {p.amount === 0 ? 'Free' : `₹${p.amount.toLocaleString()}`}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                      {p.paymentMethod}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {p.status === 'completed' ? (
                        <button
                          type="button"
                          onClick={() => void updatePaymentStatus(p.id, 'refunded')}
                          className="text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:underline cursor-pointer"
                        >
                          Mark Refunded
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
                          Refunded
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

    </div>
  );
}
