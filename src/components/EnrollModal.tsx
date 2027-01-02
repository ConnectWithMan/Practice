import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  HelpCircle,
  Lock,
  LogIn,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COMBO_SERIES_ID,
  getSeriesCoveredExamIds,
  getSeriesExamBadgeLabel,
} from '../data/seedCatalog';
import { formatAccessDate } from '../utils/access';
import { trackAnalyticsEvent } from '../utils/analytics';
import { evaluateCoupon, normalizeCouponCode } from '../utils/coupons';
import {
  loadRazorpayCheckout,
  loadRazorpayLogoDataUri,
  RAZORPAY_BRAND_NAME,
} from '../utils/razorpay';
import type { ExamTest, TestSeries } from '../types/exam';

interface EnrollModalProps {
  open?: boolean;
  series?: TestSeries | null;
  test?: ExamTest | null;
  onClose?: () => void;
}

interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  series: {
    id: string;
    title: string;
    examId: string;
    price: number;
    currency: string;
  };
  error?: string;
  code?: string;
}

interface VerifyPaymentResponse {
  verified: boolean;
  orderId: string;
  paymentId: string;
  seriesId: string;
  seriesTitle: string;
  examId: string;
  amount: number;
  couponCode?: string | null;
  discountAmount?: number;
  currency: string;
  paymentMethod: string;
  accessDays?: number;
  expiresAtIso?: string;
  error?: string;
}

