import React from 'react';
import { StudentDashboardPage } from './StudentDashboardPage';

interface PerformancePageProps {
  initialTab?: 'analysis' | 'mistakes' | 'history';
}

export function PerformancePage({ initialTab = 'analysis' }: PerformancePageProps) {
  return <StudentDashboardPage mode="performance" initialTab={initialTab} />;
}
