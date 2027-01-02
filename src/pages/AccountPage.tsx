import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  FileText,
  Layers,
  Lock,
  LogIn,
  LogOut,
  Moon,
  Printer,
  Receipt,
  Search,
  ShieldCheck,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getSeriesCoveredExamIds, getSeriesExamBadgeLabel } from '../data/seedCatalog';
import type { PaymentRecord } from '../types/exam';
import {
  formatAccessDate,
  getDaysRemaining,
  getPaymentExpiryDate,
  isPaymentActive,
} from '../utils/access';
import { sanitizeSafeUrl } from '../utils/url';

type AccountTab = 'profile' | 'purchases';
type PurchaseFilter = 'all' | 'active' | 'inactive';

interface AccountPageProps {
  initialTab?: AccountTab;
}

function formatTimestampDate(val: unknown): string {
  if (!val) return '—';
  if (typeof val === 'object' && val !== null && 'seconds' in val) {
    return new Date((val as { seconds: number }).seconds * 1000).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
  const d = new Date(String(val));
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getTimestampMs(val: unknown): number {
  if (!val) return 0;
  if (typeof val === 'object' && val !== null && 'seconds' in val) {
    return (val as { seconds: number }).seconds * 1000;
  }
  const parsed = new Date(String(val)).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function AccountPage({ initialTab = 'profile' }: AccountPageProps) {
  const {
    user,
    profile,
    isAdmin,
    theme,
    toggleTheme,
    signInWithGoogle,
    signOut,
    exams,
    testSeries,
    payments,
    attempts,
    savedTests,
    updateUserProfile,
    openPackageModal,
    navigate,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<AccountTab>(initialTab);
  const [displayName, setDisplayName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [targetExamId, setTargetExamId] = useState('jee-main');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [purchaseQuery, setPurchaseQuery] = useState('');
  const [purchaseFilter, setPurchaseFilter] = useState<PurchaseFilter>('all');
  const [receiptPayment, setReceiptPayment] = useState<PaymentRecord | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const resolvedExamId = useMemo(() => {
    if (profile?.targetExamId && exams.some((e) => e.id === profile.targetExamId)) {
      return profile.targetExamId;
    }
    return exams[0]?.id || 'jee-main';
  }, [profile?.targetExamId, exams]);

  useEffect(() => {
    const baseName = profile?.displayName || user?.displayName || '';
    setDisplayName(baseName);
    setPhoneNumber(profile?.phoneNumber || '');
    setTargetExamId(resolvedExamId);
    setProfileError(null);
  }, [profile?.displayName, profile?.phoneNumber, user?.displayName, resolvedExamId]);

  useEffect(() => {
    setAvatarFailed(false);
  }, [profile?.photoURL, user?.photoURL]);

  useEffect(() => {
    if (!receiptPayment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReceiptPayment(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [receiptPayment]);

  const sortedPayments = useMemo(() => {
    return [...payments].sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
  }, [payments]);

  const activeSeriesList = useMemo(() => {
    const activeBySeries = new Map<string, { expiry: Date | null; payment: PaymentRecord }>();
    for (const p of sortedPayments) {
      if (!isPaymentActive(p)) continue;
      const exp = getPaymentExpiryDate(p);
      const prev = activeBySeries.get(p.seriesId);
      if (!prev || (exp && (!prev.expiry || exp > prev.expiry))) {
        activeBySeries.set(p.seriesId, { expiry: exp, payment: p });
      }
    }
    return testSeries
      .filter((s) => activeBySeries.has(s.id))
      .map((s) => {
        const entry = activeBySeries.get(s.id)!;
        return {
          series: s,
          expiresAt: entry.expiry,
          payment: entry.payment,
        };
      });
  }, [sortedPayments, testSeries]);

  const filteredPayments = useMemo(() => {
    const q = purchaseQuery.trim().toLowerCase();
    return sortedPayments.filter((p) => {
      const active = isPaymentActive(p);
      if (purchaseFilter === 'active' && !active) return false;
      if (purchaseFilter === 'inactive' && active) return false;
      if (q) {
        const hay = [
          p.seriesTitle,
          p.paymentMethod,
          p.razorpayPaymentId || '',
          p.razorpayOrderId || '',
          p.id,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sortedPayments, purchaseFilter, purchaseQuery]);

  const totalSpent = useMemo(() => {
    return sortedPayments
      .filter((p) => p.status === 'completed')
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [sortedPayments]);

  const coveredTracksCount = useMemo(() => {
    const trackSet = new Set<string>();
    for (const item of activeSeriesList) {
      for (const exId of getSeriesCoveredExamIds(item.series)) {
        trackSet.add(exId);
      }
    }
    return trackSet.size;
  }, [activeSeriesList]);

  const currentName = profile?.displayName || user?.displayName || 'Student';
  const avatarUrl = sanitizeSafeUrl(profile?.photoURL || user?.photoURL || '');
  const userInitials = useMemo(() => {
    return currentName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [currentName]);

  const targetExam = useMemo(
    () => exams.find((e) => e.id === resolvedExamId) || exams[0],
    [exams, resolvedExamId]
  );

  const hasProfileChanges =
    displayName.trim() !== (profile?.displayName || user?.displayName || '').trim() ||
    phoneNumber.trim() !== (profile?.phoneNumber || '').trim() ||
    targetExamId !== resolvedExamId;

  const isSuspended = profile?.status === 'suspended';

  const handleCopy = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(`${label} copied.`, 'info');
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      showToast('Could not copy to clipboard.', 'error');
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = displayName.trim();
    const trimmedPhone = phoneNumber.trim();
    if (trimmed.length < 1) {
      setProfileError('Please enter your display name.');
      return;
    }
    if (trimmed.length > 120) {
      setProfileError('Display name must be 120 characters or fewer.');
      return;
    }
    if (trimmedPhone && !/^\+?[0-9\s\-()]{7,20}$/.test(trimmedPhone)) {
      setProfileError('Please enter a valid mobile number (e.g. +91 98765 43210).');
      return;
    }

    setProfileError(null);
    setSavingProfile(true);
    try {
      await updateUserProfile({
        displayName: trimmed,
        phoneNumber: trimmedPhone,
        targetExamId,
      });
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : 'Unable to save profile changes right now.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const switchTab = (nextTab: AccountTab) => {
    setTab(nextTab);
    navigate({ view: 'account', tab: nextTab });
  };

  if (!user) {
    return (
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
            Famral Practice · Account &amp; Billing
          </p>
          <h1 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white">
            Account &amp; Purchases
          </h1>
        </div>

        <section className="fluent-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="text-base sm:text-lg font-semibold text-[#242424] dark:text-white">
              Sign in to manage your account and test series purchases
            </h2>
            <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
              Sign in with Google to update your profile, select your target JEE track, view active 1-year test series passes, and access Razorpay payment receipts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'test-series' })}
              className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Test Series
            </button>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In with Google</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-[#616161] dark:text-[#ADADAD] truncate">
            {user.email} · Member since {formatTimestampDate(profile?.createdAt)}
          </p>
          <h1 className="mt-1 text-2xl sm:text-[28px] font-bold tracking-tight text-[#242424] dark:text-white truncate">
            Account &amp; Purchases
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'test-series' })}
            className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Browse Test Series</span>
          </button>
          <button
            type="button"
            onClick={() => openPackageModal()}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Unlock Package</span>
          </button>
        </div>
      </div>

      {/* 4-Column Account & Billing Summary Strip */}
      <section className="fluent-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0E0E0] dark:divide-[#383838]">
        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
            <span className="font-medium">Account Status</span>
            {isSuspended ? (
              <AlertCircle className="w-4 h-4 text-[#C50F1F] dark:text-[#F1707B]" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
            )}
          </div>
          <p
            className={`mt-2 text-xl font-bold ${
              isSuspended
                ? 'text-[#C50F1F] dark:text-[#F1707B]'
                : 'text-[#242424] dark:text-white'
            }`}
          >
            {isSuspended ? 'Suspended' : 'Active'}
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">
            {isAdmin ? 'Administrator Account' : 'Verified Student Account'}
          </p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
            <span className="font-medium">Target Exam Track</span>
            <FileText className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
          </div>
          <p className="mt-2 text-xl font-bold text-[#242424] dark:text-white truncate">
            {targetExam?.shortName || 'JEE Main'}
          </p>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
            {attempts.length} attempts · {savedTests.length} saved
          </p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
            <span className="font-medium">Active Series Passes</span>
            <CheckCircle2 className="w-4 h-4 text-[#107C10] dark:text-[#54B054]" />
          </div>
          <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {activeSeriesList.length}
          </p>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
            {coveredTracksCount} exam {coveredTracksCount === 1 ? 'track' : 'tracks'} unlocked
          </p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#ADADAD]">
            <span className="font-medium">Total Purchases</span>
            <Receipt className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
          </div>
          <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            ₹{totalSpent.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
            {sortedPayments.length} {sortedPayments.length === 1 ? 'transaction' : 'transactions'}
          </p>
        </div>
      </section>

      {/* Fluent 2 Pivot Tabs */}
      <div
        role="tablist"
        aria-label="Account management sections"
        className="flex items-center gap-1 overflow-x-auto border-b border-[#E0E0E0] dark:border-[#383838]"
      >
        <button
          role="tab"
          aria-selected={tab === 'profile'}
          type="button"
          onClick={() => switchTab('profile')}
          className={`relative inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
            tab === 'profile'
              ? 'text-[#242424] dark:text-white font-semibold'
              : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
          }`}
        >
          <UserIcon
            className={`w-4 h-4 shrink-0 ${
              tab === 'profile'
                ? 'text-[#0F6CBD] dark:text-[#479EF5]'
                : 'text-[#616161] dark:text-[#ADADAD]'
            }`}
          />
          <span>Profile &amp; Preferences</span>
          {tab === 'profile' && (
            <span
              aria-hidden="true"
              className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-t bg-[#0F6CBD] dark:bg-[#479EF5]"
            />
          )}
        </button>

        <button
          role="tab"
          aria-selected={tab === 'purchases'}
          type="button"
          onClick={() => switchTab('purchases')}
          className={`relative inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
            tab === 'purchases'
              ? 'text-[#242424] dark:text-white font-semibold'
              : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white font-medium'
          }`}
        >
          <CreditCard
            className={`w-4 h-4 shrink-0 ${
              tab === 'purchases'
                ? 'text-[#0F6CBD] dark:text-[#479EF5]'
                : 'text-[#616161] dark:text-[#ADADAD]'
            }`}
          />
          <span>Purchases &amp; Subscriptions</span>
          <span className="font-mono tabular-nums text-[11px] text-[#616161] dark:text-[#ADADAD]">
            ({sortedPayments.length})
          </span>
          {tab === 'purchases' && (
            <span
              aria-hidden="true"
              className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-t bg-[#0F6CBD] dark:bg-[#479EF5]"
            />
          )}
        </button>
      </div>

      {/* ================= TAB: PROFILE & PREFERENCES ================= */}
      {tab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Editable Profile Settings */}
          <section className="lg:col-span-7 fluent-card p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-4 pb-5 border-b border-[#E0E0E0] dark:border-[#383838]">
              {avatarUrl && !avatarFailed ? (
                <img
                  src={avatarUrl}
                  alt={currentName}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-14 h-14 rounded-full object-cover border border-[#E0E0E0] dark:border-[#474747] shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#0F6CBD] text-white text-lg font-bold flex items-center justify-center shrink-0">
                  {userInitials}
                </div>
              )}

              <div className="min-w-0">
                <h2 className="text-base font-semibold text-[#242424] dark:text-white truncate">
                  {currentName}
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] truncate mt-0.5">
                  {user.email} · {isAdmin ? 'Admin' : 'Student'} ·{' '}
                  {isSuspended ? 'Suspended' : 'Active'}
                </p>
              </div>
            </div>

            <form onSubmit={(e) => void handleProfileSave(e)} className="space-y-4">
              <div>
                <label
                  htmlFor="account-display-name"
                  className="block text-xs font-semibold text-[#242424] dark:text-white mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="account-display-name"
                  type="text"
                  maxLength={120}
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    setProfileError(null);
                  }}
                  placeholder="Enter your display name"
                  className="fluent-input w-full h-10 px-3 text-sm"
                />
                <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                  Shown on your performance dashboard, certificates, and payment receipts.
                </p>
              </div>

              <div>
                <label
                  htmlFor="account-target-exam"
                  className="block text-xs font-semibold text-[#242424] dark:text-white mb-1.5"
                >
                  Target Exam Track
                </label>
                <select
                  id="account-target-exam"
                  value={targetExamId}
                  onChange={(e) => setTargetExamId(e.target.value)}
                  className="fluent-input w-full h-10 px-3 text-sm cursor-pointer"
                >
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.name} ({ex.shortName})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] text-[#616161] dark:text-[#ADADAD]">
                  Personalizes recommended papers and default drills across your dashboard.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] dark:text-white mb-1.5">
                    Verified Google Email
                  </label>
                  <div className="h-10 px-3 rounded border border-[#E0E0E0] dark:border-[#3D3D3D] bg-[#FAFAFA] dark:bg-[#1F1F1F] flex items-center justify-between gap-2 text-xs text-[#424242] dark:text-[#D6D6D6]">
                    <span className="truncate">{user.email}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="account-phone-number"
                    className="block text-xs font-semibold text-[#242424] dark:text-white mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div>
                    <input
                      id="account-phone-number"
                      type="tel"
                      inputMode="tel"
                      maxLength={20}
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        setProfileError(null);
                      }}
                      placeholder="e.g. +91 98765 43210"
                      className="fluent-input w-full h-10 px-3 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {profileError && (
                <div
                  role="alert"
                  className="p-3 rounded-md bg-[#FDF3F4] dark:bg-[#3D1B1F] border border-[#EEACB2] dark:border-[#7A2E37] text-xs text-[#C50F1F] dark:text-[#F1707B] flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{profileError}</span>
                </div>
              )}

              <div className="pt-3 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] font-mono tabular-nums">
                  Last updated {formatTimestampDate(profile?.updatedAt)}
                </p>
                <button
                  type="submit"
                  disabled={savingProfile || !hasProfileChanges}
                  className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {savingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </section>

          {/* Preferences, Subscription Shortcut & Session */}
          <section className="lg:col-span-5 fluent-card divide-y divide-[#E0E0E0] dark:divide-[#383838]">
            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Appearance Theme
                </h3>
                <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                  Currently using {theme === 'dark' ? 'Dark' : 'Light'} Mode
                </p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-[#FAA06B]" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
                <span>{theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
              </button>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Active Test Series Access
                </h3>
                <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                  {activeSeriesList.length > 0
                    ? `${activeSeriesList.length} active ${
                        activeSeriesList.length === 1 ? 'package' : 'packages'
                      } · Valid for 1 year from purchase`
                    : 'No paid test series unlocked yet'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => switchTab('purchases')}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Purchases</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Performance &amp; Analysis
                </h3>
                <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                  Review score trends, weak chapters, blunder breakdown, and mistake notebook
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'performance' })}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Open Performance</span>
              </button>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Account Session
                </h3>
                <p className="mt-0.5 text-xs text-[#616161] dark:text-[#ADADAD]">
                  Signed in via Google Authentication
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded border border-[#EEACB2] dark:border-[#7A2E37] text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ================= TAB: PURCHASES & SUBSCRIPTIONS ================= */}
      {tab === 'purchases' && (
        <div className="space-y-6">
          {/* Enrolled Series / Active Passes */}
          <section className="fluent-card overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Enrolled Series &amp; Active Passes
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                  Unlocked JEE Main, JEE Advanced, and BITSAT test series granting full access to mocks, PYQs, and solutions
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'test-series' })}
                  className="text-xs font-medium text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Browse all series
                </button>
                <button
                  type="button"
                  onClick={() => openPackageModal()}
                  className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap cursor-pointer"
                >
                  + Purchase package
                </button>
              </div>
            </div>

            {activeSeriesList.length === 0 ? (
              <div className="py-12 px-6 text-center space-y-3">
                <Lock className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
                <div>
                  <p className="text-sm font-semibold text-[#242424] dark:text-white">
                    No active series enrollments
                  </p>
                  <p className="mt-1 text-xs text-[#616161] dark:text-[#ADADAD] max-w-md mx-auto">
                    Unlock JEE Main, JEE Advanced, Combined JEE, or BITSAT 2027 Test Series for 1 year of unlimited mock tests, PYQs, and detailed solutions.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPackageModal()}
                    className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap cursor-pointer"
                  >
                    Choose a Package
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'test-series' })}
                    className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap cursor-pointer"
                  >
                    Browse Test Series
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {activeSeriesList.map(({ series, expiresAt, payment }) => {
                  const isCombo = getSeriesCoveredExamIds(series).length > 1;
                  const examLabel = getSeriesExamBadgeLabel(series, exams);
                  const daysLeft = getDaysRemaining(expiresAt);

                  return (
                    <div
                      key={series.id}
                      className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#107C10] dark:text-[#54B054] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Active</span>
                          <span aria-hidden="true" className="text-[#8A8A8A]">
                            ·
                          </span>
                          <span className="text-[#616161] dark:text-[#ADADAD] font-medium">
                            {examLabel} · {series.totalTests} tests
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#242424] dark:text-white truncate">
                          {series.title}
                        </h3>
                        {series.description && (
                          <p className="text-xs text-[#616161] dark:text-[#ADADAD] line-clamp-2 max-w-2xl">
                            {series.description}
                          </p>
                        )}
                        <p className="text-xs font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                          {expiresAt
                            ? `Valid until ${formatAccessDate(expiresAt)}${
                                daysLeft !== null ? ` (${daysLeft} days remaining)` : ''
                              }`
                            : 'Active pass'}
                          {' · '}
                          Paid ₹{Number(payment.amount || 0).toLocaleString('en-IN')} via{' '}
                          {payment.paymentMethod}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setReceiptPayment(payment)}
                          className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>Receipt</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            isCombo
                              ? navigate({ view: 'mock-tests' })
                              : navigate({ view: 'exam-detail', examId: series.examId, tab: 'mocks' })
                          }
                          className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Open Tests</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Complete Order & Payment History Ledger */}
          <section className="fluent-card overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
                  Order &amp; Payment History
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                  All completed, expired, and refunded transactions linked to {user.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={purchaseQuery}
                    onChange={(e) => setPurchaseQuery(e.target.value)}
                    placeholder="Search package or Razorpay ID..."
                    aria-label="Search payment history"
                    className="fluent-input h-8 pl-8 pr-3 text-xs w-56"
                  />
                </div>

                <div
                  role="group"
                  aria-label="Filter purchases by status"
                  className="inline-flex items-center p-0.5 rounded-md bg-[#F0F0F0] dark:bg-[#1F1F1F] border border-[#E0E0E0] dark:border-[#383838]"
                >
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'active', label: 'Active' },
                      { id: 'inactive', label: 'Past' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPurchaseFilter(item.id)}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        purchaseFilter === item.id
                          ? 'bg-white dark:bg-[#2E2E2E] text-[#242424] dark:text-white shadow-xs'
                          : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredPayments.length === 0 ? (
              <div className="py-12 px-6 text-center space-y-2">
                <Receipt className="w-7 h-7 text-[#616161] dark:text-[#ADADAD] mx-auto" />
                <p className="text-sm font-semibold text-[#242424] dark:text-white">
                  {sortedPayments.length === 0
                    ? 'No transactions recorded yet'
                    : 'No transactions matched your filter'}
                </p>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
                  {sortedPayments.length === 0
                    ? 'When you purchase a test series package, your Razorpay payment confirmation and receipt will appear here.'
                    : 'Try clearing your search query or switching the status filter.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-[13px]">
                  <thead>
                    <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                      <th className="text-left px-5 py-2.5 font-semibold">Date</th>
                      <th className="text-left px-3 py-2.5 font-semibold">Package</th>
                      <th className="text-left px-3 py-2.5 font-semibold">Payment Details</th>
                      <th className="text-left px-3 py-2.5 font-semibold">Status &amp; Validity</th>
                      <th className="text-right px-3 py-2.5 font-semibold">Amount</th>
                      <th className="text-right px-5 py-2.5 font-semibold">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                    {filteredPayments.map((p) => {
                      const active = isPaymentActive(p);
                      const exp = getPaymentExpiryDate(p);
                      const refId = p.razorpayPaymentId || p.razorpayOrderId || p.id;
                      const seriesObj = testSeries.find((s) => s.id === p.seriesId);

                      return (
                        <tr
                          key={p.id}
                          className="hover:bg-[#FAFAFA] dark:hover:bg-[#292929] transition-colors"
                        >
                          <td className="px-5 py-3 font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6] whitespace-nowrap">
                            {formatTimestampDate(p.createdAt)}
                          </td>
                          <td className="px-3 py-3 min-w-[200px]">
                            <p className="font-semibold text-[#242424] dark:text-white">
                              {p.seriesTitle}
                            </p>
                            <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                              {p.examId.toUpperCase()}
                            </p>
                          </td>
                          <td className="px-3 py-3 text-xs">
                            <p className="text-[#242424] dark:text-white font-medium">
                              {p.paymentMethod}
                            </p>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-mono text-[#616161] dark:text-[#ADADAD]">
                              <span className="truncate max-w-[160px]">{refId}</span>
                              <button
                                type="button"
                                onClick={() => void handleCopy(p.id, refId, 'Reference ID')}
                                aria-label="Copy reference ID"
                                className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer shrink-0"
                              >
                                {copiedKey === p.id ? (
                                  <Check className="w-3 h-3 text-[#107C10] dark:text-[#54B054]" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </td>
                          <td className="px-3 py-3 text-xs whitespace-nowrap">
                            {p.status === 'refunded' ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-[#BC4B09] dark:text-[#F4A261]">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>Refunded</span>
                              </span>
                            ) : active ? (
                              <div className="space-y-0.5">
                                <span className="inline-flex items-center gap-1 font-semibold text-[#107C10] dark:text-[#54B054]">
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                  <span>Active</span>
                                </span>
                                <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                                  Until {formatAccessDate(exp)}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-0.5">
                                <span className="inline-flex items-center gap-1 font-semibold text-[#616161] dark:text-[#ADADAD]">
                                  <Lock className="w-3.5 h-3.5 shrink-0" />
                                  <span>Expired</span>
                                </span>
                                <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                                  Ended {formatAccessDate(exp)}
                                </p>
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white whitespace-nowrap">
                            ₹{Number(p.amount || 0).toLocaleString('en-IN')}
                          </td>
                          <td className="px-5 py-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setReceiptPayment(p)}
                                className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                              >
                                Receipt
                              </button>
                              {!active && seriesObj && (
                                <button
                                  type="button"
                                  onClick={() => openPackageModal({ series: seriesObj })}
                                  className="text-xs font-semibold text-[#107C10] dark:text-[#54B054] hover:underline cursor-pointer"
                                >
                                  Renew
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================= TRANSACTION RECEIPT MODAL ================= */}
      {receiptPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:static print:bg-transparent print:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReceiptPayment(null);
          }}
        >
          <div className="w-full max-w-lg bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-6 space-y-5 print:shadow-none print:border-[#D1D1D1]">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E0E0E0] dark:border-[#383838]">
              <div>
                <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                  Famral Practice · Payment Receipt
                </p>
                <h2
                  id="receipt-modal-title"
                  className="mt-1 text-lg font-bold text-[#242424] dark:text-white"
                >
                  {receiptPayment.seriesTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReceiptPayment(null)}
                aria-label="Close receipt modal"
                className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer print:hidden"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="divide-y divide-[#EBEBEB] dark:divide-[#383838] text-xs">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#616161] dark:text-[#ADADAD]">Receipt / Record ID</dt>
                <dd className="font-mono text-[#242424] dark:text-white text-right break-all">
                  {receiptPayment.id}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#616161] dark:text-[#ADADAD]">Student</dt>
                <dd className="text-[#242424] dark:text-white font-medium text-right">
                  {receiptPayment.userName} · {receiptPayment.userEmail}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#616161] dark:text-[#ADADAD]">Purchase Date</dt>
                <dd className="font-mono tabular-nums text-[#242424] dark:text-white">
                  {formatTimestampDate(receiptPayment.createdAt)}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#616161] dark:text-[#ADADAD]">Access Validity</dt>
                <dd className="font-mono tabular-nums text-[#242424] dark:text-white">
                  {receiptPayment.status === 'refunded'
                    ? 'Refunded'
                    : `Valid until ${formatAccessDate(getPaymentExpiryDate(receiptPayment))}`}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#616161] dark:text-[#ADADAD]">Payment Method</dt>
                <dd className="text-[#242424] dark:text-white font-medium">
                  {receiptPayment.paymentMethod}
                </dd>
              </div>
              {receiptPayment.razorpayPaymentId && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#616161] dark:text-[#ADADAD]">Razorpay Payment ID</dt>
                  <dd className="font-mono text-[#242424] dark:text-white">
                    {receiptPayment.razorpayPaymentId}
                  </dd>
                </div>
              )}
              {receiptPayment.razorpayOrderId && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#616161] dark:text-[#ADADAD]">Razorpay Order ID</dt>
                  <dd className="font-mono text-[#242424] dark:text-white">
                    {receiptPayment.razorpayOrderId}
                  </dd>
                </div>
              )}
              <div className="py-3 flex items-center justify-between gap-4 text-sm font-bold">
                <dt className="text-[#242424] dark:text-white">Amount Paid</dt>
                <dd className="font-mono tabular-nums text-[#107C10] dark:text-[#54B054]">
                  {receiptPayment.currency || 'INR'} ₹
                  {Number(receiptPayment.amount || 0).toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#E0E0E0] dark:border-[#383838] flex items-center justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 text-xs whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setReceiptPayment(null)}
                className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
