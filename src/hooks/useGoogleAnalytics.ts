import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  getRouteAnalyticsPath,
  initGoogleAnalytics,
  setAnalyticsUser,
  trackPageView,
} from '../utils/analytics';

export function useGoogleAnalytics() {
  const { route, user } = useApp();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    void initGoogleAnalytics();
  }, []);

  useEffect(() => {
    setAnalyticsUser(user?.uid ?? null);
  }, [user?.uid]);

  useEffect(() => {
    const pagePath = getRouteAnalyticsPath(route);
    if (lastTrackedPathRef.current === pagePath) return;

    const frameId = window.requestAnimationFrame(() => {
      lastTrackedPathRef.current = pagePath;
      trackPageView(pagePath, document.title);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [route]);
}
