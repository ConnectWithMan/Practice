import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  clampString,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  sanitizeId,
} from '../firebase';
import {
  BUNDLED_2025_PYQ_PAPERS,
  LEGACY_DUMMY_PYQ_TEST_IDS,
  LEGACY_STARTER_EXAM_IDS,
  SEED_EXAMS,
  SEED_QUESTIONS,
  SEED_TESTS,
  SEED_TEST_SERIES,
} from '../data/seedCatalog';
import type {
  AppRoute,
  Exam,
  ExamTest,
  PaymentRecord,
  PaymentStatus,
  Question,
  SavedTest,
  TestAttempt,
  TestSeries,
  UserProfile,
  UserRole,
  UserStatus,
} from '../types/exam';

type ThemeMode = 'light' | 'dark';

interface ToastNotice {
  id: number;
  message: string;
  tone: 'info' | 'success' | 'error';
}

interface AppContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  isBootstrapAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  catalogLoading: boolean;
  catalogSeededInDb: boolean;
  exams: Exam[];
  testSeries: TestSeries[];
  tests: ExamTest[];
  questions: Question[];
  attempts: TestAttempt[];
  savedTests: SavedTest[];
  payments: PaymentRecord[];
  adminUsers: UserProfile[];
  adminPayments: PaymentRecord[];
  adminAttempts: TestAttempt[];
  isTestSaved: (testId: string) => boolean;
  isSeriesEnrolled: (seriesId: string) => boolean;
  toggleSaveTest: (test: ExamTest) => Promise<void>;
  enrollInSeries: (series: TestSeries, paymentMethod?: string) => Promise<void>;
  saveOrUpdateAttempt: (attempt: TestAttempt, isNew: boolean) => Promise<TestAttempt>;
  updateTargetExam: (examId: string) => Promise<void>;
  // Admin actions
  seedCatalogToFirestore: () => Promise<void>;
  upsertExam: (exam: Omit<Exam, 'createdAt' | 'updatedAt'>, isEdit: boolean) => Promise<void>;
  deleteExam: (examId: string) => Promise<void>;
  upsertTestSeries: (series: Omit<TestSeries, 'createdAt' | 'updatedAt'>, isEdit: boolean) => Promise<void>;
  deleteTestSeries: (seriesId: string) => Promise<void>;
  upsertTest: (test: Omit<ExamTest, 'createdAt' | 'updatedAt'>, isEdit: boolean) => Promise<void>;
  deleteTest: (testId: string) => Promise<void>;
  upsertQuestion: (question: Omit<Question, 'createdAt' | 'updatedAt'>, isEdit: boolean) => Promise<void>;
  deleteQuestion: (questionId: string) => Promise<void>;
  updateUserAdminFields: (uid: string, role: UserRole, status: UserStatus) => Promise<void>;
  updatePaymentStatus: (paymentId: string, status: PaymentStatus) => Promise<void>;
  toast: ToastNotice | null;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseHashToRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { view: 'home' };
  const parts = clean.split('/');
  const head = parts[0];
  if (head === 'exams' && parts[1]) {
    const tab = parts[2] as 'mocks' | 'series' | 'pyqs' | 'practice' | undefined;
    return { view: 'exam-detail', examId: decodeURIComponent(parts[1]), tab };
  }
  if (head === 'exams') return { view: 'exams' };
  if (head === 'test-series') return { view: 'test-series' };
  if (head === 'pyqs') return { view: 'pyqs' };
  if (head === 'practice') {
    return { view: 'practice', examId: parts[1] ? decodeURIComponent(parts[1]) : undefined };
  }
  if (head === 'test' && parts[1]) {
    return {
      view: 'test-runner',
      testId: decodeURIComponent(parts[1]),
      resumeAttemptId: parts[2] ? decodeURIComponent(parts[2]) : undefined,
    };
  }
  if (head === 'results' && parts[1]) {
    return { view: 'results', attemptId: decodeURIComponent(parts[1]) };
  }
  if (head === 'dashboard') return { view: 'dashboard' };
  if (head === 'admin') return { view: 'admin' };
  return { view: 'home' };
}

function serializeRouteToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'exams':
      return '#/exams';
    case 'exam-detail':
      return route.tab
        ? `#/exams/${encodeURIComponent(route.examId)}/${route.tab}`
        : `#/exams/${encodeURIComponent(route.examId)}`;
    case 'test-series':
      return '#/test-series';
    case 'pyqs':
      return '#/pyqs';
    case 'practice':
      return route.examId ? `#/practice/${encodeURIComponent(route.examId)}` : '#/practice';
    case 'test-runner':
      return route.resumeAttemptId
        ? `#/test/${encodeURIComponent(route.testId)}/${encodeURIComponent(route.resumeAttemptId)}`
        : `#/test/${encodeURIComponent(route.testId)}`;
    case 'results':
      return `#/results/${encodeURIComponent(route.attemptId)}`;
    case 'dashboard':
      return '#/dashboard';
    case 'admin':
      return '#/admin';
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute(window.location.hash));
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('famral_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdminDoc, setIsAdminDoc] = useState(false);

  const [catalogLoading, setCatalogLoading] = useState(true);
  const [dbExams, setDbExams] = useState<Exam[]>([]);
  const [dbSeries, setDbSeries] = useState<TestSeries[]>([]);
  const [dbTests, setDbTests] = useState<ExamTest[]>([]);
  const [dbQuestions, setDbQuestions] = useState<Question[]>([]);

  const [dbAttempts, setDbAttempts] = useState<TestAttempt[]>([]);
  const [localAttempts, setLocalAttempts] = useState<TestAttempt[]>([]);
  const [dbSavedTests, setDbSavedTests] = useState<SavedTest[]>([]);
  const [localSavedTests, setLocalSavedTests] = useState<SavedTest[]>([]);
  const [dbPayments, setDbPayments] = useState<PaymentRecord[]>([]);
  const [localPayments, setLocalPayments] = useState<PaymentRecord[]>([]);

  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminPayments, setAdminPayments] = useState<PaymentRecord[]>([]);
  const [adminAttempts, setAdminAttempts] = useState<TestAttempt[]>([]);

  const [toast, setToast] = useState<ToastNotice | null>(null);
  const autoSeededRef = useRef(false);
  const sessionDeletedTestIdsRef = useRef<Set<string>>(new Set());

  const showToast = useCallback(
    (message: string, tone: 'info' | 'success' | 'error' = 'info') => {
      const id = Date.now();
      setToast({ id, message, tone });
      window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 3600);
    },
    []
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('famral_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Hash navigation sync
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const nextHash = serializeRouteToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isBootstrapAdmin = Boolean(
    user && user.emailVerified && user.email === BOOTSTRAP_ADMIN_EMAIL
  );
  const isAdmin = isBootstrapAdmin || isAdminDoc || profile?.role === 'admin';

  // Firebase Auth listener + profile bootstrap
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setProfile(null);
        setIsAdminDoc(false);
        return;
      }

      const bootstrap =
        firebaseUser.emailVerified && firebaseUser.email === BOOTSTRAP_ADMIN_EMAIL;

      // Check admins collection
      try {
        const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
        setIsAdminDoc(adminSnap.exists());
      } catch {
        setIsAdminDoc(false);
      }

      // Ensure user profile exists
      const userRef = doc(db, 'users', firebaseUser.uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          const newProfile = {
            uid: firebaseUser.uid,
            displayName: clampString(firebaseUser.displayName || 'Student', 120),
            email: clampString(firebaseUser.email || 'student@famral.com', 200),
            photoURL: clampString(firebaseUser.photoURL || '', 500),
            role: bootstrap ? ('admin' as const) : ('student' as const),
            status: 'active' as const,
            targetExamId: 'jee-main',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          setProfile({
            ...newProfile,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        } else {
          setProfile(snap.data() as UserProfile);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
      }
    });
    return () => unsub();
  }, []);

  // Subscribe to current user profile updates
  useEffect(() => {
    if (!authReady || !user) return;
    const unsub = onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${user.uid}`)
    );
    return () => unsub();
  }, [authReady, user]);

  // Subscribe to public catalog (or all docs for bootstrap admin)
  useEffect(() => {
    const examsQuery = isBootstrapAdmin
      ? collection(db, 'exams')
      : query(collection(db, 'exams'), where('isPublished', '==', true));
    const seriesQuery = isBootstrapAdmin
      ? collection(db, 'testSeries')
      : query(collection(db, 'testSeries'), where('isPublished', '==', true));
    const testsQuery = isBootstrapAdmin
      ? collection(db, 'tests')
      : query(collection(db, 'tests'), where('isPublished', '==', true));
    const questionsQuery = isBootstrapAdmin
      ? collection(db, 'questions')
      : query(collection(db, 'questions'), where('isPublished', '==', true));

    let examsLoaded = false;
    let testsLoaded = false;
    let questionsLoaded = false;
    const markLoaded = () => {
      if (examsLoaded && testsLoaded && questionsLoaded) setCatalogLoading(false);
    };

    const unsubExams = onSnapshot(
      examsQuery,
      (snap) => {
        setDbExams(snap.docs.map((d) => ({ ...(d.data() as Exam), id: d.id })));
        examsLoaded = true;
        markLoaded();
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'exams');
        setCatalogLoading(false);
      }
    );

    const unsubSeries = onSnapshot(
      seriesQuery,
      (snap) => {
        setDbSeries(snap.docs.map((d) => ({ ...(d.data() as TestSeries), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'testSeries')
    );

    const unsubTests = onSnapshot(
      testsQuery,
      (snap) => {
        setDbTests(snap.docs.map((d) => ({ ...(d.data() as ExamTest), id: d.id })));
        testsLoaded = true;
        markLoaded();
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'tests');
        setCatalogLoading(false);
      }
    );

    const unsubQuestions = onSnapshot(
      questionsQuery,
      (snap) => {
        setDbQuestions(snap.docs.map((d) => ({ ...(d.data() as Question), id: d.id })));
        questionsLoaded = true;
        markLoaded();
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'questions');
        setCatalogLoading(false);
      }
    );

    return () => {
      unsubExams();
      unsubSeries();
      unsubTests();
      unsubQuestions();
    };
  }, [isBootstrapAdmin]);

  // Subscribe to signed-in student collections
  useEffect(() => {
    if (!authReady || !user) {
      setDbAttempts([]);
      setDbSavedTests([]);
      setDbPayments([]);
      return;
    }

    const unsubAttempts = onSnapshot(
      query(collection(db, 'attempts'), where('userId', '==', user.uid)),
      (snap) => {
        setDbAttempts(snap.docs.map((d) => ({ ...(d.data() as TestAttempt), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'attempts')
    );

    const unsubSaved = onSnapshot(
      query(collection(db, 'savedTests'), where('userId', '==', user.uid)),
      (snap) => {
        setDbSavedTests(snap.docs.map((d) => ({ ...(d.data() as SavedTest), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'savedTests')
    );

    const unsubPayments = onSnapshot(
      query(collection(db, 'payments'), where('userId', '==', user.uid)),
      (snap) => {
        setDbPayments(snap.docs.map((d) => ({ ...(d.data() as PaymentRecord), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'payments')
    );

    return () => {
      unsubAttempts();
      unsubSaved();
      unsubPayments();
    };
  }, [authReady, user]);

  // Admin panel subscriptions (bootstrap admin only so list queries never fail rules)
  useEffect(() => {
    if (!authReady || !isBootstrapAdmin) {
      setAdminUsers([]);
      setAdminPayments([]);
      setAdminAttempts([]);
      return;
    }

    const unsubUsers = onSnapshot(
      collection(db, 'users'),
      (snap) => setAdminUsers(snap.docs.map((d) => d.data() as UserProfile)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'users')
    );

    const unsubAllPayments = onSnapshot(
      collection(db, 'payments'),
      (snap) =>
        setAdminPayments(snap.docs.map((d) => ({ ...(d.data() as PaymentRecord), id: d.id }))),
      (err) => handleFirestoreError(err, OperationType.LIST, 'payments')
    );

    const unsubAllAttempts = onSnapshot(
      collection(db, 'attempts'),
      (snap) =>
        setAdminAttempts(snap.docs.map((d) => ({ ...(d.data() as TestAttempt), id: d.id }))),
      (err) => handleFirestoreError(err, OperationType.LIST, 'attempts')
    );

    return () => {
      unsubUsers();
      unsubAllPayments();
      unsubAllAttempts();
    };
  }, [authReady, isBootstrapAdmin]);

  // Seed JEE Main & JEE Advanced catalog into Firestore cleanly (create new, update existing, remove legacy non-JEE starter docs)
  const seedCatalogToFirestore = useCallback(async () => {
    if (!user || !isAdmin) {
      showToast('Admin access required to seed the database.', 'error');
      return;
    }
    try {
      const existingExamIds = new Set(dbExams.map((e) => e.id));
      const existingSeriesIds = new Set(dbSeries.map((s) => s.id));
      const existingTestIds = new Set(dbTests.map((t) => t.id));
      const existingQuestionIds = new Set(dbQuestions.map((q) => q.id));

      // Step 0: Remove legacy non-JEE starter documents and dummy JEE Main PYQ papers if present
      const legacyDeletes: ReturnType<typeof doc>[] = [];
      for (const q of dbQuestions) {
        if (
          LEGACY_STARTER_EXAM_IDS.has(q.examId) ||
          (q.testId && LEGACY_DUMMY_PYQ_TEST_IDS.has(q.testId))
        ) {
          legacyDeletes.push(doc(db, 'questions', q.id));
        }
      }
      for (const t of dbTests) {
        if (LEGACY_STARTER_EXAM_IDS.has(t.examId) || LEGACY_DUMMY_PYQ_TEST_IDS.has(t.id)) {
          legacyDeletes.push(doc(db, 'tests', t.id));
        }
      }
      for (const s of dbSeries) {
        if (LEGACY_STARTER_EXAM_IDS.has(s.examId)) {
          legacyDeletes.push(doc(db, 'testSeries', s.id));
        }
      }
      for (const ex of dbExams) {
        if (LEGACY_STARTER_EXAM_IDS.has(ex.id)) {
          legacyDeletes.push(doc(db, 'exams', ex.id));
        }
      }
      for (let i = 0; i < legacyDeletes.length; i += 350) {
        const delBatch = writeBatch(db);
        for (const ref of legacyDeletes.slice(i, i + 350)) {
          delBatch.delete(ref);
        }
        await delBatch.commit();
      }

      // Step 1: Commit exams first so relational exists(/exams/{examId}) checks succeed
      const examBatch = writeBatch(db);
      for (const exam of SEED_EXAMS) {
        const examRef = doc(db, 'exams', exam.id);
        const commonFields = {
          name: clampString(exam.name, 120),
          shortName: clampString(exam.shortName, 40),
          category: clampString(exam.category, 80),
          description: clampString(exam.description, 600),
          subjects: exam.subjects.slice(0, 12),
          imageKey: exam.imageKey ?? 'stem',
          aspirantCount: exam.aspirantCount ?? 10000,
          isPublished: exam.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (existingExamIds.has(exam.id)) {
          examBatch.update(examRef, commonFields);
        } else {
          examBatch.set(examRef, {
            id: exam.id,
            ...commonFields,
            createdAt: serverTimestamp(),
          });
        }
      }
      await examBatch.commit();

      // Step 2: Commit test series and tests
      const metaBatch = writeBatch(db);
      for (const s of SEED_TEST_SERIES) {
        const sRef = doc(db, 'testSeries', s.id);
        const commonFields = {
          examId: s.examId,
          title: clampString(s.title, 160),
          description: clampString(s.description, 600),
          price: s.price,
          currency: clampString(s.currency, 8),
          isFree: s.isFree,
          totalTests: s.totalTests,
          highlights: s.highlights.slice(0, 8),
          featured: s.featured,
          isPublished: s.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (existingSeriesIds.has(s.id)) {
          metaBatch.update(sRef, commonFields);
        } else {
          metaBatch.set(sRef, {
            id: s.id,
            ...commonFields,
            createdAt: serverTimestamp(),
          });
        }
      }
      for (const t of SEED_TESTS) {
        const tRef = doc(db, 'tests', t.id);
        const commonFields: Record<string, unknown> = {
          examId: t.examId,
          type: t.type,
          title: clampString(t.title, 180),
          durationMinutes: t.durationMinutes,
          totalMarks: t.totalMarks,
          positiveMarks: t.positiveMarks,
          negativeMarks: t.negativeMarks,
          sections: t.sections.slice(0, 10),
          difficulty: t.difficulty,
          isFree: t.isFree,
          isPopular: t.isPopular,
          isPublished: t.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (t.seriesId) commonFields.seriesId = t.seriesId;
        if (t.subject) commonFields.subject = clampString(t.subject, 100);
        if (typeof t.year === 'number') commonFields.year = t.year;
        if (t.pdfUrl) commonFields.pdfUrl = clampString(t.pdfUrl, 300);
        if (existingTestIds.has(t.id)) {
          metaBatch.update(tRef, commonFields);
        } else {
          metaBatch.set(tRef, {
            id: t.id,
            ...commonFields,
            createdAt: serverTimestamp(),
          });
        }
      }
      await metaBatch.commit();

      // Step 3: Commit question bank in safe chunks (< 400 writes per batch)
      const CHUNK_SIZE = 350;
      for (let i = 0; i < SEED_QUESTIONS.length; i += CHUNK_SIZE) {
        const chunk = SEED_QUESTIONS.slice(i, i + CHUNK_SIZE);
        const qBatch = writeBatch(db);
        for (const q of chunk) {
          const qRef = doc(db, 'questions', q.id);
          const commonFields: Record<string, unknown> = {
            examId: q.examId,
            subject: clampString(q.subject, 100),
            chapter: clampString(q.chapter, 120),
            topic: clampString(q.topic, 120),
            section: clampString(q.section, 100),
            prompt: clampString(q.prompt, 2000),
            options: q.options.map((opt) => clampString(opt, 500)),
            correctIndex: q.correctIndex,
            explanation: clampString(q.explanation, 2500),
            difficulty: q.difficulty,
            isPublished: q.isPublished,
            updatedAt: serverTimestamp(),
          };
          if (q.testId) commonFields.testId = q.testId;
          if (typeof q.year === 'number') commonFields.year = q.year;
          if (q.questionType) {
            commonFields.questionType = q.questionType === 'multi_mcq' ? 'mcq' : q.questionType;
          }
          if (q.numericalAnswer) commonFields.numericalAnswer = clampString(q.numericalAnswer, 40);
          if (existingQuestionIds.has(q.id)) {
            qBatch.update(qRef, commonFields);
          } else {
            qBatch.set(qRef, {
              id: q.id,
              ...commonFields,
              createdAt: serverTimestamp(),
            });
          }
        }
        await qBatch.commit();
      }

      showToast('JEE Main & JEE Advanced catalog synced to Firestore.', 'success');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'catalog/seed');
      showToast('Unable to seed catalog. Please check permissions.', 'error');
    }
  }, [user, isAdmin, dbExams, dbSeries, dbTests, dbQuestions, showToast]);

  // Auto-seed or upgrade once when admin signs in and Firestore is missing new papers or still holds legacy exams
  useEffect(() => {
    const missingBundledPaper = BUNDLED_2025_PYQ_PAPERS.some((paper) => {
      if (sessionDeletedTestIdsRef.current.has(paper.testId)) return false;
      const hasPaper = dbTests.some((t) => t.id === paper.testId);
      const qCount = dbQuestions.filter((q) => q.testId === paper.testId).length;
      return !hasPaper || qCount < paper.questions.length;
    });

    const hasLegacyDummyPyqs =
      dbTests.some((t) => LEGACY_DUMMY_PYQ_TEST_IDS.has(t.id)) ||
      dbQuestions.some((q) => Boolean(q.testId && LEGACY_DUMMY_PYQ_TEST_IDS.has(q.testId)));

    const needsSync =
      dbExams.length === 0 ||
      !dbExams.some((e) => e.id === 'jee-advanced') ||
      dbExams.some((e) => LEGACY_STARTER_EXAM_IDS.has(e.id)) ||
      hasLegacyDummyPyqs ||
      missingBundledPaper;

    if (!catalogLoading && isAdmin && needsSync && !autoSeededRef.current) {
      autoSeededRef.current = true;
      void seedCatalogToFirestore();
    }
  }, [catalogLoading, isAdmin, dbExams, dbTests, dbQuestions, seedCatalogToFirestore]);

  const catalogSeededInDb = dbExams.length > 0;
  const exams = useMemo(
    () =>
      dbExams.length > 0
        ? dbExams.filter((e) => !LEGACY_STARTER_EXAM_IDS.has(e.id))
        : SEED_EXAMS,
    [dbExams]
  );
  const testSeries = useMemo(
    () =>
      dbSeries.length > 0
        ? dbSeries.filter((s) => !LEGACY_STARTER_EXAM_IDS.has(s.examId))
        : SEED_TEST_SERIES,
    [dbSeries]
  );
  const tests = useMemo(() => {
    if (dbTests.length === 0) return SEED_TESTS;
    const seedTestMap = new Map(SEED_TESTS.map((t) => [t.id, t]));
    const base = dbTests
      .filter(
        (t) => !LEGACY_STARTER_EXAM_IDS.has(t.examId) && !LEGACY_DUMMY_PYQ_TEST_IDS.has(t.id)
      )
      .map((t) => {
        const seed = seedTestMap.get(t.id);
        return seed?.markingSummary ? { ...t, markingSummary: seed.markingSummary } : t;
      });
    const additions: ExamTest[] = [];
    for (const paper of BUNDLED_2025_PYQ_PAPERS) {
      if (
        !sessionDeletedTestIdsRef.current.has(paper.testId) &&
        !base.some((t) => t.id === paper.testId)
      ) {
        additions.push(paper.test);
      }
    }
    return additions.length > 0 ? [...additions, ...base] : base;
  }, [dbTests]);
  const questions = useMemo(() => {
    if (dbQuestions.length === 0) return SEED_QUESTIONS;
    const seedQMap = new Map(SEED_QUESTIONS.map((q) => [q.id, q]));
    const base = dbQuestions
      .filter(
        (q) =>
          !LEGACY_STARTER_EXAM_IDS.has(q.examId) &&
          !(q.testId && LEGACY_DUMMY_PYQ_TEST_IDS.has(q.testId))
      )
      .map((q) => {
        const seed = seedQMap.get(q.id);
        if (!seed) return q;
        return {
          ...q,
          questionType: seed.questionType ?? q.questionType,
          questionFormatLabel: seed.questionFormatLabel,
          positiveMarks: seed.positiveMarks,
          negativeMarks: seed.negativeMarks,
          imageUrl: seed.imageUrl,
          matchTable: seed.matchTable,
          dataTable: seed.dataTable,
          optionImages: seed.optionImages,
          correctIndices: seed.correctIndices,
          acceptedIndices: seed.acceptedIndices,
          acceptedMultiIndices: seed.acceptedMultiIndices,
          numericalRange: seed.numericalRange,
          numericalRanges: seed.numericalRanges,
          isDropped: seed.isDropped,
        };
      });
    const existingIds = new Set(base.map((q) => q.id));
    const additions: Question[] = [];
    for (const paper of BUNDLED_2025_PYQ_PAPERS) {
      if (!sessionDeletedTestIdsRef.current.has(paper.testId)) {
        for (const q of paper.questions) {
          if (!existingIds.has(q.id)) additions.push(q);
        }
      }
    }
    return additions.length > 0 ? [...base, ...additions] : base;
  }, [dbQuestions]);

  const attempts = useMemo(() => {
    const merged = user ? dbAttempts : localAttempts;
    return [...merged].sort((a, b) => {
      const aTime =
        typeof a.updatedAt === 'object' && a.updatedAt !== null && 'seconds' in a.updatedAt
          ? (a.updatedAt as { seconds: number }).seconds
          : new Date(String(a.updatedAt || 0)).getTime() / 1000;
      const bTime =
        typeof b.updatedAt === 'object' && b.updatedAt !== null && 'seconds' in b.updatedAt
          ? (b.updatedAt as { seconds: number }).seconds
          : new Date(String(b.updatedAt || 0)).getTime() / 1000;
      return bTime - aTime;
    });
  }, [user, dbAttempts, localAttempts]);

  const savedTests = user ? dbSavedTests : localSavedTests;
  const payments = user ? dbPayments : localPayments;

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Signed in successfully.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled.';
      if (!msg.includes('popup-closed-by-user')) {
        showToast('Unable to complete Google sign-in.', 'error');
      }
    }
  }, [showToast]);

  const signOut = useCallback(async () => {
    try {
      await firebaseSignOut(auth);
      showToast('Signed out.', 'info');
      if (route.view === 'admin') {
        navigate({ view: 'home' });
      }
    } catch {
      showToast('Failed to sign out.', 'error');
    }
  }, [navigate, route.view, showToast]);

  const isTestSaved = useCallback(
    (testId: string) => savedTests.some((s) => s.testId === testId),
    [savedTests]
  );

  const isSeriesEnrolled = useCallback(
    (seriesId: string) =>
      payments.some((p) => p.seriesId === seriesId && p.status === 'completed'),
    [payments]
  );

  const toggleSaveTest = useCallback(
    async (test: ExamTest) => {
      const existingSave = savedTests.find((s) => s.testId === test.id);
      if (!user) {
        if (existingSave) {
          setLocalSavedTests((prev) => prev.filter((s) => s.testId !== test.id));
          showToast('Removed from saved tests.', 'info');
        } else {
          setLocalSavedTests((prev) => [
            {
              id: `local-save-${test.id}`,
              userId: 'guest',
              testId: test.id,
              examId: test.examId,
              testTitle: test.title,
              createdAt: new Date().toISOString(),
            },
            ...prev,
          ]);
          showToast('Test saved for this session. Sign in to sync across devices.', 'success');
        }
        return;
      }

      const saveDocId = sanitizeId(`${user.uid}_${test.id}`, 'save');
      const saveRef = doc(db, 'savedTests', saveDocId);
      try {
        if (existingSave) {
          await deleteDoc(doc(db, 'savedTests', existingSave.id));
          showToast('Removed from saved tests.', 'info');
        } else {
          await setDoc(saveRef, {
            userId: user.uid,
            testId: test.id,
            examId: test.examId,
            testTitle: clampString(test.title, 180),
            createdAt: serverTimestamp(),
          });
          showToast('Saved to your Student Dashboard.', 'success');
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `savedTests/${saveDocId}`);
        showToast('Could not update saved test.', 'error');
      }
    },
    [savedTests, user, showToast]
  );

  const enrollInSeries = useCallback(
    async (series: TestSeries, paymentMethod = 'UPI') => {
      if (isSeriesEnrolled(series.id)) {
        showToast('You are already enrolled in this test series.', 'info');
        return;
      }

      if (!user) {
        const localRecord: PaymentRecord = {
          id: `local-pay-${Date.now()}`,
          userId: 'guest',
          userName: 'Guest Student',
          userEmail: 'guest@famral.practice',
          seriesId: series.id,
          seriesTitle: series.title,
          examId: series.examId,
          amount: series.isFree ? 0 : series.price,
          currency: series.currency,
          status: 'completed',
          paymentMethod: series.isFree ? 'Free Access' : paymentMethod,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setLocalPayments((prev) => [localRecord, ...prev]);
        showToast(
          series.isFree
            ? 'Enrolled in free series! Sign in to save enrollment permanently.'
            : 'Demo checkout unlocked for this session. Sign in to persist purchases.',
          'success'
        );
        return;
      }

      const paymentId = sanitizeId(`pay_${user.uid.slice(0, 8)}_${series.id}_${Date.now()}`, 'pay');
      try {
        await setDoc(doc(db, 'payments', paymentId), {
          userId: user.uid,
          userName: clampString(user.displayName || 'Student', 120),
          userEmail: clampString(user.email || 'student@famral.practice', 200),
          seriesId: series.id,
          seriesTitle: clampString(series.title, 160),
          examId: series.examId,
          amount: series.isFree ? 0 : series.price,
          currency: clampString(series.currency, 8),
          status: 'completed',
          paymentMethod: clampString(series.isFree ? 'Free Access' : paymentMethod, 40),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast(`Enrolled in ${series.title}.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `payments/${paymentId}`);
        showToast('Enrollment failed. Please try again.', 'error');
      }
    },
    [isSeriesEnrolled, user, showToast]
  );

  const saveOrUpdateAttempt = useCallback(
    async (attempt: TestAttempt, isNew: boolean): Promise<TestAttempt> => {
      if (!user) {
        const localAttempt: TestAttempt = {
          ...attempt,
          id: attempt.id || `local-att-${Date.now()}`,
          userId: 'guest',
          createdAt: attempt.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setLocalAttempts((prev) => {
          const exists = prev.some((a) => a.id === localAttempt.id);
          if (exists) {
            return prev.map((a) => (a.id === localAttempt.id ? localAttempt : a));
          }
          return [localAttempt, ...prev];
        });
        return localAttempt;
      }

      const attemptId = sanitizeId(
        attempt.id || `att_${user.uid.slice(0, 8)}_${Date.now()}`,
        'att'
      );
      const ref = doc(db, 'attempts', attemptId);
      const sanitizedAnswers: Record<string, number | string> = {};
      Object.entries(attempt.answers).forEach(([k, v]) => {
        if (typeof v === 'number' && v >= 0 && v <= 3) sanitizedAnswers[k] = v;
        else if (typeof v === 'string' && v.trim().length > 0) {
          sanitizedAnswers[k] = clampString(v.trim(), 40);
        }
      });
      const sanitizedTimes: Record<string, number> = {};
      Object.entries(attempt.questionTimes).forEach(([k, v]) => {
        if (typeof v === 'number' && v >= 0) sanitizedTimes[k] = Math.round(v);
      });

      try {
        if (isNew) {
          await setDoc(ref, {
            userId: user.uid,
            testId: attempt.testId,
            examId: attempt.examId,
            testTitle: clampString(attempt.testTitle, 180),
            testType: attempt.testType,
            status: attempt.status,
            answers: sanitizedAnswers,
            markedIds: attempt.markedIds.slice(0, 250),
            questionTimes: sanitizedTimes,
            elapsedSeconds: Math.max(0, Math.round(attempt.elapsedSeconds)),
            score: Number(attempt.score.toFixed(2)),
            maxScore: Math.max(1, attempt.maxScore),
            correctCount: Math.max(0, Math.round(attempt.correctCount)),
            incorrectCount: Math.max(0, Math.round(attempt.incorrectCount)),
            unansweredCount: Math.max(0, Math.round(attempt.unansweredCount)),
            accuracy: Math.min(100, Math.max(0, Number(attempt.accuracy.toFixed(1)))),
            percentile: Math.min(100, Math.max(0, Number(attempt.percentile.toFixed(1)))),
            rank: Math.max(1, Math.round(attempt.rank)),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(ref, {
            status: attempt.status,
            answers: sanitizedAnswers,
            markedIds: attempt.markedIds.slice(0, 250),
            questionTimes: sanitizedTimes,
            elapsedSeconds: Math.max(0, Math.round(attempt.elapsedSeconds)),
            score: Number(attempt.score.toFixed(2)),
            maxScore: Math.max(1, attempt.maxScore),
            correctCount: Math.max(0, Math.round(attempt.correctCount)),
            incorrectCount: Math.max(0, Math.round(attempt.incorrectCount)),
            unansweredCount: Math.max(0, Math.round(attempt.unansweredCount)),
            accuracy: Math.min(100, Math.max(0, Number(attempt.accuracy.toFixed(1)))),
            percentile: Math.min(100, Math.max(0, Number(attempt.percentile.toFixed(1)))),
            rank: Math.max(1, Math.round(attempt.rank)),
            updatedAt: serverTimestamp(),
          });
        }
        return { ...attempt, id: attemptId, userId: user.uid };
      } catch (err) {
        handleFirestoreError(
          err,
          isNew ? OperationType.CREATE : OperationType.UPDATE,
          `attempts/${attemptId}`
        );
        throw err;
      }
    },
    [user]
  );

  const updateTargetExam = useCallback(
    async (examId: string) => {
      if (!user) return;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          targetExamId: sanitizeId(examId, 'exam'),
          updatedAt: serverTimestamp(),
        });
        showToast('Target exam updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        showToast('Could not update target exam.', 'error');
      }
    },
    [user, showToast]
  );

  // ================= ADMIN CRUD =================
  const upsertExam = useCallback(
    async (exam: Omit<Exam, 'createdAt' | 'updatedAt'>, isEdit: boolean) => {
      const id = sanitizeId(exam.id || exam.shortName, 'exam');
      const ref = doc(db, 'exams', id);
      try {
        if (isEdit) {
          await updateDoc(ref, {
            name: clampString(exam.name, 120),
            shortName: clampString(exam.shortName, 40),
            category: clampString(exam.category, 80),
            description: clampString(exam.description, 600),
            subjects: exam.subjects.slice(0, 12).map((s) => clampString(s, 80)),
            imageKey: exam.imageKey ?? 'stem',
            aspirantCount: Math.max(0, Number(exam.aspirantCount || 0)),
            isPublished: exam.isPublished,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            id,
            name: clampString(exam.name, 120),
            shortName: clampString(exam.shortName, 40),
            category: clampString(exam.category, 80),
            description: clampString(exam.description, 600),
            subjects: exam.subjects.slice(0, 12).map((s) => clampString(s, 80)),
            imageKey: exam.imageKey ?? 'stem',
            aspirantCount: Math.max(0, Number(exam.aspirantCount || 0)),
            isPublished: exam.isPublished,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        showToast(isEdit ? 'Exam updated.' : 'Exam created.', 'success');
      } catch (err) {
        handleFirestoreError(err, isEdit ? OperationType.UPDATE : OperationType.CREATE, `exams/${id}`);
        showToast('Failed to save exam.', 'error');
      }
    },
    [showToast]
  );

  const deleteExam = useCallback(
    async (examId: string) => {
      try {
        await deleteDoc(doc(db, 'exams', examId));
        showToast('Exam deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `exams/${examId}`);
        showToast('Failed to delete exam.', 'error');
      }
    },
    [showToast]
  );

  const upsertTestSeries = useCallback(
    async (series: Omit<TestSeries, 'createdAt' | 'updatedAt'>, isEdit: boolean) => {
      const id = sanitizeId(series.id || series.title, 'series');
      const ref = doc(db, 'testSeries', id);
      try {
        const common = {
          examId: sanitizeId(series.examId, 'exam'),
          title: clampString(series.title, 160),
          description: clampString(series.description, 600),
          price: series.isFree ? 0 : Math.max(0, Number(series.price || 0)),
          currency: clampString(series.currency || 'INR', 8),
          isFree: series.isFree,
          totalTests: Math.max(1, Math.min(500, Math.round(series.totalTests))),
          highlights: (series.highlights.length > 0
            ? series.highlights
            : ['Timed exam-pattern mocks']
          )
            .slice(0, 8)
            .map((h) => clampString(h, 160)),
          featured: series.featured,
          isPublished: series.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (isEdit) {
          await updateDoc(ref, common);
        } else {
          await setDoc(ref, { id, ...common, createdAt: serverTimestamp() });
        }
        showToast(isEdit ? 'Test series updated.' : 'Test series created.', 'success');
      } catch (err) {
        handleFirestoreError(
          err,
          isEdit ? OperationType.UPDATE : OperationType.CREATE,
          `testSeries/${id}`
        );
        showToast('Failed to save test series.', 'error');
      }
    },
    [showToast]
  );

  const deleteTestSeries = useCallback(
    async (seriesId: string) => {
      try {
        await deleteDoc(doc(db, 'testSeries', seriesId));
        showToast('Test series deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `testSeries/${seriesId}`);
        showToast('Failed to delete test series.', 'error');
      }
    },
    [showToast]
  );

  const upsertTest = useCallback(
    async (test: Omit<ExamTest, 'createdAt' | 'updatedAt'>, isEdit: boolean) => {
      const id = sanitizeId(test.id || test.title, 'test');
      const ref = doc(db, 'tests', id);
      try {
        const payload: Record<string, unknown> = {
          examId: sanitizeId(test.examId, 'exam'),
          type: test.type,
          title: clampString(test.title, 180),
          durationMinutes: Math.max(5, Math.min(360, Math.round(test.durationMinutes))),
          totalMarks: Math.max(1, Math.min(2000, Number(test.totalMarks))),
          positiveMarks: Math.max(0, Math.min(20, Number(test.positiveMarks))),
          negativeMarks: Math.max(0, Math.min(20, Number(test.negativeMarks))),
          sections: (test.sections.length > 0 ? test.sections : ['General'])
            .slice(0, 10)
            .map((s) => clampString(s, 80)),
          difficulty: test.difficulty,
          isFree: test.isFree,
          isPopular: test.isPopular,
          isPublished: test.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (test.seriesId) payload.seriesId = clampString(test.seriesId, 128);
        if (test.subject) payload.subject = clampString(test.subject, 100);
        if (typeof test.year === 'number' && test.year >= 1990) payload.year = test.year;
        if (test.pdfUrl) payload.pdfUrl = clampString(test.pdfUrl, 300);

        if (isEdit) {
          await updateDoc(ref, payload);
        } else {
          await setDoc(ref, { id, ...payload, createdAt: serverTimestamp() });
        }
        showToast(isEdit ? 'Test paper updated.' : 'Test paper created.', 'success');
      } catch (err) {
        handleFirestoreError(
          err,
          isEdit ? OperationType.UPDATE : OperationType.CREATE,
          `tests/${id}`
        );
        showToast('Failed to save test paper.', 'error');
      }
    },
    [showToast]
  );

  const deleteTest = useCallback(
    async (testId: string) => {
      try {
        sessionDeletedTestIdsRef.current.add(testId);
        await deleteDoc(doc(db, 'tests', testId));
        showToast('Test paper deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `tests/${testId}`);
        showToast('Failed to delete test paper.', 'error');
      }
    },
    [showToast]
  );

  const upsertQuestion = useCallback(
    async (question: Omit<Question, 'createdAt' | 'updatedAt'>, isEdit: boolean) => {
      const id = sanitizeId(question.id || `q-${Date.now()}`, 'q');
      const ref = doc(db, 'questions', id);
      try {
        const payload: Record<string, unknown> = {
          examId: sanitizeId(question.examId, 'exam'),
          subject: clampString(question.subject, 100),
          chapter: clampString(question.chapter, 120),
          topic: clampString(question.topic, 120),
          section: clampString(question.section || question.subject, 100),
          prompt: clampString(question.prompt, 2000),
          options: question.options.map((o) => clampString(o || 'Option', 500)),
          correctIndex: Math.min(3, Math.max(0, Math.round(question.correctIndex))),
          explanation: clampString(question.explanation, 2500),
          difficulty: question.difficulty,
          isPublished: question.isPublished,
          updatedAt: serverTimestamp(),
        };
        if (question.testId) payload.testId = clampString(question.testId, 128);
        if (typeof question.year === 'number' && question.year >= 1990) payload.year = question.year;
        if (question.questionType) {
          payload.questionType =
            question.questionType === 'multi_mcq' ? 'mcq' : question.questionType;
        }
        if (question.numericalAnswer) {
          payload.numericalAnswer = clampString(question.numericalAnswer, 40);
        }

        if (isEdit) {
          await updateDoc(ref, payload);
        } else {
          await setDoc(ref, { id, ...payload, createdAt: serverTimestamp() });
        }
        showToast(isEdit ? 'Question updated.' : 'Question added to bank.', 'success');
      } catch (err) {
        handleFirestoreError(
          err,
          isEdit ? OperationType.UPDATE : OperationType.CREATE,
          `questions/${id}`
        );
        showToast('Failed to save question.', 'error');
      }
    },
    [showToast]
  );

  const deleteQuestion = useCallback(
    async (questionId: string) => {
      try {
        await deleteDoc(doc(db, 'questions', questionId));
        showToast('Question deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `questions/${questionId}`);
        showToast('Failed to delete question.', 'error');
      }
    },
    [showToast]
  );

  const updateUserAdminFields = useCallback(
    async (uid: string, role: UserRole, status: UserStatus) => {
      try {
        await updateDoc(doc(db, 'users', uid), {
          role,
          status,
          updatedAt: serverTimestamp(),
        });
        showToast('User permissions updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
        showToast('Failed to update user.', 'error');
      }
    },
    [showToast]
  );

  const updatePaymentStatus = useCallback(
    async (paymentId: string, status: PaymentStatus) => {
      try {
        await updateDoc(doc(db, 'payments', paymentId), {
          status,
          updatedAt: serverTimestamp(),
        });
        showToast(`Payment marked as ${status}.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `payments/${paymentId}`);
        showToast('Failed to update payment status.', 'error');
      }
    },
    [showToast]
  );

  const value: AppContextValue = {
    route,
    navigate,
    theme,
    toggleTheme,
    authReady,
    user,
    profile,
    isAdmin,
    isBootstrapAdmin,
    signInWithGoogle,
    signOut,
    catalogLoading,
    catalogSeededInDb,
    exams,
    testSeries,
    tests,
    questions,
    attempts,
    savedTests,
    payments,
    adminUsers,
    adminPayments,
    adminAttempts,
    isTestSaved,
    isSeriesEnrolled,
    toggleSaveTest,
    enrollInSeries,
    saveOrUpdateAttempt,
    updateTargetExam,
    seedCatalogToFirestore,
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
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
