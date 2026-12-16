import React, { useState } from 'react';
import { Check, CreditCard, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSeriesExamBadgeLabel } from '../data/seedCatalog';
import type { TestSeries } from '../types/exam';

interface EnrollModalProps {
  series: TestSeries | null;
  onClose: () => void;
}

export function EnrollModal({ series, onClose }: EnrollModalProps) {
  const { enrollInSeries, exams, user, signInWithGoogle } = useApp();
  const [method, setMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [submitting, setSubmitting] = useState(false);

  if (!series) return null;

  const examLabel = getSeriesExamBadgeLabel(series, exams);

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await enrollInSeries(series, method);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div className="w-full max-w-lg bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_8px_16px_rgba(0,0,0,0.18)] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              {examLabel} · {series.totalTests} structured tests
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 text-lg font-semibold text-[#242424] dark:text-white"
            >
              {series.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment dialog"
            className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
          {series.description}
        </p>

        <ul className="mt-4 space-y-2 border-y border-[#E0E0E0] dark:border-[#3D3D3D] py-4">
          {series.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242424] dark:text-[#D6D6D6]">
              <Check className="w-4 h-4 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {!series.isFree && (
          <div className="mt-4">
            <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD] mb-2">
              Payment method
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['UPI', 'Card', 'NetBanking'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMethod(opt)}
                  className={`px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                    method === opt
                      ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5]'
                      : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {!user && (
          <div className="mt-4 p-3 rounded bg-[#F5F5F5] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#3D3D3D] flex items-center justify-between gap-3">
            <p className="text-xs text-[#424242] dark:text-[#D6D6D6]">
              Sign in with Google to sync this enrollment across devices.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">Total payable</p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
              {series.isFree ? 'Free' : `₹${series.price.toLocaleString()}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="fluent-btn-secondary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleConfirm()}
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {!series.isFree && <CreditCard className="w-3.5 h-3.5" />}
              <span>
                {submitting
                  ? 'Processing...'
                  : series.isFree
                  ? 'Enroll Free'
                  : 'Complete Enrollment'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