async function parseApiResponse<T>(resp: Response): Promise<T> {
  const rawText = await resp.text();
  let parsed: (T & { error?: string }) | null = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText) as T & { error?: string };
    } catch {
      parsed = null;
    }
  }

  if (!parsed) {
    if (resp.status === 404) {
      throw new Error(
        'Payment API endpoint is unavailable on this deployment (HTTP 404). Redeploy with backend API routes enabled and Razorpay secrets configured.'
      );
    }
    throw new Error(
      `Payment server returned an unexpected response (HTTP ${resp.status}). Please try again.`
    );
  }

  return parsed;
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
    profile,
    signInWithGoogle,
    isSeriesEnrolled,
    getSeriesAccessExpiry,
    getSeriesForTest,
    packageModal,
    closePackageModal,
    showToast,
    coupons,
  } = useApp();

  const effectiveOpen =
    propOpen !== undefined ? propOpen : propSeries ? true : packageModal.open;
  const activeInitialSeries = propSeries ?? packageModal.series ?? null;
  const activeTest = propTest ?? packageModal.test ?? null;
  const handleClose = propOnClose ?? closePackageModal;

  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('');
  const [signingIn, setSigningIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  const availablePackages = useMemo(() => {
    const published = testSeries.filter((s) => s.isPublished !== false);
    if (published.length > 0) return published;
    return testSeries;
  }, [testSeries]);

  useEffect(() => {
    if (!effectiveOpen || availablePackages.length === 0) return;
    setCheckoutError(null);
    setCouponError(null);
    setCouponInput('');
    setAppliedCouponCode('');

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
  }, [
    effectiveOpen,
    activeInitialSeries,
    activeTest,
    availablePackages,
    getSeriesForTest,
    isSeriesEnrolled,
  ]);

  useEffect(() => {
    if (!effectiveOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [effectiveOpen, submitting, handleClose]);

  if (!effectiveOpen || availablePackages.length === 0) return null;

  const selectedSeries =
    availablePackages.find((p) => p.id === selectedSeriesId) || availablePackages[0];
  const selectedEnrolled = isSeriesEnrolled(selectedSeries.id);
  const selectedExpiry = getSeriesAccessExpiry(selectedSeries.id);
  const selectedExamLabel = getSeriesExamBadgeLabel(selectedSeries, exams);
  const isSuspended = profile?.status === 'suspended';

  const couponEval = appliedCouponCode
    ? evaluateCoupon(appliedCouponCode, selectedSeries.id, selectedSeries.price, coupons)
    : null;
  const activeCoupon = couponEval?.valid ? couponEval : null;
  const finalPayablePrice =
    !selectedSeries.isFree && activeCoupon ? activeCoupon.finalPrice : selectedSeries.price;

  const handleApplyCoupon = (raw?: string) => {
    const code = normalizeCouponCode(raw ?? couponInput);
    if (!code) {
      setCouponError('Enter a coupon code to apply.');
      return;
    }
    const result = evaluateCoupon(code, selectedSeries.id, selectedSeries.price, coupons);
    if (!result.valid) {
      setCouponError(result.error || 'Coupon code is not valid.');
      setAppliedCouponCode('');
      return;
    }
    setCouponInput(result.code);
    setAppliedCouponCode(result.code);
    setCouponError(null);
    showToast(`Coupon ${result.code} applied — you save ₹${result.discountAmount}.`, 'success');
  };

  const handleRemoveCoupon = () => {
    setAppliedCouponCode('');
    setCouponInput('');
    setCouponError(null);
  };

  const handleSignIn = async () => {
    setCheckoutError(null);
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const handleConfirm = async () => {
    if (selectedEnrolled) {
      handleClose();
      return;
    }

    if (!user) {
      await handleSignIn();
      return;
    }

    if (isSuspended) {
      setCheckoutError('Your account is currently suspended. Contact support to restore access.');
      return;
    }

    setCheckoutError(null);

    if (selectedSeries.isFree || selectedSeries.price <= 0) {
      setSubmitting(true);
      try {
        await enrollInSeries(selectedSeries, 'Free Access');
        handleClose();
      } catch (err) {
        setCheckoutError(err instanceof Error ? err.message : 'Unable to complete enrollment.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(true);
    try {
      const [, logoDataUri] = await Promise.all([
        loadRazorpayCheckout(),
        loadRazorpayLogoDataUri(),
      ]);
      const idToken = await user.getIdToken();

      const orderResp = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          seriesId: selectedSeries.id,
          ...(activeCoupon ? { couponCode: activeCoupon.code } : {}),
        }),
      });

      const orderData = await parseApiResponse<CreateOrderResponse>(orderResp);
      if (!orderResp.ok || !orderData.orderId) {
        throw new Error(
          orderData.error || 'Unable to start Razorpay checkout. Please try again.'
        );
      }

      if (!window.Razorpay) {
        throw new Error('Razorpay Checkout is unavailable in this browser.');
      }

      const expectedPaise = Math.round(finalPayablePrice * 100);
      if (Number(orderData.amount) !== expectedPaise) {
        throw new Error(
          `Order amount mismatch (expected ₹${finalPayablePrice}, received ₹${(
            Number(orderData.amount) / 100
          ).toLocaleString()}). Please refresh and try again.`
        );
      }

      trackAnalyticsEvent('begin_checkout', {
        currency: orderData.currency || 'INR',
        value: finalPayablePrice,
        ...(activeCoupon ? { coupon: activeCoupon.code } : {}),
        items: [
          {
            item_id: selectedSeries.id,
            item_name: selectedSeries.title,
            item_category: selectedSeries.examId,
            price: finalPayablePrice,
            quantity: 1,
          },
        ],
      });

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: RAZORPAY_BRAND_NAME,
        description: selectedSeries.title,
        image: logoDataUri,
        order_id: orderData.orderId,
        prefill: {
          name: profile?.displayName || user.displayName || '',
          email: user.email || '',
          ...(profile?.phoneNumber ? { contact: profile.phoneNumber } : {}),
        },
        notes: {
          seriesId: selectedSeries.id,
          userId: user.uid,
        },
        theme: {
          color: '#0F6CBD',
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
          },
        },
        handler: async (rzpResponse) => {
          try {
            const freshToken = await user.getIdToken();
            const verifyResp = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${freshToken}`,
              },
              body: JSON.stringify({
                seriesId: selectedSeries.id,
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
              }),
            });

            const verifyData = await parseApiResponse<VerifyPaymentResponse>(verifyResp);
            if (!verifyResp.ok || !verifyData.verified) {
              throw new Error(
                verifyData.error || 'Payment verification failed. Please contact support.'
              );
            }

            await enrollInSeries(selectedSeries, verifyData.paymentMethod || 'Razorpay', {
              razorpayOrderId: verifyData.orderId,
              razorpayPaymentId: verifyData.paymentId,
              amount: verifyData.amount,
              couponCode: verifyData.couponCode || undefined,
              discountAmount:
                typeof verifyData.discountAmount === 'number'
                  ? verifyData.discountAmount
                  : undefined,
              expiresAt: verifyData.expiresAtIso,
            });
            handleClose();
          } catch (verifyErr) {
            const msg =
              verifyErr instanceof Error
                ? verifyErr.message
                : 'Payment verification failed. Please contact support.';
            setCheckoutError(msg);
            showToast(msg, 'error');
          } finally {
            setSubmitting(false);
          }
        },
      });

      rzp.on('payment.failed', (failure) => {
        const reason =
          failure?.error?.description ||
          failure?.error?.reason ||
          'Payment failed in Razorpay. Please try again.';
        setCheckoutError(reason);
        showToast(reason, 'error');
        setSubmitting(false);
      });

      rzp.open();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to start payment. Please try again.';
      setCheckoutError(msg);
      showToast(msg, 'error');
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
        if (e.target === e.currentTarget && !submitting) handleClose();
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
              Select a package below and pay securely with Razorpay after signing in with Google.
            </p>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={handleClose}
            aria-label="Close package purchase dialog"
            className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer shrink-0 disabled:opacity-50"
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
                onClick={() => {
                  setSelectedSeriesId(pkg.id);
                  setCheckoutError(null);
                }}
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
                          Best Value · Save ₹199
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
                    1-Year Access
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

        {/* Mandatory Sign-In Before Purchase Gate OR Verified Razorpay Info */}
        {!user ? (
          <div className="mt-4 p-3.5 rounded-md bg-[#FFF8F0] dark:bg-[#2F2112] border border-[#F3D2A2] dark:border-[#6B4B1F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <LogIn className="w-4 h-4 text-[#BC4B09] dark:text-[#F4A261] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#242424] dark:text-white">
                  Sign in required before making a purchase
                </p>
                <p className="mt-0.5 text-xs text-[#424242] dark:text-[#D6D6D6]">
                  Sign in with your Google account so your Razorpay purchase and unlocked test series remain linked to your profile.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void handleSignIn()}
              className="fluent-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{signingIn ? 'Signing in...' : 'Sign In with Google'}</span>
            </button>
          </div>
        ) : !selectedEnrolled && !selectedSeries.isFree ? (
          <div className="mt-4 p-3.5 rounded-md bg-[#F5F9FE] dark:bg-[#162536] border border-[#B4D6FA] dark:border-[#244A73] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#242424] dark:text-white">
                  Secured by Razorpay Checkout
                </p>
                <p className="mt-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                  Pay via UPI, Credit/Debit Card, NetBanking, or Wallets · Account:{' '}
                  <span className="font-medium text-[#242424] dark:text-white">
                    {user.email || user.displayName}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {!selectedEnrolled && !selectedSeries.isFree && (
          <div className="mt-4 rounded-md border border-[#E0E0E0] dark:border-[#3D3D3D] bg-[#FAFAFA] dark:bg-[#1F1F1F] p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#242424] dark:text-white">
                <Tag className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                <span>Apply Coupon Code</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {coupons
                  .filter(
                    (r) =>
                      r.showInCheckout !== false &&
                      (!r.allowedSeriesIds ||
                        r.allowedSeriesIds.length === 0 ||
                        r.allowedSeriesIds.includes(selectedSeries.id))
                  )
                  .slice(0, 4)
                  .map((r) => (
                  <button
                    key={r.code}
                    type="button"
                    disabled={submitting}
                    onClick={() => handleApplyCoupon(r.code)}
                    className={`px-2 py-0.5 rounded border text-[10.5px] font-mono font-semibold transition-colors cursor-pointer ${
                      activeCoupon?.code === r.code
                        ? 'border-[#107C10] dark:border-[#54B054] bg-[#F1FAF1] dark:bg-[#133213] text-[#107C10] dark:text-[#54B054]'
                        : 'border-[#D1D1D1] dark:border-[#474747] bg-white dark:bg-[#292929] text-[#424242] dark:text-[#D6D6D6] hover:border-[#0F6CBD] dark:hover:border-[#479EF5]'
                    }`}
                  >
                    {r.code} ({r.label})
                  </button>
                ))}
              </div>
            </div>

            {activeCoupon ? (
              <div className="flex items-center justify-between gap-2 rounded border border-[#9FD89F] dark:border-[#245A24] bg-[#F1FAF1] dark:bg-[#133213]/70 px-3 py-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0" />
                  <span className="text-[#0B5A0B] dark:text-[#9FD89F] truncate">
                    <span className="font-mono font-bold">{activeCoupon.code}</span> applied ·
                    Saving <span className="font-mono font-bold">₹{activeCoupon.discountAmount}</span>
                  </span>
                </div>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleRemoveCoupon}
                  className="text-[11px] font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:underline shrink-0 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={couponInput}
                  disabled={submitting}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponError) setCouponError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleApplyCoupon();
                    }
                  }}
                  placeholder="Enter code (e.g. PREP100)"
                  aria-label="Coupon code"
                  className="fluent-input h-8 px-2.5 text-xs font-mono uppercase flex-1 min-w-0"
                />
                <button
                  type="button"
                  disabled={submitting || !couponInput.trim()}
                  onClick={() => handleApplyCoupon()}
                  className="fluent-btn-secondary h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
            )}

            {couponError && (
              <p className="text-[11px] text-[#C50F1F] dark:text-[#F1707B]">{couponError}</p>
            )}
            {appliedCouponCode && couponEval && !couponEval.valid && !couponError && (
              <p className="text-[11px] text-[#BC4B09] dark:text-[#F4A261]">
                {couponEval.error} Select a qualifying series or choose another code.
              </p>
            )}
          </div>
        )}

        {checkoutError && (
          <div
            role="alert"
            className="mt-3 p-3 rounded-md bg-[#FDF3F4] dark:bg-[#3D1B1F] border border-[#EEACB2] dark:border-[#7A2E37] text-xs text-[#C50F1F] dark:text-[#F1707B] flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{checkoutError}</span>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-[#E0E0E0] dark:border-[#3D3D3D] flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              {selectedEnrolled
                ? selectedExpiry
                  ? `Active until ${formatAccessDate(selectedExpiry)}`
                  : 'Package Status'
                : activeCoupon
                ? `Total after ${activeCoupon.code} · 1-Year Access`
                : 'Total payable · 1-Year Access'}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
                {selectedEnrolled
                  ? 'Active'
                  : selectedSeries.isFree
                  ? 'Free'
                  : `₹${finalPayablePrice.toLocaleString()}`}
              </p>
              {!selectedEnrolled && !selectedSeries.isFree && activeCoupon && (
                <span className="font-mono tabular-nums text-xs text-[#616161] dark:text-[#9E9E9E] line-through">
                  ₹{selectedSeries.price.toLocaleString()}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.famral.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="fluent-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Help</span>
            </a>
            {!user ? (
              <button
                type="button"
                disabled={signingIn}
                onClick={() => void handleSignIn()}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{signingIn ? 'Signing in...' : 'Sign In to Purchase'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting || selectedEnrolled}
                onClick={() => void handleConfirm()}
                className="fluent-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {!selectedSeries.isFree && !selectedEnrolled && (
                  <CreditCard className="w-3.5 h-3.5" />
                )}
                <span>
                  {selectedEnrolled
                    ? 'Already Enrolled'
                    : submitting
                    ? 'Opening Razorpay...'
                    : selectedSeries.isFree
                    ? 'Enroll Free'
                    : 'Pay with Razorpay'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
