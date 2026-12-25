import firebaseConfig from '../../firebase-applet-config.json';
import type { AppRoute } from '../types/exam';

const GA_MEASUREMENT_ID_REGEX = /^(G|GT)-[A-Z0-9]{4,20}$/i;
const GTAG_SCRIPT_ID = 'famral-ga4-gtag-script';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let activeMeasurementId: string | null = null;
let initPromise: Promise<string | null> | null = null;
const pendingQueue: Array<() => void> = [];

function normalizeMeasurementId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toUpperCase();
  return GA_MEASUREMENT_ID_REGEX.test(trimmed) ? trimmed : null;
}

function getStaticMeasurementId(): string | null {
  const envId = normalizeMeasurementId(import.meta.env.VITE_GA_MEASUREMENT_ID);
  if (envId) return envId;

  const fbId = normalizeMeasurementId(
    (firebaseConfig as { measurementId?: string }).measurementId
  );
  return fbId;
}

function injectGtag(measurementId: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // gtag.js requires the native Arguments object in dataLayer
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }

  if (!document.getElementById(GTAG_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GTAG_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  const isHttps = window.location.protocol === 'https:';
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
    ...(isHttps ? { cookie_flags: 'SameSite=None;Secure' } : {}),
  });

  activeMeasurementId = measurementId;

  while (pendingQueue.length > 0) {
    const flush = pendingQueue.shift();
    if (flush) flush();
  }
}

export async function initGoogleAnalytics(): Promise<string | null> {
  if (activeMeasurementId) return activeMeasurementId;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const staticId = getStaticMeasurementId();
    if (staticId) {
      injectGtag(staticId);
      return staticId;
    }

    try {
      const resp = await fetch('/api/analytics/config', { method: 'GET' });
      if (!resp.ok) return null;
      const data = (await resp.json()) as { configured?: boolean; measurementId?: unknown };
      const runtimeId = normalizeMeasurementId(data.measurementId);
      if (runtimeId) {
        injectGtag(runtimeId);
        return runtimeId;
      }
    } catch {
      // Analytics config unavailable (offline or blocked) — fail silently
    }
    return null;
  })();

  return initPromise;
}

function runWithGtag(fn: () => void): void {
  if (typeof window === 'undefined') return;
  if (activeMeasurementId && typeof window.gtag === 'function') {
    fn();
    return;
  }
  if (pendingQueue.length < 50) {
    pendingQueue.push(fn);
  }
  void initGoogleAnalytics();
}

export function getRouteAnalyticsPath(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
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
      return `/test/${encodeURIComponent(route.testId)}`;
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

export function trackPageView(pagePath: string, pageTitle?: string): void {
  runWithGtag(() => {
    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle || (typeof document !== 'undefined' ? document.title : undefined),
      page_location: typeof window !== 'undefined' ? window.location.href : undefined,
    });
  });
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  runWithGtag(() => {
    window.gtag?.('event', eventName, params || {});
  });
}

export function setAnalyticsUser(userId: string | null): void {
  runWithGtag(() => {
    window.gtag?.('set', {
      user_id: userId || null,
    });
  });
}
