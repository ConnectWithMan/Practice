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
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  getOneYearFrom,
  getPaymentExpiryDate,
  isPaymentActive,
} from '../utils/access';
import { trackAnalyticsEvent } from '../utils/analytics';
import {
  COUPON_RULES,
  couponToRule,
  type CouponRule,
  isCouponExpired,
  normalizeCouponCode,
} from '../utils/coupons';
import { sanitizeSafeUrl } from '../utils/url';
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
  BITSAT_QUESTIONS,
  BITSAT_TESTS,
  BUNDLED_2025_PYQ_PAPERS,
  COMBO_SERIES_ID,
  FREE_SAMPLE_TEST_IDS,
  getSeriesCoveredExamIds,
  JEE_ADV_FULL_MOCK_TESTS,
  JEE_ADV_SUBJECT_MOCK_TESTS,
  JEE_MAIN_FULL_MOCK_TESTS,
  JEE_MAIN_SUBJECT_MOCK_TESTS,
  LEGACY_DUMMY_PYQ_TEST_IDS,
  LEGACY_FREE_SERIES_IDS,
  LEGACY_STARTER_EXAM_IDS,
  SEED_EXAMS,
  SEED_QUESTIONS,
  SEED_TESTS,
  SEED_TEST_SERIES,
} from '../data/seedCatalog';
import type {
  AdminSection,
  AppRoute,
  Coupon,
  CustomQuiz,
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
  customQuizzes: CustomQuiz[];
  customQuizzesLoaded: boolean;
  customQuizzesError: string | null;
  savedTests: SavedTest[];
  payments: PaymentRecord[];
  adminUsers: UserProfile[];
  adminPayments: PaymentRecord[];
  adminAttempts: TestAttempt[];
  coupons: CouponRule[];
  adminCoupons: Coupon[];
  couponsSeededInDb: boolean;
  isTestSaved: (testId: string) => boolean;
  isSeriesEnrolled: (seriesId: string) => boolean;
  getSeriesAccessExpiry: (seriesId: string) => Date | null;
  getSeriesForTest: (test: ExamTest) => TestSeries | undefined;
  getSeriesForExam: (examId: string) => TestSeries | undefined;
  hasTestAccess: (test: ExamTest) => boolean;
  hasQuestionAccess: (question: Question) => boolean;
  completedChapterIds: string[];
  bookmarkedFormulaKeys: string[];
  isChapterCompleted: (noteId: string) => boolean;
  isFormulaBookmarked: (bookmarkKey: string) => boolean;
  toggleChapterCompleted: (noteId: string) => Promise<void>;
  toggleFormulaBookmark: (bookmarkKey: string) => Promise<void>;
  toggleSaveTest: (test: ExamTest) => Promise<void>;
  enrollInSeries: (
    series: TestSeries,
    paymentMethod?: string,
    razorpayMeta?: {
      razorpayOrderId?: string;
      razorpayPaymentId?: string;
      amount?: number;
      couponCode?: string;
      discountAmount?: number;
      expiresAt?: string;
    }
  ) => Promise<void>;
  saveOrUpdateAttempt: (attempt: TestAttempt, isNew: boolean) => Promise<TestAttempt>;
  createCustomQuiz: (input: {
    title: string;
    examId: string;
    subject: string;
    chapter: string;
    topic: string;
    difficulty: 'All' | Question['difficulty'];
    questionIds: string[];
    durationMinutes: number;
    maxScore: number;
  }) => Promise<CustomQuiz | null>;
  updateCustomQuiz: (
    quizId: string,
    updates: Pick<
      CustomQuiz,
      | 'status'
      | 'answers'
      | 'markedIds'
      | 'questionTimes'
      | 'elapsedSeconds'
      | 'score'
      | 'maxScore'
      | 'correctCount'
      | 'incorrectCount'
      | 'unansweredCount'
      | 'accuracy'
    >
  ) => Promise<void>;
  deleteCustomQuiz: (quizId: string) => Promise<void>;
  fetchCustomQuizById: (
    quizId: string
  ) => Promise<{ quiz: CustomQuiz | null; error: string | null }>;
  updateTargetExam: (examId: string) => Promise<void>;
  updateUserProfile: (updates: {
    displayName: string;
    targetExamId: string;
    phoneNumber?: string;
  }) => Promise<void>;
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
  upsertCoupon: (
    input: {
      code: string;
      type: 'flat' | 'percent';
      value: number;
      minPrice?: number | null;
      maxDiscount?: number | null;
      allowedSeriesIds: string[];
      description?: string;
      expiresAt?: Date | null;
      isActive: boolean;
      showInCheckout: boolean;
    },
    isEdit: boolean
  ) => Promise<boolean>;
  toggleCouponActive: (coupon: Coupon) => Promise<void>;
  deleteCoupon: (couponId: string) => Promise<void>;
  seedDefaultCoupons: () => Promise<void>;
  updateUserAdminFields: (uid: string, role: UserRole, status: UserStatus) => Promise<void>;
  updateUserAdminProfile: (
    uid: string,
    updates: { displayName: string; role: UserRole; status: UserStatus; targetExamId?: string },
    targetEmail?: string
  ) => Promise<void>;
  deleteUserProfile: (uid: string) => Promise<void>;
  createAdminPurchase: (input: {
    targetUser: UserProfile;
    series: TestSeries;
    amount: number;
    paymentMethod: string;
    expiresAt: Date;
  }) => Promise<void>;
  updateAdminPurchase: (
    paymentId: string,
    updates: {
      series: TestSeries;
      amount: number;
      status: PaymentStatus;
      paymentMethod: string;
      expiresAt: Date;
    }
  ) => Promise<void>;
  deleteAdminPurchase: (paymentId: string) => Promise<void>;
  updatePaymentStatus: (paymentId: string, status: PaymentStatus) => Promise<void>;
  toast: ToastNotice | null;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
  packageModal: { open: boolean; series?: TestSeries | null; test?: ExamTest | null };
  openPackageModal: (options?: { series?: TestSeries | null; test?: ExamTest | null }) => void;
  closePackageModal: () => void;
  signInModal: { open: boolean; reason: string };
  requireAuth: (reason?: string) => boolean;
  closeSignInModal: () => void;
  quizBuilderModal: {
    open: boolean;
    examId?: string;
    subject?: string;
    chapter?: string;
    topic?: string;
  };
  openQuizBuilder: (defaults?: {
    examId?: string;
    subject?: string;
    chapter?: string;
    topic?: string;
  }) => void;
  closeQuizBuilder: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function normalizeNoteSubject(
  raw?: string
): 'Physics' | 'Chemistry' | 'Mathematics' | undefined {
  if (!raw) return undefined;
  const lower = decodeURIComponent(raw).toLowerCase();
  if (lower === 'physics') return 'Physics';
  if (lower === 'chemistry') return 'Chemistry';
  if (lower === 'mathematics' || lower === 'maths' || lower === 'math') return 'Mathematics';
  return undefined;
}

function safeDecodeSegment(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function parsePathToRoute(input: string): AppRoute {
  const withoutHash = input.replace(/^#/, '');
  const qIdx = withoutHash.indexOf('?');
  const rawPath = qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash;
  const rawQuery = qIdx >= 0 ? withoutHash.slice(qIdx + 1) : '';
  const searchParams = new URLSearchParams(rawQuery);
  const clean = rawPath.replace(/^\/+/, '').replace(/\/+$/, '').trim();
  if (!clean) {
    const homeTab = searchParams.get('tab');
    if (homeTab === 'history') {
      return { view: 'performance', tab: 'history' };
    }
    if (homeTab === 'enrolled') {
      return { view: 'account', tab: 'purchases' };
    }
    if (homeTab === 'saved' || homeTab === 'overview') {
      return { view: 'home', tab: homeTab };
    }
    return { view: 'home' };
  }
  const parts = clean.split('/').filter(Boolean);
  const head = parts[0];
  if ((head === 'exams' || head === 'exam') && parts[1]) {
    const tab = parts[2] as 'mocks' | 'series' | 'pyqs' | 'practice' | undefined;
    return { view: 'exam-detail', examId: safeDecodeSegment(parts[1]), tab };
  }
  if (head === 'exams') return { view: 'exams' };
  if (head === 'mock-tests') {
    return { view: 'mock-tests', examId: parts[1] ? safeDecodeSegment(parts[1]) : undefined };
  }
  if (head === 'test-series') return { view: 'test-series' };
  if (head === 'pyqs') return { view: 'pyqs' };
  if (head === 'practice') {
    return { view: 'practice', examId: parts[1] ? safeDecodeSegment(parts[1]) : undefined };
  }
  if (head === 'notes') {
    const seg1 = parts[1] ? safeDecodeSegment(parts[1]) : undefined;
    const seg2 = parts[2] ? safeDecodeSegment(parts[2]) : undefined;
    const subject = normalizeNoteSubject(seg1);
    if (subject && !seg2) {
      return { view: 'notes', subject };
    }
    return {
      view: 'notes',
      subject,
      slug: seg2 || (subject ? undefined : seg1),
    };
  }
  if (head === 'quizzes' || head === 'quiz') {
    if (parts[1]) return { view: 'custom-quiz', quizId: safeDecodeSegment(parts[1]) };
    return { view: 'quizzes' };
  }
  if (head === 'test' && parts[1]) {
    return {
      view: 'test-runner',
      testId: safeDecodeSegment(parts[1]),
      resumeAttemptId: parts[2] ? safeDecodeSegment(parts[2]) : undefined,
    };
  }
  if (head === 'paper' && parts[1]) {
    return { view: 'mock-paper', testId: safeDecodeSegment(parts[1]) };
  }
  if (head === 'results' && parts[1]) {
    return { view: 'results', attemptId: safeDecodeSegment(parts[1]) };
  }
  if (head === 'performance') {
    const perfTab = parts[1];
    return {
      view: 'performance',
      tab:
        perfTab === 'mistakes' || perfTab === 'history'
          ? perfTab
          : 'analysis',
    };
  }
  if (head === 'dashboard') {
    const dashTab = parts[1];
    if (dashTab === 'analysis' || dashTab === 'mistakes' || dashTab === 'history') {
      return { view: 'performance', tab: dashTab };
    }
    if (dashTab === 'enrolled') {
      return { view: 'account', tab: 'purchases' };
    }
    if (dashTab === 'saved' || dashTab === 'overview') {
      return { view: 'home', tab: dashTab };
    }
    return { view: 'home' };
  }
  if (head === 'account') {
    return {
      view: 'account',
      tab: parts[1] === 'purchases' ? 'purchases' : 'profile',
    };
  }
  if (head === 'admin') {
    return {
      view: 'admin',
      section: parts[1] ? (safeDecodeSegment(parts[1]) as AdminSection) : undefined,
    };
  }
  return { view: 'home' };
}

function getInitialRoute(): AppRoute {
  if (window.location.hash && window.location.hash !== '#' && window.location.hash !== '#/') {
    return parsePathToRoute(window.location.hash);
  }
  const pathname = window.location.pathname.replace(/\/+$/, '');
  if ((pathname && pathname !== '/') || window.location.search) {
    return parsePathToRoute(`${pathname}${window.location.search}`);
  }
  return { view: 'home' };
}

export function serializeRouteToPath(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return route.tab && route.tab !== 'overview' ? `/?tab=${route.tab}` : '/';
    case 'exams':
      return '/exams';
    case 'exam-detail':
      return route.tab
        ? `/exams/${encodeURIComponent(route.examId)}/${route.tab}`
        : `/exams/${encodeURIComponent(route.examId)}`;
    case 'mock-tests':
      return route.examId ? `/mock-tests/${encodeURIComponent(route.examId)}` : '/mock-tests';
    case 'test-series':
      return '/test-series';
    case 'pyqs':
      return '/pyqs';
    case 'practice':
      return route.examId ? `/practice/${encodeURIComponent(route.examId)}` : '/practice';
    case 'notes':
      if (route.slug) return `/notes/${encodeURIComponent(route.slug)}`;
      if (route.subject) return `/notes/${encodeURIComponent(route.subject.toLowerCase())}`;
      return '/notes';
    case 'quizzes':
      return '/quizzes';
    case 'custom-quiz':
      return `/quiz/${encodeURIComponent(route.quizId)}`;
    case 'test-runner':
      return route.resumeAttemptId
        ? `/test/${encodeURIComponent(route.testId)}/${encodeURIComponent(route.resumeAttemptId)}`
        : `/test/${encodeURIComponent(route.testId)}`;
    case 'mock-paper':
      return `/paper/${encodeURIComponent(route.testId)}`;
    case 'results':
      return `/results/${encodeURIComponent(route.attemptId)}`;
    case 'performance':
      return route.tab === 'mistakes'
        ? '/performance/mistakes'
        : route.tab === 'history'
        ? '/performance/history'
        : '/performance';
    case 'account':
      return route.tab === 'purchases' ? '/account/purchases' : '/account';
    case 'admin':
      return route.section ? `/admin/${encodeURIComponent(route.section)}` : '/admin';
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => getInitialRoute());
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
  const [dbCustomQuizzes, setDbCustomQuizzes] = useState<CustomQuiz[]>([]);
  const [pendingCustomQuizzes, setPendingCustomQuizzes] = useState<Record<string, CustomQuiz>>({});
  const [customQuizzesLoaded, setCustomQuizzesLoaded] = useState<boolean>(false);
  const [customQuizzesError, setCustomQuizzesError] = useState<string | null>(null);
  const [dbSavedTests, setDbSavedTests] = useState<SavedTest[]>([]);
  const [dbPayments, setDbPayments] = useState<PaymentRecord[]>([]);

  const [dbNoteProgress, setDbNoteProgress] = useState<{
    completedChapterIds: string[];
    bookmarkedFormulaKeys: string[];
  } | null>(null);
  const noteProgressDocExistsRef = useRef<boolean>(false);

  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminPayments, setAdminPayments] = useState<PaymentRecord[]>([]);
  const [adminAttempts, setAdminAttempts] = useState<TestAttempt[]>([]);
  const [dbCoupons, setDbCoupons] = useState<Coupon[]>([]);
  const couponsTouchedRef = useRef(false);

  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [packageModal, setPackageModal] = useState<{
    open: boolean;
    series?: TestSeries | null;
    test?: ExamTest | null;
  }>({ open: false });
  const [signInModal, setSignInModal] = useState<{ open: boolean; reason: string }>({
    open: false,
    reason: '',
  });
  const [quizBuilderModal, setQuizBuilderModal] = useState<{
    open: boolean;
    examId?: string;
    subject?: string;
    chapter?: string;
    topic?: string;
  }>({ open: false });
  const [catalogVersion, setCatalogVersion] = useState(0);
  const sessionDeletedTestIdsRef = useRef<Set<string>>(new Set());
  const sessionDeletedSeriesIdsRef = useRef<Set<string>>(new Set());
  const refreshCatalog = useCallback(() => setCatalogVersion((v) => v + 1), []);

  const openPackageModal = useCallback(
    (options?: { series?: TestSeries | null; test?: ExamTest | null }) => {
      trackAnalyticsEvent('view_promotion', {
        promotion_id: options?.series?.id || 'package_modal',
        promotion_name: options?.series?.title || 'Test Series Packages',
        item_id: options?.test?.id || options?.series?.id,
      });
      setPackageModal({
        open: true,
        series: options?.series ?? null,
        test: options?.test ?? null,
      });
    },
    []
  );

  const closePackageModal = useCallback(() => {
    setPackageModal({ open: false, series: null, test: null });
  }, []);

  const closeSignInModal = useCallback(() => {
    setSignInModal({ open: false, reason: '' });
  }, []);

  const closeQuizBuilder = useCallback(() => {
    setQuizBuilderModal({ open: false });
  }, []);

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

  // Clean pathname navigation sync (with automatic legacy #/ URL upgrade)
  useEffect(() => {
    const syncLegacyHash = () => {
      const hash = window.location.hash;
      if (!hash) return false;
      const isHashRoute = hash === '#' || hash.startsWith('#/');
      if (!isHashRoute) return false;
      const nextRoute = parsePathToRoute(hash);
      const cleanPath = serializeRouteToPath(nextRoute);
      try {
        window.history.replaceState(null, '', `${cleanPath}${window.location.search}`);
      } catch {
        // ignore history API errors in restricted environments
      }
      setRoute(nextRoute);
      return true;
    };

    syncLegacyHash();

    const onPopState = () => {
      if (!syncLegacyHash()) {
        setRoute(parsePathToRoute(`${window.location.pathname}${window.location.search}`));
      }
      setPackageModal({ open: false, series: null, test: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const onHashChange = () => {
      if (syncLegacyHash()) {
        setPackageModal({ open: false, series: null, test: null });
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    setPackageModal({ open: false, series: null, test: null });
    const nextPath = serializeRouteToPath(next);
    const currentPath = `${(window.location.pathname || '/').replace(/\/+$/, '') || '/'}${window.location.search}`;
    if (currentPath !== nextPath || window.location.hash) {
      try {
        window.history.pushState(null, '', nextPath);
      } catch {
        // ignore history API errors in restricted environments
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isBootstrapAdmin = Boolean(
    user && user.emailVerified && user.email === BOOTSTRAP_ADMIN_EMAIL
  );
  const isAdmin = isBootstrapAdmin || isAdminDoc;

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
            photoURL: clampString(sanitizeSafeUrl(firebaseUser.photoURL), 500),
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

  const userUid = user?.uid ?? null;

  // Subscribe to current user profile updates
  useEffect(() => {
    if (!authReady || !userUid) return;
    const unsub = onSnapshot(
      doc(db, 'users', userUid),
      (snap) => {
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${userUid}`)
    );
    return () => unsub();
  }, [authReady, userUid]);

  // Fetch public catalog once auth resolves (and on admin mutations) with bounded reads
  useEffect(() => {
    if (!authReady) return;
    let active = true;

    const examsQuery = isBootstrapAdmin
      ? query(collection(db, 'exams'), limit(100))
      : query(collection(db, 'exams'), where('isPublished', '==', true), limit(100));
    const seriesQuery = isBootstrapAdmin
      ? query(collection(db, 'testSeries'), limit(200))
      : query(collection(db, 'testSeries'), where('isPublished', '==', true), limit(200));
    const testsQuery = isBootstrapAdmin
      ? query(collection(db, 'tests'), limit(300))
      : query(collection(db, 'tests'), where('isPublished', '==', true), limit(300));
    const questionsQuery = isBootstrapAdmin
      ? query(collection(db, 'questions'), limit(1000))
      : query(collection(db, 'questions'), where('isPublished', '==', true), limit(1000));
    const couponsQuery = isBootstrapAdmin
      ? query(collection(db, 'coupons'), limit(50))
      : query(collection(db, 'coupons'), where('isActive', '==', true), limit(50));

    async function loadCatalog() {
      try {
        const [examsSnap, seriesSnap, testsSnap, questionsSnap, couponsSnap] = await Promise.all([
          getDocs(examsQuery).catch((err) => {
            handleFirestoreError(err, OperationType.LIST, 'exams');
            return null;
          }),
          getDocs(seriesQuery).catch((err) => {
            handleFirestoreError(err, OperationType.LIST, 'testSeries');
            return null;
          }),
          getDocs(testsQuery).catch((err) => {
            handleFirestoreError(err, OperationType.LIST, 'tests');
            return null;
          }),
          getDocs(questionsQuery).catch((err) => {
            handleFirestoreError(err, OperationType.LIST, 'questions');
            return null;
          }),
          getDocs(couponsQuery).catch((err) => {
            handleFirestoreError(err, OperationType.LIST, 'coupons');
            return null;
          }),
        ]);
        if (!active) return;
        if (examsSnap) {
          setDbExams(examsSnap.docs.map((d) => ({ ...(d.data() as Exam), id: d.id })));
        }
        if (seriesSnap) {
          setDbSeries(seriesSnap.docs.map((d) => ({ ...(d.data() as TestSeries), id: d.id })));
        }
        if (testsSnap) {
          setDbTests(testsSnap.docs.map((d) => ({ ...(d.data() as ExamTest), id: d.id })));
        }
        if (questionsSnap) {
          setDbQuestions(questionsSnap.docs.map((d) => ({ ...(d.data() as Question), id: d.id })));
        }
        if (couponsSnap) {
          setDbCoupons(couponsSnap.docs.map((d) => ({ ...(d.data() as Coupon), id: d.id })));
        }
      } finally {
        if (active) setCatalogLoading(false);
      }
    }

    void loadCatalog();
    return () => {
      active = false;
    };
  }, [authReady, isBootstrapAdmin, catalogVersion]);

  // Subscribe to signed-in student collections
  useEffect(() => {
    if (!authReady || !userUid) {
      setDbAttempts([]);
      setDbCustomQuizzes([]);
      setPendingCustomQuizzes({});
      setCustomQuizzesLoaded(false);
      setCustomQuizzesError(null);
      setDbSavedTests([]);
      setDbPayments([]);
      return;
    }

    setCustomQuizzesLoaded(false);
    setCustomQuizzesError(null);

    const unsubAttempts = onSnapshot(
      query(collection(db, 'attempts'), where('userId', '==', userUid), limit(200)),
      (snap) => {
        setDbAttempts(snap.docs.map((d) => ({ ...(d.data() as TestAttempt), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'attempts')
    );

    const unsubCustomQuizzes = onSnapshot(
      query(collection(db, 'customQuizzes'), where('userId', '==', userUid), limit(100)),
      (snap) => {
        const docs = snap.docs.map((d) => ({ ...(d.data() as CustomQuiz), id: d.id }));
        const syncedIds = new Set(docs.map((item) => item.id));
        setDbCustomQuizzes(docs);
        setPendingCustomQuizzes((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const id of Object.keys(next)) {
            if (syncedIds.has(id)) {
              delete next[id];
              changed = true;
            }
          }
          return changed ? next : prev;
        });
        setCustomQuizzesLoaded(true);
        setCustomQuizzesError(null);
      },
      (err) => {
        const info = handleFirestoreError(err, OperationType.LIST, 'customQuizzes');
        setCustomQuizzesLoaded(true);
        setCustomQuizzesError(info.error);
      }
    );

    const unsubSaved = onSnapshot(
      query(collection(db, 'savedTests'), where('userId', '==', userUid), limit(200)),
      (snap) => {
        setDbSavedTests(snap.docs.map((d) => ({ ...(d.data() as SavedTest), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'savedTests')
    );

    const unsubPayments = onSnapshot(
      query(collection(db, 'payments'), where('userId', '==', userUid), limit(200)),
      (snap) => {
        setDbPayments(snap.docs.map((d) => ({ ...(d.data() as PaymentRecord), id: d.id })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'payments')
    );

    return () => {
      unsubAttempts();
      unsubCustomQuizzes();
      unsubSaved();
      unsubPayments();
    };
  }, [authReady, userUid]);

  // Fetch user note progress (completed chapters + bookmarked formulas) once per sign-in with single bounded getDoc
  useEffect(() => {
    if (!authReady || !userUid) {
      setDbNoteProgress(null);
      noteProgressDocExistsRef.current = false;
      return;
    }

    let cancelled = false;
    async function loadNoteProgress() {
      const ref = doc(db, 'noteProgress', userUid!);
      try {
        const snap = await getDoc(ref);
        if (cancelled) return;
        if (snap.exists()) {
          noteProgressDocExistsRef.current = true;
          const data = snap.data() as {
            completedChapterIds?: unknown;
            bookmarkedFormulaKeys?: unknown;
          };
          const remoteCompleted = Array.isArray(data.completedChapterIds)
            ? data.completedChapterIds.filter((x): x is string => typeof x === 'string')
            : [];
          const remoteBookmarked = Array.isArray(data.bookmarkedFormulaKeys)
            ? data.bookmarkedFormulaKeys.filter((x): x is string => typeof x === 'string')
            : [];
          setDbNoteProgress({
            completedChapterIds: remoteCompleted.slice(0, 100),
            bookmarkedFormulaKeys: remoteBookmarked.slice(0, 200),
          });
        } else {
          noteProgressDocExistsRef.current = false;
          setDbNoteProgress({ completedChapterIds: [], bookmarkedFormulaKeys: [] });
        }
      } catch (err) {
        if (!cancelled) {
          handleFirestoreError(err, OperationType.GET, `noteProgress/${userUid}`);
        }
      }
    }

    void loadNoteProgress();
    return () => {
      cancelled = true;
    };
  }, [authReady, userUid]);

  // Admin panel subscriptions (bootstrap admin only so list queries never fail rules)
  useEffect(() => {
    if (!authReady || !isBootstrapAdmin) {
      setAdminUsers([]);
      setAdminPayments([]);
      setAdminAttempts([]);
      return;
    }

    const unsubUsers = onSnapshot(
      query(collection(db, 'users'), limit(250)),
      (snap) => setAdminUsers(snap.docs.map((d) => d.data() as UserProfile)),
      (err) => handleFirestoreError(err, OperationType.LIST, 'users')
    );

    const unsubAllPayments = onSnapshot(
      query(collection(db, 'payments'), limit(250)),
      (snap) =>
        setAdminPayments(snap.docs.map((d) => ({ ...(d.data() as PaymentRecord), id: d.id }))),
      (err) => handleFirestoreError(err, OperationType.LIST, 'payments')
    );

    const unsubAllAttempts = onSnapshot(
      query(collection(db, 'attempts'), limit(250)),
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
        if (LEGACY_STARTER_EXAM_IDS.has(s.examId) || LEGACY_FREE_SERIES_IDS.has(s.id) || s.isFree) {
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
        if (t.source) commonFields.source = clampString(t.source, 140);
        if (t.syllabusTrack) commonFields.syllabusTrack = t.syllabusTrack;
        if (t.syllabusUnit) commonFields.syllabusUnit = clampString(t.syllabusUnit, 140);
        const safeSeedPdfUrl = sanitizeSafeUrl(t.pdfUrl);
        if (safeSeedPdfUrl) commonFields.pdfUrl = clampString(safeSeedPdfUrl, 300);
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

      // Step 3: Commit core non-bundled question bank in safe chunks (bundled PYQ papers stay served locally for instant speed and quota efficiency)
      const bundledTestIds = new Set(BUNDLED_2025_PYQ_PAPERS.map((p) => p.testId));
      const coreQuestions = SEED_QUESTIONS.filter(
        (q) => !q.testId || !bundledTestIds.has(q.testId)
      );
      const CHUNK_SIZE = 350;
      for (let i = 0; i < coreQuestions.length; i += CHUNK_SIZE) {
        const chunk = coreQuestions.slice(i, i + CHUNK_SIZE);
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
          if (q.source) commonFields.source = clampString(q.source, 140);
          if (q.syllabusTrack) commonFields.syllabusTrack = q.syllabusTrack;
          if (q.syllabusUnit) commonFields.syllabusUnit = clampString(q.syllabusUnit, 140);
          if (q.classLevel) commonFields.classLevel = q.classLevel;
          if (typeof q.positiveMarks === 'number') commonFields.positiveMarks = q.positiveMarks;
          if (typeof q.negativeMarks === 'number') commonFields.negativeMarks = q.negativeMarks;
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

      refreshCatalog();
      showToast('JEE Main, JEE Advanced & BITSAT catalog synced to Firestore.', 'success');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'catalog/seed');
      showToast('Unable to seed catalog. Please check permissions.', 'error');
    }
  }, [user, isAdmin, dbExams, dbSeries, dbTests, dbQuestions, refreshCatalog, showToast]);

  const catalogSeededInDb = dbExams.length > 0;
  const exams = useMemo(() => {
    if (dbExams.length === 0) return SEED_EXAMS;
    const seedExamMap = new Map(SEED_EXAMS.map((e) => [e.id, e]));
    const hydrated = dbExams
      .filter((e) => !LEGACY_STARTER_EXAM_IDS.has(e.id))
      .map((e) => {
        const seed = seedExamMap.get(e.id);
        if (!seed) return e;
        return {
          ...e,
          name: seed.name,
          shortName: seed.shortName,
          description: seed.description,
          subjects: seed.subjects,
        };
      });
    const missingSeedExams = SEED_EXAMS.filter(
      (s) => !hydrated.some((item) => item.id === s.id)
    );
    return missingSeedExams.length > 0 ? [...hydrated, ...missingSeedExams] : hydrated;
  }, [dbExams]);
  const testSeries = useMemo(() => {
    if (dbSeries.length === 0) return SEED_TEST_SERIES;
    const seedSeriesMap = new Map(SEED_TEST_SERIES.map((s) => [s.id, s]));
    const hydrated = dbSeries
      .filter(
        (s) =>
          !LEGACY_STARTER_EXAM_IDS.has(s.examId) &&
          !LEGACY_FREE_SERIES_IDS.has(s.id) &&
          !s.isFree
      )
      .map((s) => {
        const seed = seedSeriesMap.get(s.id);
        if (!seed) return s;
        return {
          ...s,
          title: seed.title,
          coveredExamIds: seed.coveredExamIds,
          price: seed.price,
          isFree: seed.isFree,
          description: seed.description,
          totalTests: seed.totalTests,
          highlights: seed.highlights,
          featured: seed.featured,
        };
      });
    const missingSeedSeries = SEED_TEST_SERIES.filter(
      (s) =>
        !sessionDeletedSeriesIdsRef.current.has(s.id) &&
        !hydrated.some((item) => item.id === s.id)
    );
    return missingSeedSeries.length > 0 ? [...hydrated, ...missingSeedSeries] : hydrated;
  }, [dbSeries]);

  const couponsSeededInDb = dbCoupons.length > 0;
  const adminCoupons = useMemo(() => {
    return [...dbCoupons].sort((a, b) => a.code.localeCompare(b.code));
  }, [dbCoupons]);

  const coupons = useMemo<CouponRule[]>(() => {
    if (dbCoupons.length === 0) {
      return couponsTouchedRef.current ? [] : COUPON_RULES;
    }
    return dbCoupons
      .filter((c) => c.isActive && !isCouponExpired(c))
      .map(couponToRule)
      .sort((a, b) => a.code.localeCompare(b.code));
  }, [dbCoupons]);
  const tests = useMemo(() => {
    if (dbTests.length === 0) return SEED_TESTS;
    const seedTestMap = new Map(SEED_TESTS.map((t) => [t.id, t]));
    const base = dbTests
      .filter(
        (t) => !LEGACY_STARTER_EXAM_IDS.has(t.examId) && !LEGACY_DUMMY_PYQ_TEST_IDS.has(t.id)
      )
      .map((t) => {
        const seed = seedTestMap.get(t.id);
        const fallbackSeriesId =
          t.seriesId ||
          (t.examId === 'jee-advanced'
            ? 'jee-adv-iit-ranker-2026'
            : t.examId === 'bitsat'
            ? 'bitsat-complete-2027'
            : 'jee-main-complete-2026');
        if (!seed) {
          return {
            ...t,
            isFree: Boolean(t.isFree || FREE_SAMPLE_TEST_IDS.has(t.id)),
            seriesId: fallbackSeriesId,
          };
        }
        return {
          ...t,
          title: seed.title,
          isFree: FREE_SAMPLE_TEST_IDS.has(t.id),
          seriesId: seed.seriesId ?? fallbackSeriesId,
          markingSummary: seed.markingSummary ?? t.markingSummary,
          questionIds: seed.questionIds ?? t.questionIds,
          sectionBNegativeMarks: seed.sectionBNegativeMarks ?? t.sectionBNegativeMarks,
          mockPaperNumber: seed.mockPaperNumber ?? t.mockPaperNumber,
          syllabusTrack: seed.syllabusTrack ?? t.syllabusTrack,
          syllabusUnit: seed.syllabusUnit ?? t.syllabusUnit,
        };
      });
    const additions: ExamTest[] = [];
    for (const mockTest of [
      ...JEE_MAIN_FULL_MOCK_TESTS,
      ...JEE_MAIN_SUBJECT_MOCK_TESTS,
      ...JEE_ADV_FULL_MOCK_TESTS,
      ...JEE_ADV_SUBJECT_MOCK_TESTS,
      ...BITSAT_TESTS,
    ]) {
      if (
        !sessionDeletedTestIdsRef.current.has(mockTest.id) &&
        !base.some((t) => t.id === mockTest.id)
      ) {
        additions.push({
          ...mockTest,
          isFree: FREE_SAMPLE_TEST_IDS.has(mockTest.id),
          seriesId:
            mockTest.seriesId ||
            (mockTest.examId === 'jee-advanced'
              ? 'jee-adv-iit-ranker-2026'
              : mockTest.examId === 'bitsat'
              ? 'bitsat-complete-2027'
              : 'jee-main-complete-2026'),
        });
      }
    }
    for (const paper of BUNDLED_2025_PYQ_PAPERS) {
      if (
        !sessionDeletedTestIdsRef.current.has(paper.testId) &&
        !base.some((t) => t.id === paper.testId)
      ) {
        additions.push({
          ...paper.test,
          isFree: FREE_SAMPLE_TEST_IDS.has(paper.testId),
          seriesId:
            paper.test.seriesId ||
            (paper.test.examId === 'jee-advanced'
              ? 'jee-adv-iit-ranker-2026'
              : paper.test.examId === 'bitsat'
              ? 'bitsat-complete-2027'
              : 'jee-main-complete-2026'),
        });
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
          explanationImageUrl: seed.explanationImageUrl,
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
    for (const q of BITSAT_QUESTIONS) {
      if (!existingIds.has(q.id)) {
        additions.push(q);
        existingIds.add(q.id);
      }
    }
    for (const paper of BUNDLED_2025_PYQ_PAPERS) {
      if (!sessionDeletedTestIdsRef.current.has(paper.testId)) {
        for (const q of paper.questions) {
          if (!existingIds.has(q.id)) {
            additions.push(q);
            existingIds.add(q.id);
          }
        }
      }
    }
    return additions.length > 0 ? [...base, ...additions] : base;
  }, [dbQuestions]);

  const attempts = useMemo(() => {
    if (!user) return [];
    return [...dbAttempts].sort((a, b) => {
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
  }, [user, dbAttempts]);

  const customQuizzes = useMemo(() => {
    if (!user) return [];
    const byId = new Map<string, CustomQuiz>();
    Object.values(pendingCustomQuizzes).forEach((item) => {
      if (item.userId === user.uid) {
        byId.set(item.id, item);
      }
    });
    dbCustomQuizzes.forEach((item) => {
      byId.set(item.id, item);
    });
    const toSeconds = (val: unknown): number => {
      if (typeof val === 'object' && val !== null && 'seconds' in val) {
        const s = (val as { seconds: number }).seconds;
        return Number.isFinite(s) ? s : 0;
      }
      const ms = val ? new Date(String(val)).getTime() : 0;
      return Number.isFinite(ms) ? ms / 1000 : 0;
    };
    return Array.from(byId.values()).sort((a, b) => toSeconds(b.updatedAt ?? b.createdAt) - toSeconds(a.updatedAt ?? a.createdAt));
  }, [user, dbCustomQuizzes, pendingCustomQuizzes]);

  const savedTests = useMemo(() => (user ? dbSavedTests : []), [user, dbSavedTests]);
  const payments = useMemo(() => (user ? dbPayments : []), [user, dbPayments]);

  const requireAuth = useCallback(
    (reason = 'save your progress, attempts, and bookmarks to your account') => {
      if (user) {
        return true;
      }
      setSignInModal({ open: true, reason });
      return false;
    },
    [user]
  );

  const openQuizBuilder = useCallback(
    (defaults?: {
      examId?: string;
      subject?: string;
      chapter?: string;
      topic?: string;
    }) => {
      if (!requireAuth('build and save a custom timed chapter quiz')) return;
      setQuizBuilderModal({
        open: true,
        examId: defaults?.examId,
        subject: defaults?.subject,
        chapter: defaults?.chapter,
        topic: defaults?.topic,
      });
    },
    [requireAuth]
  );

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      trackAnalyticsEvent('login', { method: 'google' });
      setSignInModal({ open: false, reason: '' });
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

  const isSuspended = profile?.status === 'suspended';

  const isSeriesEnrolled = useCallback(
    (seriesId: string) => {
      if (isSuspended) return false;
      return payments.some((p) => p.seriesId === seriesId && isPaymentActive(p));
    },
    [isSuspended, payments]
  );

  const getSeriesAccessExpiry = useCallback(
    (seriesId: string): Date | null => {
      if (isSuspended) return null;
      const active = payments.filter((p) => p.seriesId === seriesId && isPaymentActive(p));
      if (active.length === 0) return null;
      let latest: Date | null = null;
      for (const p of active) {
        const exp = getPaymentExpiryDate(p);
        if (exp && (!latest || exp.getTime() > latest.getTime())) {
          latest = exp;
        }
      }
      return latest;
    },
    [isSuspended, payments]
  );

  const getSeriesForTest = useCallback(
    (test: ExamTest): TestSeries | undefined => {
      if (test.seriesId) {
        const exact = testSeries.find((s) => s.id === test.seriesId);
        if (exact) return exact;
      }
      return (
        testSeries.find(
          (s) => s.id !== COMBO_SERIES_ID && getSeriesCoveredExamIds(s).includes(test.examId)
        ) || testSeries.find((s) => getSeriesCoveredExamIds(s).includes(test.examId))
      );
    },
    [testSeries]
  );

  const getSeriesForExam = useCallback(
    (examId: string): TestSeries | undefined => {
      return (
        testSeries.find(
          (s) => s.id !== COMBO_SERIES_ID && getSeriesCoveredExamIds(s).includes(examId)
        ) || testSeries.find((s) => getSeriesCoveredExamIds(s).includes(examId))
      );
    },
    [testSeries]
  );

  const freeSampleQuestionIds = useMemo(() => {
    const ids = new Set<string>();
    for (const t of tests) {
      if ((t.isFree || FREE_SAMPLE_TEST_IDS.has(t.id)) && t.questionIds) {
        for (const qid of t.questionIds) ids.add(qid);
      }
    }
    return ids;
  }, [tests]);

  const hasTestAccess = useCallback(
    (test: ExamTest): boolean => {
      if (isSuspended) return false;
      if (test.isFree || FREE_SAMPLE_TEST_IDS.has(test.id)) return true;
      const targetSeries = getSeriesForTest(test);
      if (targetSeries && isSeriesEnrolled(targetSeries.id)) return true;
      return testSeries.some(
        (s) =>
          getSeriesCoveredExamIds(s).includes(test.examId) &&
          isSeriesEnrolled(s.id)
      );
    },
    [getSeriesForTest, isSeriesEnrolled, isSuspended, testSeries]
  );

  const hasQuestionAccess = useCallback(
    (question: Question): boolean => {
      if (isSuspended) return false;
      if (freeSampleQuestionIds.has(question.id)) return true;
      if (question.testId) {
        if (FREE_SAMPLE_TEST_IDS.has(question.testId)) return true;
        const linkedTest = tests.find((t) => t.id === question.testId);
        if (linkedTest) return hasTestAccess(linkedTest);
      }
      return testSeries.some(
        (s) =>
          getSeriesCoveredExamIds(s).includes(question.examId) &&
          isSeriesEnrolled(s.id)
      );
    },
    [freeSampleQuestionIds, hasTestAccess, isSeriesEnrolled, isSuspended, testSeries, tests]
  );

  const completedChapterIds = useMemo(
    () => (user && dbNoteProgress ? dbNoteProgress.completedChapterIds : []),
    [user, dbNoteProgress]
  );
  const bookmarkedFormulaKeys = useMemo(
    () => (user && dbNoteProgress ? dbNoteProgress.bookmarkedFormulaKeys : []),
    [user, dbNoteProgress]
  );

  const isChapterCompleted = useCallback(
    (noteId: string) => completedChapterIds.includes(noteId),
    [completedChapterIds]
  );

  const isFormulaBookmarked = useCallback(
    (bookmarkKey: string) => bookmarkedFormulaKeys.includes(bookmarkKey),
    [bookmarkedFormulaKeys]
  );

  const persistNoteProgress = useCallback(
    async (nextCompleted: string[], nextBookmarked: string[]): Promise<boolean> => {
      if (!requireAuth('save your chapter progress and formula bookmarks to your account')) {
        return false;
      }
      const clampedCompleted = Array.from(new Set(nextCompleted))
        .map((id) => clampString(id, 100))
        .filter(Boolean)
        .slice(0, 100);
      const clampedBookmarked = Array.from(new Set(nextBookmarked))
        .map((key) => clampString(key, 140))
        .filter(Boolean)
        .slice(0, 200);

      setDbNoteProgress({
        completedChapterIds: clampedCompleted,
        bookmarkedFormulaKeys: clampedBookmarked,
      });

      const ref = doc(db, 'noteProgress', user!.uid);
      try {
        if (!noteProgressDocExistsRef.current) {
          await setDoc(ref, {
            userId: user!.uid,
            completedChapterIds: clampedCompleted,
            bookmarkedFormulaKeys: clampedBookmarked,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          noteProgressDocExistsRef.current = true;
        } else {
          await updateDoc(ref, {
            completedChapterIds: clampedCompleted,
            bookmarkedFormulaKeys: clampedBookmarked,
            updatedAt: serverTimestamp(),
          });
        }
        return true;
      } catch (err) {
        handleFirestoreError(
          err,
          noteProgressDocExistsRef.current ? OperationType.UPDATE : OperationType.CREATE,
          `noteProgress/${user!.uid}`
        );
        showToast('Unable to sync notes progress right now.', 'error');
        return false;
      }
    },
    [requireAuth, showToast, user]
  );

  const toggleChapterCompleted = useCallback(
    async (noteId: string) => {
      if (!requireAuth('mark chapters completed and track your revision progress')) return;
      const alreadyDone = completedChapterIds.includes(noteId);
      const nextCompleted = alreadyDone
        ? completedChapterIds.filter((id) => id !== noteId)
        : [...completedChapterIds, noteId];
      const ok = await persistNoteProgress(nextCompleted, bookmarkedFormulaKeys);
      if (ok) {
        showToast(
          alreadyDone ? 'Marked chapter as in progress.' : 'Chapter marked completed.',
          alreadyDone ? 'info' : 'success'
        );
      }
    },
    [bookmarkedFormulaKeys, completedChapterIds, persistNoteProgress, requireAuth, showToast]
  );

  const toggleFormulaBookmark = useCallback(
    async (bookmarkKey: string) => {
      if (!requireAuth('bookmark formulas to your account')) return;
      const alreadySaved = bookmarkedFormulaKeys.includes(bookmarkKey);
      const nextBookmarked = alreadySaved
        ? bookmarkedFormulaKeys.filter((k) => k !== bookmarkKey)
        : [...bookmarkedFormulaKeys, bookmarkKey];
      const ok = await persistNoteProgress(completedChapterIds, nextBookmarked);
      if (ok) {
        showToast(
          alreadySaved ? 'Removed formula bookmark.' : 'Formula saved to your account.',
          alreadySaved ? 'info' : 'success'
        );
      }
    },
    [bookmarkedFormulaKeys, completedChapterIds, persistNoteProgress, requireAuth, showToast]
  );

  const toggleSaveTest = useCallback(
    async (test: ExamTest) => {
      if (!requireAuth('save tests to your Student Dashboard')) return;
      const existingSave = savedTests.find((s) => s.testId === test.id);
      const saveDocId = sanitizeId(`${user!.uid}_${test.id}`, 'save');
      const saveRef = doc(db, 'savedTests', saveDocId);
      try {
        if (existingSave) {
          await deleteDoc(doc(db, 'savedTests', existingSave.id));
          showToast('Removed from saved tests.', 'info');
        } else {
          await setDoc(saveRef, {
            userId: user!.uid,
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
    [requireAuth, savedTests, user, showToast]
  );

  const enrollInSeries = useCallback(
    async (
      series: TestSeries,
      paymentMethod = 'Razorpay',
      razorpayMeta?: {
        razorpayOrderId?: string;
        razorpayPaymentId?: string;
        amount?: number;
        couponCode?: string;
        discountAmount?: number;
        expiresAt?: string;
      }
    ) => {
      if (!user) {
        showToast('Please sign in with Google before making a purchase.', 'error');
        throw new Error('Sign in required before making a purchase.');
      }

      if (isSuspended) {
        showToast('Your account is currently suspended. Contact support.', 'error');
        throw new Error('Account suspended.');
      }

      if (isSeriesEnrolled(series.id)) {
        showToast('You already have active 1-year access to this test series.', 'info');
        return;
      }

      if (!series.isFree && series.price > 0) {
        if (!razorpayMeta?.razorpayOrderId || !razorpayMeta?.razorpayPaymentId) {
          showToast('Verified Razorpay payment details are required.', 'error');
          throw new Error('Missing verified Razorpay payment metadata.');
        }
      }

      if (!user.email) {
        showToast('A verified Google email address is required.', 'error');
        throw new Error('Missing verified user email.');
      }

      const paymentId = razorpayMeta?.razorpayPaymentId
        ? sanitizeId(`pay_${user.uid.slice(0, 8)}_${razorpayMeta.razorpayPaymentId}`, 'pay')
        : sanitizeId(`pay_${user.uid.slice(0, 8)}_${series.id}_${Date.now()}`, 'pay');

      const resolvedAmount =
        typeof razorpayMeta?.amount === 'number' && Number.isFinite(razorpayMeta.amount)
          ? razorpayMeta.amount
          : series.isFree
          ? 0
          : series.price;

      if (!series.isFree && resolvedAmount < 1) {
        showToast('Invalid payment amount for paid series.', 'error');
        throw new Error('Invalid payment amount.');
      }

      const parsedExpiry = razorpayMeta?.expiresAt ? new Date(razorpayMeta.expiresAt) : null;
      const expiryDate =
        parsedExpiry && !Number.isNaN(parsedExpiry.getTime()) ? parsedExpiry : getOneYearFrom();

      const payload: Record<string, unknown> = {
        userId: user.uid,
        userName: clampString(user.displayName || 'Student', 120),
        userEmail: clampString(user.email, 200),
        seriesId: series.id,
        seriesTitle: clampString(series.title, 160),
        examId: series.examId,
        amount: resolvedAmount,
        currency: clampString(series.currency, 8),
        status: 'completed',
        paymentMethod: clampString(series.isFree ? 'Free Access' : paymentMethod, 40),
        expiresAt: Timestamp.fromDate(expiryDate),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (razorpayMeta?.razorpayOrderId) {
        payload.razorpayOrderId = clampString(razorpayMeta.razorpayOrderId, 80);
      }
      if (razorpayMeta?.razorpayPaymentId) {
        payload.razorpayPaymentId = clampString(razorpayMeta.razorpayPaymentId, 80);
      }
      const normalizedCoupon = razorpayMeta?.couponCode
        ? normalizeCouponCode(razorpayMeta.couponCode)
        : '';
      if (normalizedCoupon.length >= 2) {
        payload.couponCode = normalizedCoupon;
      }
      if (
        typeof razorpayMeta?.discountAmount === 'number' &&
        Number.isFinite(razorpayMeta.discountAmount) &&
        razorpayMeta.discountAmount >= 0
      ) {
        payload.discountAmount = Math.max(
          0,
          Math.min(100000, Math.round(razorpayMeta.discountAmount))
        );
      }

      try {
        await setDoc(doc(db, 'payments', paymentId), payload);
        trackAnalyticsEvent('purchase', {
          transaction_id: razorpayMeta?.razorpayPaymentId || paymentId,
          value: resolvedAmount,
          currency: series.currency || 'INR',
          payment_method: series.isFree ? 'Free Access' : paymentMethod,
          items: [
            {
              item_id: series.id,
              item_name: series.title,
              item_category: series.examId,
              price: resolvedAmount,
              quantity: 1,
            },
          ],
        });
        showToast(`Unlocked ${series.title} for 1 year.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `payments/${paymentId}`);
        showToast('Could not save your purchase record. Please contact support.', 'error');
        throw err;
      }
    },
    [isSeriesEnrolled, isSuspended, user, showToast]
  );

  const saveOrUpdateAttempt = useCallback(
    async (attempt: TestAttempt, isNew: boolean): Promise<TestAttempt> => {
      if (isSuspended) {
        showToast('Your account is suspended. Please contact support.', 'error');
        throw new Error('Account suspended.');
      }
      const targetTest = tests.find((t) => t.id === attempt.testId);
      if (targetTest && !hasTestAccess(targetTest)) {
        showToast('Please purchase the corresponding Test Series to attempt this test.', 'error');
        throw new Error('Test series purchase required before attempting test.');
      }
      if (!requireAuth('start a test and save your attempt directly to your account')) {
        throw new Error('Sign in required before attempting test.');
      }
      const attemptId = sanitizeId(
        attempt.id || `att_${user!.uid.slice(0, 8)}_${Date.now()}`,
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
            userId: user!.uid,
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
        return { ...attempt, id: attemptId, userId: user!.uid };
      } catch (err) {
        handleFirestoreError(
          err,
          isNew ? OperationType.CREATE : OperationType.UPDATE,
          `attempts/${attemptId}`
        );
        throw err;
      }
    },
    [user, tests, hasTestAccess, isSuspended, requireAuth, showToast]
  );

  const createCustomQuiz = useCallback(
    async (input: {
      title: string;
      examId: string;
      subject: string;
      chapter: string;
      topic: string;
      difficulty: 'All' | Question['difficulty'];
      questionIds: string[];
      durationMinutes: number;
      maxScore: number;
    }): Promise<CustomQuiz | null> => {
      if (!requireAuth('build and save a custom timed chapter quiz')) return null;
      if (isSuspended) {
        showToast('Your account is suspended. Please contact support.', 'error');
        return null;
      }
      const cleanIds = Array.from(new Set(input.questionIds))
        .map((id) => clampString(id, 128))
        .filter(Boolean)
        .slice(0, 50);
      if (cleanIds.length === 0) {
        showToast('Select at least 1 matching question to start a quiz.', 'error');
        return null;
      }

      const quizId = sanitizeId(`quiz_${user!.uid.slice(0, 8)}_${Date.now()}`, 'quiz');
      const durationMinutes = Math.min(180, Math.max(1, Math.round(input.durationMinutes)));
      const maxScore = Math.min(500, Math.max(1, Math.round(input.maxScore)));
      const safeTitle = clampString(input.title.trim() || 'Custom Timed Quiz', 160);
      const safeExamId = clampString(input.examId || 'all', 128);
      const safeSubject = clampString(input.subject || 'All', 100);
      const safeChapter = clampString(input.chapter || 'All', 120);
      const safeTopic = clampString(input.topic || 'All', 120);

      const ref = doc(db, 'customQuizzes', quizId);
      try {
        await setDoc(ref, {
          id: quizId,
          userId: user!.uid,
          title: safeTitle,
          examId: safeExamId,
          subject: safeSubject,
          chapter: safeChapter,
          topic: safeTopic,
          difficulty: input.difficulty,
          questionIds: cleanIds,
          durationMinutes,
          status: 'in_progress',
          answers: {},
          markedIds: [],
          questionTimes: {},
          elapsedSeconds: 0,
          score: 0,
          maxScore,
          correctCount: 0,
          incorrectCount: 0,
          unansweredCount: cleanIds.length,
          accuracy: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        const nowIso = new Date().toISOString();
        const createdQuiz: CustomQuiz = {
          id: quizId,
          userId: user!.uid,
          title: safeTitle,
          examId: safeExamId,
          subject: safeSubject,
          chapter: safeChapter,
          topic: safeTopic,
          difficulty: input.difficulty,
          questionIds: cleanIds,
          durationMinutes,
          status: 'in_progress',
          answers: {},
          markedIds: [],
          questionTimes: {},
          elapsedSeconds: 0,
          score: 0,
          maxScore,
          correctCount: 0,
          incorrectCount: 0,
          unansweredCount: cleanIds.length,
          accuracy: 0,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        setPendingCustomQuizzes((prev) => ({ ...prev, [quizId]: createdQuiz }));
        setDbCustomQuizzes((prev) => [createdQuiz, ...prev.filter((item) => item.id !== quizId)]);
        return createdQuiz;
      } catch (err) {
        const info = handleFirestoreError(err, OperationType.CREATE, `customQuizzes/${quizId}`);
        showToast(`Unable to create custom quiz: ${info.error}`, 'error');
        return null;
      }
    },
    [isSuspended, requireAuth, showToast, user]
  );

  const updateCustomQuiz = useCallback(
    async (
      quizId: string,
      updates: Pick<
        CustomQuiz,
        | 'status'
        | 'answers'
        | 'markedIds'
        | 'questionTimes'
        | 'elapsedSeconds'
        | 'score'
        | 'maxScore'
        | 'correctCount'
        | 'incorrectCount'
        | 'unansweredCount'
        | 'accuracy'
      >
    ) => {
      if (!requireAuth('save your quiz progress to your account')) return;
      if (isSuspended) {
        showToast('Your account is suspended. Please contact support.', 'error');
        return;
      }
      const sanitizedAnswers: Record<string, number | string> = {};
      Object.entries(updates.answers)
        .slice(0, 60)
        .forEach(([k, v]) => {
          if (typeof v === 'number' && v >= 0 && v <= 3) sanitizedAnswers[k] = v;
          else if (typeof v === 'string' && v.trim().length > 0) {
            sanitizedAnswers[k] = clampString(v.trim(), 40);
          }
        });
      const sanitizedTimes: Record<string, number> = {};
      Object.entries(updates.questionTimes)
        .slice(0, 60)
        .forEach(([k, v]) => {
          if (typeof v === 'number' && v >= 0) sanitizedTimes[k] = Math.round(v);
        });

      const safeQuizId = sanitizeId(quizId, 'quiz');
      const sanitizedPatch = {
        status: updates.status,
        answers: sanitizedAnswers,
        markedIds: updates.markedIds.slice(0, 60),
        questionTimes: sanitizedTimes,
        elapsedSeconds: Math.min(21600, Math.max(0, Math.round(updates.elapsedSeconds))),
        score: Math.min(500, Math.max(-200, Number(updates.score.toFixed(2)))),
        maxScore: Math.min(500, Math.max(1, updates.maxScore)),
        correctCount: Math.min(60, Math.max(0, Math.round(updates.correctCount))),
        incorrectCount: Math.min(60, Math.max(0, Math.round(updates.incorrectCount))),
        unansweredCount: Math.min(60, Math.max(0, Math.round(updates.unansweredCount))),
        accuracy: Math.min(100, Math.max(0, Number(updates.accuracy.toFixed(1)))),
      };
      try {
        await updateDoc(doc(db, 'customQuizzes', safeQuizId), {
          ...sanitizedPatch,
          updatedAt: serverTimestamp(),
        });
        const nowIso = new Date().toISOString();
        setDbCustomQuizzes((prev) =>
          prev.map((item) =>
            item.id === safeQuizId ? { ...item, ...sanitizedPatch, updatedAt: nowIso } : item
          )
        );
        setPendingCustomQuizzes((prev) => {
          if (!prev[safeQuizId]) return prev;
          return {
            ...prev,
            [safeQuizId]: { ...prev[safeQuizId], ...sanitizedPatch, updatedAt: nowIso },
          };
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `customQuizzes/${safeQuizId}`);
        throw err;
      }
    },
    [isSuspended, requireAuth, showToast]
  );

  const deleteCustomQuiz = useCallback(
    async (quizId: string) => {
      if (!requireAuth('delete a saved quiz')) return;
      const safeQuizId = sanitizeId(quizId, 'quiz');
      try {
        await deleteDoc(doc(db, 'customQuizzes', safeQuizId));
        setDbCustomQuizzes((prev) => prev.filter((item) => item.id !== safeQuizId));
        setPendingCustomQuizzes((prev) => {
          if (!prev[safeQuizId]) return prev;
          const next = { ...prev };
          delete next[safeQuizId];
          return next;
        });
        showToast('Custom quiz deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `customQuizzes/${safeQuizId}`);
        showToast('Could not delete custom quiz.', 'error');
      }
    },
    [requireAuth, showToast]
  );

  const fetchCustomQuizById = useCallback(
    async (quizId: string): Promise<{ quiz: CustomQuiz | null; error: string | null }> => {
      if (!user) return { quiz: null, error: 'Sign in required to load this quiz.' };
      const safeQuizId = sanitizeId(quizId, 'quiz');
      try {
        const snap = await getDoc(doc(db, 'customQuizzes', safeQuizId));
        if (!snap.exists()) {
          return { quiz: null, error: null };
        }
        const loaded = { ...(snap.data() as CustomQuiz), id: snap.id };
        setPendingCustomQuizzes((prev) => ({ ...prev, [loaded.id]: loaded }));
        return { quiz: loaded, error: null };
      } catch (err) {
        const info = handleFirestoreError(err, OperationType.GET, `customQuizzes/${safeQuizId}`);
        return { quiz: null, error: info.error };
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

  const updateUserProfile = useCallback(
    async (updates: { displayName: string; targetExamId: string; phoneNumber?: string }) => {
      if (!user) return;
      const cleanName = clampString(updates.displayName.trim(), 120);
      if (!cleanName) {
        showToast('Display name cannot be empty.', 'error');
        throw new Error('Display name cannot be empty.');
      }
      const cleanPhone = clampString((updates.phoneNumber || '').trim(), 20);
      if (cleanPhone && !/^\+?[0-9\s\-()]{7,20}$/.test(cleanPhone)) {
        const msg = 'Enter a valid mobile number (7–20 digits, optional + country code).';
        showToast(msg, 'error');
        throw new Error(msg);
      }
      const cleanTargetExam = sanitizeId(updates.targetExamId, 'exam');
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: cleanName,
          phoneNumber: cleanPhone,
          targetExamId: cleanTargetExam,
          updatedAt: serverTimestamp(),
        });
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                displayName: cleanName,
                phoneNumber: cleanPhone,
                targetExamId: cleanTargetExam,
              }
            : prev
        );
        showToast('Account profile updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        showToast('Could not update account profile.', 'error');
        throw err;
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
        refreshCatalog();
        showToast(isEdit ? 'Exam updated.' : 'Exam created.', 'success');
      } catch (err) {
        handleFirestoreError(err, isEdit ? OperationType.UPDATE : OperationType.CREATE, `exams/${id}`);
        showToast('Failed to save exam.', 'error');
      }
    },
    [refreshCatalog, showToast]
  );

  const deleteExam = useCallback(
    async (examId: string) => {
      try {
        await deleteDoc(doc(db, 'exams', examId));
        refreshCatalog();
        showToast('Exam deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `exams/${examId}`);
        showToast('Failed to delete exam.', 'error');
      }
    },
    [refreshCatalog, showToast]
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
        refreshCatalog();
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
    [refreshCatalog, showToast]
  );

  const deleteTestSeries = useCallback(
    async (seriesId: string) => {
      try {
        sessionDeletedSeriesIdsRef.current.add(seriesId);
        await deleteDoc(doc(db, 'testSeries', seriesId));
        refreshCatalog();
        showToast('Test series deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `testSeries/${seriesId}`);
        showToast('Failed to delete test series.', 'error');
      }
    },
    [refreshCatalog, showToast]
  );

  const upsertCoupon = useCallback(
    async (
      input: {
        code: string;
        type: 'flat' | 'percent';
        value: number;
        minPrice?: number | null;
        maxDiscount?: number | null;
        allowedSeriesIds: string[];
        description?: string;
        expiresAt?: Date | null;
        isActive: boolean;
        showInCheckout: boolean;
      },
      isEdit: boolean
    ): Promise<boolean> => {
      const code = normalizeCouponCode(input.code);
      if (code.length < 2) {
        showToast('Coupon code must be at least 2 alphanumeric characters.', 'error');
        return false;
      }
      const cleanType = input.type === 'percent' ? 'percent' : 'flat';
      const cleanValue = Math.max(
        1,
        Math.min(cleanType === 'percent' ? 95 : 10000, Math.round(Number(input.value) || 0))
      );
      const cleanAllowed = Array.from(
        new Set(input.allowedSeriesIds.map((id) => sanitizeId(id, 'series')).filter(Boolean))
      ).slice(0, 12);
      const cleanDesc = input.description ? clampString(input.description.trim(), 240) : '';
      const hasMinPrice =
        input.minPrice !== null &&
        input.minPrice !== undefined &&
        Number.isFinite(Number(input.minPrice)) &&
        Number(input.minPrice) > 0;
      const hasMaxDiscount =
        cleanType === 'percent' &&
        input.maxDiscount !== null &&
        input.maxDiscount !== undefined &&
        Number.isFinite(Number(input.maxDiscount)) &&
        Number(input.maxDiscount) >= 1;
      const hasExpiry =
        input.expiresAt instanceof Date && !Number.isNaN(input.expiresAt.getTime());

      const ref = doc(db, 'coupons', code);
      try {
        if (isEdit) {
          const payload: Record<string, unknown> = {
            type: cleanType,
            value: cleanValue,
            allowedSeriesIds: cleanAllowed,
            isActive: Boolean(input.isActive),
            showInCheckout: Boolean(input.showInCheckout),
            minPrice: hasMinPrice
              ? Math.max(0, Math.min(100000, Math.round(Number(input.minPrice))))
              : deleteField(),
            maxDiscount: hasMaxDiscount
              ? Math.max(1, Math.min(100000, Math.round(Number(input.maxDiscount))))
              : deleteField(),
            description: cleanDesc ? cleanDesc : deleteField(),
            expiresAt: hasExpiry ? Timestamp.fromDate(input.expiresAt!) : deleteField(),
            updatedAt: serverTimestamp(),
          };
          await updateDoc(ref, payload);
        } else {
          const payload: Record<string, unknown> = {
            id: code,
            code,
            type: cleanType,
            value: cleanValue,
            allowedSeriesIds: cleanAllowed,
            isActive: Boolean(input.isActive),
            showInCheckout: Boolean(input.showInCheckout),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (hasMinPrice) {
            payload.minPrice = Math.max(0, Math.min(100000, Math.round(Number(input.minPrice))));
          }
          if (hasMaxDiscount) {
            payload.maxDiscount = Math.max(
              1,
              Math.min(100000, Math.round(Number(input.maxDiscount)))
            );
          }
          if (cleanDesc) {
            payload.description = cleanDesc;
          }
          if (hasExpiry) {
            payload.expiresAt = Timestamp.fromDate(input.expiresAt!);
          }
          await setDoc(ref, payload);
        }
        couponsTouchedRef.current = true;
        refreshCatalog();
        showToast(
          isEdit ? `Coupon ${code} updated.` : `Coupon ${code} created.`,
          'success'
        );
        return true;
      } catch (err) {
        handleFirestoreError(
          err,
          isEdit ? OperationType.UPDATE : OperationType.CREATE,
          `coupons/${code}`
        );
        showToast('Failed to save coupon code.', 'error');
        return false;
      }
    },
    [refreshCatalog, showToast]
  );

  const toggleCouponActive = useCallback(
    async (coupon: Coupon) => {
      try {
        await updateDoc(doc(db, 'coupons', coupon.id), {
          isActive: !coupon.isActive,
          updatedAt: serverTimestamp(),
        });
        couponsTouchedRef.current = true;
        refreshCatalog();
        showToast(
          !coupon.isActive ? `Coupon ${coupon.code} activated.` : `Coupon ${coupon.code} paused.`,
          'info'
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `coupons/${coupon.id}`);
        showToast('Failed to update coupon status.', 'error');
      }
    },
    [refreshCatalog, showToast]
  );

  const deleteCoupon = useCallback(
    async (couponId: string) => {
      try {
        await deleteDoc(doc(db, 'coupons', couponId));
        couponsTouchedRef.current = true;
        refreshCatalog();
        showToast(`Coupon ${couponId} deleted.`, 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `coupons/${couponId}`);
        showToast('Failed to delete coupon.', 'error');
      }
    },
    [refreshCatalog, showToast]
  );

  const seedDefaultCoupons = useCallback(async () => {
    try {
      const existing = new Set(dbCoupons.map((c) => c.code));
      const batch = writeBatch(db);
      let added = 0;
      for (const rule of COUPON_RULES) {
        if (existing.has(rule.code)) continue;
        const ref = doc(db, 'coupons', rule.code);
        const docData: Record<string, unknown> = {
          id: rule.code,
          code: rule.code,
          type: rule.type,
          value: rule.value,
          allowedSeriesIds: rule.allowedSeriesIds || [],
          description: rule.description,
          isActive: true,
          showInCheckout: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (rule.minPrice && rule.minPrice > 0) {
          docData.minPrice = rule.minPrice;
        }
        batch.set(ref, docData);
        added += 1;
      }
      if (added === 0) {
        showToast('All starter coupons are already in Firestore.', 'info');
        return;
      }
      await batch.commit();
      couponsTouchedRef.current = true;
      refreshCatalog();
      showToast(`Loaded ${added} starter coupons into Firestore.`, 'success');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'coupons');
      showToast('Failed to load starter coupons.', 'error');
    }
  }, [dbCoupons, refreshCatalog, showToast]);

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
        if (test.chapter) payload.chapter = clampString(test.chapter, 120);
        if (test.topic) payload.topic = clampString(test.topic, 120);
        if (typeof test.year === 'number' && test.year >= 1990) payload.year = test.year;
        if (test.source) payload.source = clampString(test.source, 140);
        if (test.syllabusTrack) payload.syllabusTrack = test.syllabusTrack;
        if (test.syllabusUnit) payload.syllabusUnit = clampString(test.syllabusUnit, 140);
        const safePdfUrl = sanitizeSafeUrl(test.pdfUrl);
        if (safePdfUrl) payload.pdfUrl = clampString(safePdfUrl, 300);

        if (isEdit) {
          await updateDoc(ref, payload);
        } else {
          await setDoc(ref, { id, ...payload, createdAt: serverTimestamp() });
        }
        refreshCatalog();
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
    [refreshCatalog, showToast]
  );

  const deleteTest = useCallback(
    async (testId: string) => {
      try {
        sessionDeletedTestIdsRef.current.add(testId);
        await deleteDoc(doc(db, 'tests', testId));
        refreshCatalog();
        showToast('Test paper deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `tests/${testId}`);
        showToast('Failed to delete test paper.', 'error');
      }
    },
    [refreshCatalog, showToast]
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
          payload.questionType = question.questionType;
        }
        if (typeof question.positiveMarks === 'number') {
          payload.positiveMarks = Math.max(0, Math.min(20, Number(question.positiveMarks)));
        }
        if (typeof question.negativeMarks === 'number') {
          payload.negativeMarks = Math.max(0, Math.min(20, Number(question.negativeMarks)));
        }
        if (question.source) payload.source = clampString(question.source, 140);
        if (question.syllabusTrack) payload.syllabusTrack = question.syllabusTrack;
        if (question.syllabusUnit) payload.syllabusUnit = clampString(question.syllabusUnit, 140);
        if (question.classLevel) payload.classLevel = question.classLevel;
        if (question.numericalAnswer) {
          payload.numericalAnswer = clampString(question.numericalAnswer, 40);
        }

        if (isEdit) {
          await updateDoc(ref, payload);
        } else {
          await setDoc(ref, { id, ...payload, createdAt: serverTimestamp() });
        }
        refreshCatalog();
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
    [refreshCatalog, showToast]
  );

  const deleteQuestion = useCallback(
    async (questionId: string) => {
      try {
        await deleteDoc(doc(db, 'questions', questionId));
        refreshCatalog();
        showToast('Question deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `questions/${questionId}`);
        showToast('Failed to delete question.', 'error');
      }
    },
    [refreshCatalog, showToast]
  );

  const updateUserAdminFields = useCallback(
    async (uid: string, role: UserRole, status: UserStatus) => {
      try {
        await updateDoc(doc(db, 'users', uid), {
          role,
          status,
          updatedAt: serverTimestamp(),
        });
        const matched = adminUsers.find((u) => u.uid === uid);
        if (role === 'admin' && matched) {
          await setDoc(doc(db, 'admins', uid), {
            uid,
            email: clampString(matched.email || 'admin@famral.com', 200),
            grantedBy: clampString(user?.uid || 'admin', 128),
            createdAt: serverTimestamp(),
          });
        } else if (role === 'student' && uid !== user?.uid) {
          await deleteDoc(doc(db, 'admins', uid)).catch(() => undefined);
        }
        showToast('User permissions updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
        showToast('Failed to update user.', 'error');
      }
    },
    [adminUsers, showToast, user?.uid]
  );

  const updateUserAdminProfile = useCallback(
    async (
      uid: string,
      updates: { displayName: string; role: UserRole; status: UserStatus; targetExamId?: string },
      targetEmail?: string
    ) => {
      try {
        const payload: Record<string, unknown> = {
          displayName: clampString(updates.displayName || 'Student', 120),
          role: updates.role,
          status: updates.status,
          updatedAt: serverTimestamp(),
        };
        if (updates.targetExamId) {
          payload.targetExamId = sanitizeId(updates.targetExamId, 'exam');
        }
        await updateDoc(doc(db, 'users', uid), payload);
        if (updates.role === 'admin') {
          const email =
            targetEmail || adminUsers.find((u) => u.uid === uid)?.email || 'admin@famral.com';
          await setDoc(doc(db, 'admins', uid), {
            uid,
            email: clampString(email, 200),
            grantedBy: clampString(user?.uid || 'admin', 128),
            createdAt: serverTimestamp(),
          });
        } else if (updates.role === 'student' && uid !== user?.uid) {
          await deleteDoc(doc(db, 'admins', uid)).catch(() => undefined);
        }
        showToast('Account updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
        showToast('Failed to update account.', 'error');
        throw err;
      }
    },
    [adminUsers, showToast, user?.uid]
  );

  const deleteUserProfile = useCallback(
    async (uid: string) => {
      if (uid === user?.uid) {
        showToast('You cannot delete your own active admin account.', 'error');
        return;
      }
      try {
        await deleteDoc(doc(db, 'admins', uid)).catch(() => undefined);
        await deleteDoc(doc(db, 'users', uid));
        showToast('Account profile deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${uid}`);
        showToast('Failed to delete account profile.', 'error');
        throw err;
      }
    },
    [showToast, user?.uid]
  );

  const createAdminPurchase = useCallback(
    async (input: {
      targetUser: UserProfile;
      series: TestSeries;
      amount: number;
      paymentMethod: string;
      expiresAt: Date;
    }) => {
      const paymentId = sanitizeId(
        `adm_${input.targetUser.uid.slice(0, 8)}_${input.series.id}_${Date.now()}`,
        'adm'
      );
      try {
        await setDoc(doc(db, 'payments', paymentId), {
          userId: input.targetUser.uid,
          userName: clampString(input.targetUser.displayName || 'Student', 120),
          userEmail: clampString(input.targetUser.email || 'student@famral.com', 200),
          seriesId: input.series.id,
          seriesTitle: clampString(input.series.title, 160),
          examId: input.series.examId,
          amount: Math.max(0, Math.min(100000, Number(input.amount || 0))),
          currency: clampString(input.series.currency || 'INR', 8),
          status: 'completed',
          paymentMethod: clampString(input.paymentMethod || 'Admin Grant', 40),
          expiresAt: Timestamp.fromDate(input.expiresAt),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast(`Granted ${input.series.title} to ${input.targetUser.displayName}.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `payments/${paymentId}`);
        showToast('Failed to grant purchase access.', 'error');
        throw err;
      }
    },
    [showToast]
  );

  const updateAdminPurchase = useCallback(
    async (
      paymentId: string,
      updates: {
        series: TestSeries;
        amount: number;
        status: PaymentStatus;
        paymentMethod: string;
        expiresAt: Date;
      }
    ) => {
      try {
        await updateDoc(doc(db, 'payments', paymentId), {
          seriesId: updates.series.id,
          seriesTitle: clampString(updates.series.title, 160),
          examId: updates.series.examId,
          amount: Math.max(0, Math.min(100000, Number(updates.amount || 0))),
          currency: clampString(updates.series.currency || 'INR', 8),
          status: updates.status,
          paymentMethod: clampString(updates.paymentMethod || 'Razorpay', 40),
          expiresAt: Timestamp.fromDate(updates.expiresAt),
          updatedAt: serverTimestamp(),
        });
        showToast('Purchase record updated.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `payments/${paymentId}`);
        showToast('Failed to update purchase record.', 'error');
        throw err;
      }
    },
    [showToast]
  );

  const deleteAdminPurchase = useCallback(
    async (paymentId: string) => {
      try {
        await deleteDoc(doc(db, 'payments', paymentId));
        showToast('Purchase record deleted.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `payments/${paymentId}`);
        showToast('Failed to delete purchase record.', 'error');
        throw err;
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
    customQuizzes,
    customQuizzesLoaded,
    customQuizzesError,
    savedTests,
    payments,
    adminUsers,
    adminPayments,
    adminAttempts,
    coupons,
    adminCoupons,
    couponsSeededInDb,
    isTestSaved,
    isSeriesEnrolled,
    getSeriesAccessExpiry,
    getSeriesForTest,
    getSeriesForExam,
    hasTestAccess,
    hasQuestionAccess,
    completedChapterIds,
    bookmarkedFormulaKeys,
    isChapterCompleted,
    isFormulaBookmarked,
    toggleChapterCompleted,
    toggleFormulaBookmark,
    toggleSaveTest,
    enrollInSeries,
    saveOrUpdateAttempt,
    createCustomQuiz,
    updateCustomQuiz,
    deleteCustomQuiz,
    fetchCustomQuizById,
    updateTargetExam,
    updateUserProfile,
    seedCatalogToFirestore,
    upsertExam,
    deleteExam,
    upsertTestSeries,
    deleteTestSeries,
    upsertTest,
    deleteTest,
    upsertQuestion,
    deleteQuestion,
    upsertCoupon,
    toggleCouponActive,
    deleteCoupon,
    seedDefaultCoupons,
    updateUserAdminFields,
    updateUserAdminProfile,
    deleteUserProfile,
    createAdminPurchase,
    updateAdminPurchase,
    deleteAdminPurchase,
    updatePaymentStatus,
    toast,
    showToast,
    packageModal,
    openPackageModal,
    closePackageModal,
    signInModal,
    requireAuth,
    closeSignInModal,
    quizBuilderModal,
    openQuizBuilder,
    closeQuizBuilder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
