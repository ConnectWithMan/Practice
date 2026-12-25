import React from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { AppShellLayout } from './components/AppShellLayout';
import { CustomQuizModal } from './components/CustomQuizModal';
import { EnrollModal } from './components/EnrollModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SignInRequiredModal } from './components/SignInRequiredModal';
import { AppProvider, useApp } from './context/AppContext';
import { useDocumentSeo } from './hooks/useDocumentSeo';
import { useGoogleAnalytics } from './hooks/useGoogleAnalytics';
import { AccountPage } from './pages/AccountPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { CustomQuizPage } from './pages/CustomQuizPage';
import { ExamDetailPage } from './pages/ExamDetailPage';
import { ExamsPage } from './pages/ExamsPage';
import { HomePage } from './pages/HomePage';
import { MockPaperPage } from './pages/MockPaperPage';
import { MockTestsPage } from './pages/MockTestsPage';
import { NotesPage } from './pages/NotesPage';
import { PracticePage } from './pages/PracticePage';
import { PyqPapersPage } from './pages/PyqPapersPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { ResultsPage } from './pages/ResultsPage';
import { PerformancePage } from './pages/PerformancePage';
import { TestRunnerPage } from './pages/TestRunnerPage';
import { TestSeriesPage } from './pages/TestSeriesPage';

function AppShell() {
  useDocumentSeo();
  useGoogleAnalytics();
  const { route, toast } = useApp();
  const isDistractionFree =
    route.view === 'test-runner' || route.view === 'custom-quiz';

  const pageContent = (
    <>
      {route.view === 'home' && <HomePage initialTab={route.tab} />}
      {route.view === 'exams' && <ExamsPage />}
      {route.view === 'exam-detail' && (
        <ExamDetailPage examId={route.examId} initialTab={route.tab} />
      )}
      {route.view === 'mock-tests' && <MockTestsPage initialExamId={route.examId} />}
      {route.view === 'test-series' && <TestSeriesPage />}
      {route.view === 'pyqs' && <PyqPapersPage />}
      {route.view === 'practice' && (
        <PracticePage
          initialExamId={route.examId}
          initialSubject={route.subject}
          initialChapter={route.chapter}
          initialTopic={route.topic}
        />
      )}
      {route.view === 'notes' && (
        <NotesPage initialSubject={route.subject} initialSlug={route.slug} />
      )}
      {route.view === 'quizzes' && <QuizzesPage />}
      {route.view === 'mock-paper' && <MockPaperPage testId={route.testId} />}
      {route.view === 'results' && <ResultsPage attemptId={route.attemptId} />}
      {route.view === 'performance' && <PerformancePage initialTab={route.tab} />}
      {route.view === 'account' && <AccountPage initialTab={route.tab} />}
      {route.view === 'admin' && <AdminPanelPage initialSection={route.section} />}
    </>
  );

  return (
    <>
      {isDistractionFree ? (
        <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#141414] text-[#242424] dark:text-white">
          {route.view === 'test-runner' && (
            <TestRunnerPage testId={route.testId} resumeAttemptId={route.resumeAttemptId} />
          )}
          {route.view === 'custom-quiz' && <CustomQuizPage quizId={route.quizId} />}
        </div>
      ) : (
        <AppShellLayout>{pageContent}</AppShellLayout>
      )}

      <EnrollModal />
      <SignInRequiredModal />
      <CustomQuizModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-lg border text-[13px] font-medium shadow-[0_4px_12px_rgba(0,0,0,0.16)] flex items-start gap-2.5 ${
            toast.tone === 'error'
              ? 'bg-[#FDF3F4] dark:bg-[#3D1B1F] border-[#EEACB2] dark:border-[#7A2E37] text-[#C50F1F] dark:text-[#F1707B]'
              : toast.tone === 'success'
              ? 'bg-[#F1FAF1] dark:bg-[#123315] border-[#9FD89F] dark:border-[#245927] text-[#107C10] dark:text-[#54B054]'
              : 'bg-white dark:bg-[#292929] border-[#D1D1D1] dark:border-[#474747] text-[#242424] dark:text-white'
          }`}
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#0F6CBD] dark:text-[#479EF5]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
