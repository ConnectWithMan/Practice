import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, CreditCard, Lock, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COMBO_SERIES_ID,
  getSeriesCoveredExamIds,
  getSeriesExamBadgeLabel,
} from '../data/seedCatalog';
import type { ExamTest, TestSeries } from '../types/exam';

interface EnrollModalProps {
  open?: boolean;
  series?: TestSeries | null;
  test?: ExamTest | null;
  onClose?: () => void;
}

export function EnrollModal({
  open: propOpen,
  series: propSeries,
  test: propTest,
  onClose: propOnClose,
}: EnrollModalProps) {
  const {
    testSeries,
    enrollInSeries,
    exams,
    user,
    signInWithGoogle,
    isSeriesEnrolled,
    getSeriesForTest,
    packageModal,
    closePackageModal,
  } = useApp();

  const isOpen = propOpen ?? Boolean(propSeries) ?? packageModal.open;
  const effectiveOpen = propOpen !== undefined ? propOpen : propSeries ? true : packageModal.open;
  const activeInitialSeries = propSeries ?? packageModal.series ?? null;
  const activeTest = propTest ?? packageModal.test ?? null;
  const handleClose = propOnClose ?? closePackageModal;

  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('');
  const [method, setMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [submitting, setSubmitting] = useState(false);

  const availablePackages = useMemo(() => {
    const published = testSeries.filter((s) => s.isPublished !== false);
    if (published.length > 0) return published;
    return testSeries;
  }, [testSeries]);

  useEffect(() => {
    if (!effectiveOpen || availablePackages.length === 0) return;

    if (activeInitialSeries && availablePackages.some((p) => p.id === activeInitialSeries.id)) {
      setSelectedSeriesId(activeInitialSeries.id);
      return;
    }

    if (activeTest) {
      const matched = getSeriesForTest(activeTest);
      if (matched && !isSeriesEnrolled(matched.id)) {
        setSelectedSeriesId(matched.id);
        return;
      }
      const coveringUnenrolled = availablePackages.find(
        (p) => !isSeriesEnrolled(p.id) && getSeriesCoveredExamIds(p).includes(activeTest.examId)
      );
      if (coveringUnenrolled) {
        setSelectedSeriesId(coveringUnenrolled.id);
        return;
      }
    }

    const firstUnenrolled = availablePackages.find((p) => !isSeriesEnrolled(p.id));
    setSelectedSeriesId((firstUnenrolled || availablePackages[0]).id);
  }, [effectiveOpen, activeInitialSeries, activeTest, availablePackages, getSeriesForTest, isSeriesEnrolled]);

  useEffect(() => {
    if (!effectiveOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [effectiveOpen, handleClose]);

  if (!effectiveOpen || !isOpen || availablePackages.length === 0) return null;

  const selectedSeries =
    availablePackages.find((p) => p.id === selectedSeriesId) || availablePackages[0];
  const selectedEnrolled = isSeriesEnrolled(selectedSeries.id);
  const selectedExamLabel = getSeriesExamBadgeLabel(selectedSeries, exams);

  const handleConfirm = async () => {
    if (selectedEnrolled) {
      handleClose();
      return;
    }
    setSubmitting(true);
    try {
      await enrollInSeries(selectedSeries, method);
      handleClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {activeTest
                  ? `Unlock: ${activeTest.title}`
                  : 'JEE 2027 Test Series Packages'}
              </span>
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 text-lg sm:text-xl font-bold text-[#242424] dark:text-white"
            >
              Choose a Package to Unlock Tests
            </h2>
            <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
              Select any package below for instant access to timed CBT mocks, official PYQs, and step-by-step solutions.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close package purchase dialog"
            className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Package Picker Cards */}
        <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Available test series packages">
          {availablePackages.map((pkg) => {
            const isSelected = pkg.id === selectedSeries.id;
            const enrolled = isSeriesEnrolled(pkg.id);
            const covered = getSeriesCoveredExamIds(pkg);
            const isCombo = pkg.id === COMBO_SERIES_ID || covered.length > 1;
            const unlocksActiveTest = Boolean(
              activeTest && covered.includes(activeTest.examId)
            );
            const examLabel = getSeriesExamBadgeLabel(pkg, exams);

            return (
              <button
                key={pkg.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedSeriesId(pkg.id)}
                className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#F5F9FE] dark:bg-[#0E2A47]/65 ring-1 ring-[#0F6CBD] dark:ring-[#479EF5]'
                    : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#1F1F1F] hover:bg-[#FAFAFA] dark:hover:bg-[#333333]'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#0F6CBD] dark:bg-[#479EF5]'
                        : 'border-[#8A8A8A] dark:border-[#6B6B6B]'
                    }`}
                  >
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#242424] dark:text-white">
                        {pkg.title}
                      </span>
                      {enrolled && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#F1FAF1] dark:bg-[#133213] text-[#107C10] dark:text-[#54B054] border border-[#9FD89F] dark:border-[#245A24]">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          Enrolled
                        </span>
                      )}
                      {!enrolled && isCombo && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5] border border-[#B4D6FA] dark:border-[#1E4B7A]">
                          <Sparkles className="w-2.5 h-2.5" />
                          Best Value · Save ₹99
                        </span>
                      )}
                      {!enrolled && !isCombo && unlocksActiveTest && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#F3F2F1] dark:bg-[#383838] text-[#424242] dark:text-[#D6D6D6]">
                          Covers this test
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                      {examLabel} · <span className="font-mono tabular-nums">{pkg.totalTests} tests</span>
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-mono tabular-nums text-base font-bold text-[#242424] dark:text-white">
                    {pkg.isFree ? 'Free' : `₹${pkg.price.toLocaleString()}`}
                  </p>
                  <p className="text-[11px] text-[#616161] dark:text-[#9E9E9E]">
                    Full season
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Package Details */}
        <div className="mt-4 rounded-md bg-[#FAFAFA] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#3D3D3D] p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#242424] dark:text-white">
              Included in {selectedSeries.title}
            </p>
            <span className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
              {selectedExamLabel} · {selectedSeries.totalTests} tests
            </span>
          </div>
          <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD] leading-relaxed">
            {selectedSeries.description}
          </p>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#E0E0E0] dark:border-[#333333]">
            {selectedSeries.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-xs text-[#242424] dark:text-[#D6D6D6]"
              >
                <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {!selectedSeries.isFree && !selectedEnrolled && (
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
              Sign in with Google to sync this package purchase across devices.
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

        <div className="mt-5 pt-4 border-t border-[#E0E0E0] dark:border-[#3D3D3D] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              {selectedEnrolled ? 'Package Status' : 'Total payable'}
            </p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
              {selectedEnrolled
                ? 'Active'
                : selectedSeries.isFree
                ? 'Free'
                : `₹${selectedSeries.price.toLocaleString()}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="fluent-btn-secondary px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={submitting || selectedEnrolled}
              onClick={() => void handleConfirm()}
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {!selectedSeries.isFree && !selectedEnrolled && <CreditCard className="w-3.5 h-3.5" />}
              <span>
                {selectedEnrolled
                  ? 'Already Enrolled'
                  : submitting
                  ? 'Processing...'
                  : selectedSeries.isFree
                  ? 'Enroll Free'
                  : 'Buy Selected Package'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
