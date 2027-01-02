import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarPlus,
  Edit3,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  formatAccessDate,
  getDaysRemaining,
  getOneYearFrom,
  getPaymentExpiryDate,
  isPaymentActive,
  isPaymentExpired,
  toDateInputValue,
} from '../../utils/access';
import type { PaymentRecord, PaymentStatus, UserProfile } from '../../types/exam';

interface AdminPurchasesManagerProps {
  grantTargetUser?: UserProfile | null;
  onClearGrantTarget?: () => void;
}

type StatusFilter = 'all' | 'active' | 'expired' | 'refunded';

function parseDateInputToEndOfDay(dateStr: string): Date {
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59, 999);
  }
  return getOneYearFrom();
}

export function AdminPurchasesManager({
  grantTargetUser,
  onClearGrantTarget,
}: AdminPurchasesManagerProps) {
  const {
    adminUsers,
    adminPayments,
    testSeries,
    createAdminPurchase,
    updateAdminPurchase,
    deleteAdminPurchase,
    updatePaymentStatus,
  } = useApp();

  const [queryText, setQueryText] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const [showGrantModal, setShowGrantModal] = useState(false);
  const [grantForm, setGrantForm] = useState({
    userId: '',
    seriesId: '',
    amount: 499,
    paymentMethod: 'Admin Grant',
    expiryDate: toDateInputValue(getOneYearFrom()),
  });

  const [editingPayment, setEditingPayment] = useState<PaymentRecord | null>(null);
  const [editForm, setEditForm] = useState({
    seriesId: '',
    amount: 499,
    status: 'completed' as PaymentStatus,
    paymentMethod: 'Razorpay',
    expiryDate: '',
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (grantTargetUser && testSeries.length > 0) {
      const defaultSeries = testSeries[0];
      setGrantForm({
        userId: grantTargetUser.uid,
        seriesId: defaultSeries.id,
        amount: defaultSeries.isFree ? 0 : defaultSeries.price,
        paymentMethod: 'Admin Grant',
        expiryDate: toDateInputValue(getOneYearFrom()),
      });
      setShowGrantModal(true);
    }
  }, [grantTargetUser, testSeries]);

  const metrics = useMemo(() => {
    const now = Date.now();
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
    let netRevenue = 0;
    let activeCount = 0;
    let expiringSoonCount = 0;
    let refundedOrExpiredCount = 0;

    for (const p of adminPayments) {
      if (p.status === 'completed') {
        netRevenue += p.amount;
      }
      if (isPaymentActive(p, now)) {
        activeCount += 1;
        const exp = getPaymentExpiryDate(p);
        if (exp && exp.getTime() - now <= thirtyDaysMs) {
          expiringSoonCount += 1;
        }
      } else {
        refundedOrExpiredCount += 1;
      }
    }

    return {
      netRevenue,
      activeCount,
      expiringSoonCount,
      refundedOrExpiredCount,
    };
  }, [adminPayments]);

  const filteredPayments = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    const now = Date.now();
    return adminPayments.filter((p) => {
      const active = isPaymentActive(p, now);
      const expired = isPaymentExpired(p, now);
      if (statusFilter === 'active' && !active) return false;
      if (statusFilter === 'expired' && !expired) return false;
      if (statusFilter === 'refunded' && p.status !== 'refunded') return false;
      if (!q) return true;
      return (
        p.userName.toLowerCase().includes(q) ||
        p.userEmail.toLowerCase().includes(q) ||
        p.seriesTitle.toLowerCase().includes(q) ||
        p.paymentMethod.toLowerCase().includes(q) ||
        (p.razorpayPaymentId && p.razorpayPaymentId.toLowerCase().includes(q)) ||
        (p.razorpayOrderId && p.razorpayOrderId.toLowerCase().includes(q)) ||
        (p.couponCode && p.couponCode.toLowerCase().includes(q))
      );
    });
  }, [adminPayments, queryText, statusFilter]);

  const openNewGrantModal = () => {
    const firstUser = adminUsers[0];
    const firstSeries = testSeries[0];
    setGrantForm({
      userId: firstUser?.uid || '',
      seriesId: firstSeries?.id || '',
      amount: firstSeries ? (firstSeries.isFree ? 0 : firstSeries.price) : 499,
      paymentMethod: 'Admin Grant',
      expiryDate: toDateInputValue(getOneYearFrom()),
    });
    setShowGrantModal(true);
  };

  const closeGrantModal = () => {
    setShowGrantModal(false);
    onClearGrantTarget?.();
  };

  const openEditModal = (p: PaymentRecord) => {
    const exp = getPaymentExpiryDate(p) || getOneYearFrom();
    setEditingPayment(p);
    setConfirmDeleteId(null);
    setEditForm({
      seriesId: p.seriesId,
      amount: p.amount,
      status: p.status,
      paymentMethod: p.paymentMethod,
      expiryDate: toDateInputValue(exp),
    });
  };

  const handleGrantSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetUser = adminUsers.find((u) => u.uid === grantForm.userId);
    const series = testSeries.find((s) => s.id === grantForm.seriesId);
    if (!targetUser || !series) return;

    setSaving(true);
    try {
      await createAdminPurchase({
        targetUser,
        series,
        amount: Number(grantForm.amount) || 0,
        paymentMethod: grantForm.paymentMethod,
        expiresAt: parseDateInputToEndOfDay(grantForm.expiryDate),
      });
      closeGrantModal();
    } finally {
      setSaving(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPayment) return;
    const series =
      testSeries.find((s) => s.id === editForm.seriesId) || {
        id: editingPayment.seriesId,
        examId: editingPayment.examId,
        title: editingPayment.seriesTitle,
        description: '',
        price: editingPayment.amount,
        currency: editingPayment.currency,
        isFree: editingPayment.amount === 0,
        totalTests: 1,
        highlights: [],
        featured: false,
        isPublished: true,
      };

    setSaving(true);
    try {
      await updateAdminPurchase(editingPayment.id, {
        series,
        amount: Number(editForm.amount) || 0,
        status: editForm.status,
        paymentMethod: editForm.paymentMethod,
        expiresAt: parseDateInputToEndOfDay(editForm.expiryDate),
      });
      setEditingPayment(null);
    } finally {
      setSaving(false);
    }
  };

  const handleExtendOneYear = async (p: PaymentRecord) => {
    const currentExp = getPaymentExpiryDate(p);
    const baseDate =
      currentExp && currentExp.getTime() > Date.now() ? currentExp : new Date();
    const nextExp = getOneYearFrom(baseDate);
    const series = testSeries.find((s) => s.id === p.seriesId) || {
      id: p.seriesId,
      examId: p.examId,
      title: p.seriesTitle,
      description: '',
      price: p.amount,
      currency: p.currency,
      isFree: p.amount === 0,
      totalTests: 1,
      highlights: [],
      featured: false,
      isPublished: true,
    };
    setSaving(true);
    try {
      await updateAdminPurchase(p.id, {
        series,
        amount: p.amount,
        status: 'completed',
        paymentMethod: p.paymentMethod,
        expiresAt: nextExp,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (paymentId: string) => {
    setSaving(true);
    try {
      await deleteAdminPurchase(paymentId);
      setConfirmDeleteId(null);
      if (editingPayment?.id === paymentId) {
        setEditingPayment(null);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Net Revenue</p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#107C10] dark:text-[#54B054]">
            ₹{metrics.netRevenue.toLocaleString()}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Active 1-Yr Passes
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {metrics.activeCount}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Expiring ≤ 30 Days
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#BC4B09] dark:text-[#F4A261]">
            {metrics.expiringSoonCount}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Expired / Refunded
          </p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
            {metrics.refundedOrExpiredCount}
          </p>
        </div>
      </div>

      {/* Purchases Ledger */}
      <div className="fluent-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Purchases &amp; 1-Year Access Management
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Grant manual passes, edit series or expiry dates, extend validity by 1 year, or process refunds
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search student, series, Razorpay ID..."
                aria-label="Search purchases"
                className="fluent-input h-8 pl-8 pr-3 text-xs w-56 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter purchases by status"
              className="fluent-input h-8 px-2.5 text-xs"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="refunded">Refunded</option>
            </select>

            <button
              type="button"
              disabled={adminUsers.length === 0 || testSeries.length === 0}
              onClick={openNewGrantModal}
              className="fluent-btn-primary inline-flex items-center gap-1.5 h-8 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Grant 1-Year Access</span>
            </button>
          </div>
        </div>

        {filteredPayments.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
            {adminPayments.length === 0
              ? 'No test series purchases or enrollments recorded yet.'
              : 'No purchase records match your search or filter.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Student</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Series</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Amount</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Method / Reference</th>
                  <th className="text-left px-4 py-2.5 font-semibold">1-Year Validity</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {filteredPayments.map((p) => {
                  const active = isPaymentActive(p);
                  const expired = isPaymentExpired(p);
                  const expDate = getPaymentExpiryDate(p);
                  const daysLeft = getDaysRemaining(expDate);
                  return (
                    <tr
                      key={p.id}
                      className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                    >
                      <td className="px-5 py-3">
                        <p className="font-semibold text-[#242424] dark:text-white">{p.userName}</p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">
                          {p.userEmail}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-[#424242] dark:text-[#D6D6D6]">
                        <p className="font-medium text-[#242424] dark:text-white">
                          {p.seriesTitle}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                          Purchased {formatAccessDate(p.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                        {p.amount === 0 ? 'Free' : `₹${p.amount.toLocaleString()}`}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                        <p>{p.paymentMethod}</p>
                        {p.razorpayPaymentId && (
                          <p className="font-mono text-[11px] text-[#707070] dark:text-[#9E9E9E]">
                            {p.razorpayPaymentId}
                          </p>
                        )}
                        {p.couponCode && (
                          <p className="font-mono tabular-nums text-[11px] text-[#0F6CBD] dark:text-[#479EF5]">
                            Coupon: {p.couponCode}
                            {p.discountAmount && p.discountAmount > 0
                              ? ` (-₹${p.discountAmount.toLocaleString()})`
                              : ''}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <p
                          className={`font-semibold ${
                            p.status === 'refunded'
                              ? 'text-[#C50F1F] dark:text-[#F1707B]'
                              : active
                              ? 'text-[#107C10] dark:text-[#54B054]'
                              : 'text-[#BC4B09] dark:text-[#F4A261]'
                          }`}
                        >
                          {p.status === 'refunded'
                            ? 'Refunded'
                            : active
                            ? `Active · ${daysLeft ?? 365}d left`
                            : expired
                            ? 'Expired'
                            : 'Completed'}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                          Until {formatAccessDate(expDate)}
                        </p>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => void handleExtendOneYear(p)}
                            title="Extend access by 1 year"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-[#0F6CBD] dark:text-[#479EF5] hover:bg-[#EBF3FC] dark:hover:bg-[#0E2A47] whitespace-nowrap cursor-pointer disabled:opacity-50"
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                            <span>+1 Yr</span>
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => openEditModal(p)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-[#242424] dark:text-white hover:bg-[#EAEAEA] dark:hover:bg-[#383838] whitespace-nowrap cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          {p.status === 'completed' ? (
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => void updatePaymentStatus(p.id, 'refunded')}
                              className="px-2 py-1 rounded text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] whitespace-nowrap cursor-pointer"
                            >
                              Refund
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => void updatePaymentStatus(p.id, 'completed')}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold text-[#107C10] dark:text-[#54B054] hover:bg-[#F1FAF1] dark:hover:bg-[#133213] whitespace-nowrap cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Restore</span>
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
      </div>

      {/* Grant Purchase Modal */}
      {showGrantModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="grant-purchase-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) closeGrantModal();
          }}
        >
          <div className="w-full max-w-lg bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="grant-purchase-title"
                  className="text-lg font-bold text-[#242424] dark:text-white"
                >
                  Grant 1-Year Test Series Access
                </h3>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                  Create a purchase or manual enrollment record with 1-year validity.
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={closeGrantModal}
                aria-label="Close grant purchase modal"
                className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleGrantSubmit(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                  Student Account
                </label>
                <select
                  required
                  value={grantForm.userId}
                  onChange={(e) => setGrantForm((p) => ({ ...p, userId: e.target.value }))}
                  className="fluent-input w-full h-9 px-3 text-[13px]"
                >
                  {adminUsers.map((u) => (
                    <option key={u.uid} value={u.uid}>
                      {u.displayName} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                  Test Series Package
                </label>
                <select
                  required
                  value={grantForm.seriesId}
                  onChange={(e) => {
                    const nextSeries = testSeries.find((s) => s.id === e.target.value);
                    setGrantForm((p) => ({
                      ...p,
                      seriesId: e.target.value,
                      amount: nextSeries ? (nextSeries.isFree ? 0 : nextSeries.price) : p.amount,
                    }));
                  }}
                  className="fluent-input w-full h-9 px-3 text-[13px]"
                >
                  {testSeries.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} (₹{s.price})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Amount (INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    required
                    value={grantForm.amount}
                    onChange={(e) =>
                      setGrantForm((p) => ({ ...p, amount: Number(e.target.value) }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Payment Method
                  </label>
                  <select
                    value={grantForm.paymentMethod}
                    onChange={(e) =>
                      setGrantForm((p) => ({ ...p, paymentMethod: e.target.value }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  >
                    <option value="Admin Grant">Admin Grant</option>
                    <option value="UPI / Direct">UPI / Direct</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Razorpay Manual">Razorpay Manual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Valid Until
                  </label>
                  <input
                    type="date"
                    required
                    value={grantForm.expiryDate}
                    onChange={(e) =>
                      setGrantForm((p) => ({ ...p, expiryDate: e.target.value }))
                    }
                    className="fluent-input w-full h-9 px-2.5 text-[13px] font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E0E0E0] dark:border-[#383838] flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={closeGrantModal}
                  className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="fluent-btn-primary px-4 py-2 text-xs cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Granting...' : 'Confirm Grant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Purchase Modal */}
      {editingPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-purchase-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) setEditingPayment(null);
          }}
        >
          <div className="w-full max-w-lg bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="edit-purchase-title"
                  className="text-lg font-bold text-[#242424] dark:text-white"
                >
                  Edit Purchase · {editingPayment.userName}
                </h3>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                  {editingPayment.userEmail}
                  {editingPayment.razorpayPaymentId
                    ? ` · ${editingPayment.razorpayPaymentId}`
                    : ''}
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditingPayment(null)}
                aria-label="Close edit purchase modal"
                className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleEditSubmit(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                  Test Series Package
                </label>
                <select
                  value={editForm.seriesId}
                  onChange={(e) => {
                    const s = testSeries.find((item) => item.id === e.target.value);
                    setEditForm((p) => ({
                      ...p,
                      seriesId: e.target.value,
                      amount: s ? s.price : p.amount,
                    }));
                  }}
                  className="fluent-input w-full h-9 px-3 text-[13px]"
                >
                  {testSeries.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Amount (INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    required
                    value={editForm.amount}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, amount: Number(e.target.value) }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Method
                  </label>
                  <input
                    required
                    maxLength={40}
                    value={editForm.paymentMethod}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, paymentMethod: e.target.value }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm((p) => ({
                        ...p,
                        status: e.target.value as PaymentStatus,
                      }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  >
                    <option value="completed">Completed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-xs font-medium text-[#424242] dark:text-[#D6D6D6]">
                    Access Valid Until (1-Year Expiry)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const base = parseDateInputToEndOfDay(editForm.expiryDate);
                      const next = getOneYearFrom(
                        base.getTime() > Date.now() ? base : new Date()
                      );
                      setEditForm((p) => ({ ...p, expiryDate: toDateInputValue(next) }));
                    }}
                    className="text-[11px] font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                  >
                    + Extend 1 Year
                  </button>
                </div>
                <input
                  type="date"
                  required
                  value={editForm.expiryDate}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, expiryDate: e.target.value }))
                  }
                  className="fluent-input w-full h-9 px-3 text-[13px] font-mono tabular-nums"
                />
              </div>

              <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
                {confirmDeleteId === editingPayment.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDelete(editingPayment.id)}
                      className="px-3 py-1.5 rounded text-xs font-semibold bg-[#C50F1F] text-white hover:bg-[#A80D1A] cursor-pointer disabled:opacity-50"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-xs text-[#616161] dark:text-[#ADADAD] hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setConfirmDeleteId(editingPayment.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Record</span>
                  </button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setEditingPayment(null)}
                    className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="fluent-btn-primary px-4 py-2 text-xs cursor-pointer disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Purchase'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
