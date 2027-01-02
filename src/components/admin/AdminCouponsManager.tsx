import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Database,
  Pencil,
  Plus,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  formatCouponLabel,
  getCouponExpiryDate,
  isCouponExpired,
  normalizeCouponCode,
} from '../../utils/coupons';
import type { Coupon } from '../../types/exam';

function toDateInputValue(value: unknown): string {
  const d = getCouponExpiryDate(value);
  if (!d) return '';
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parseEndOfDay(dateStr: string): Date | null {
  if (!dateStr.trim()) return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const d = new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59, 999);
  return Number.isNaN(d.getTime()) ? null : d;
}

const EMPTY_FORM = {
  code: '',
  type: 'flat' as 'flat' | 'percent',
  value: 100,
  minPrice: '',
  maxDiscount: '',
  allowedSeriesIds: [] as string[],
  description: '',
  expiryDate: '',
  isActive: true,
  showInCheckout: true,
};

export function AdminCouponsManager() {
  const {
    adminCoupons,
    adminPayments,
    testSeries,
    upsertCoupon,
    toggleCouponActive,
    deleteCoupon,
    seedDefaultCoupons,
    showToast,
  } = useApp();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const paidSeries = useMemo(() => testSeries.filter((s) => !s.isFree), [testSeries]);

  const couponStatsMap = useMemo(() => {
    const map = new Map<
      string,
      { code: string; orders: number; refundedOrders: number; revenue: number; discountGiven: number }
    >();
    for (const p of adminPayments) {
      const code = p.couponCode ? normalizeCouponCode(p.couponCode) : '';
      if (!code) continue;
      const entry = map.get(code) || {
        code,
        orders: 0,
        refundedOrders: 0,
        revenue: 0,
        discountGiven: 0,
      };
      if (p.status === 'refunded') {
        entry.refundedOrders += 1;
      } else {
        entry.orders += 1;
        entry.revenue += Number(p.amount) || 0;
        entry.discountGiven += Number(p.discountAmount) || 0;
      }
      map.set(code, entry);
    }
    return map;
  }, [adminPayments]);

  const unlistedCouponStats = useMemo(() => {
    const managedCodes = new Set(adminCoupons.map((c) => normalizeCouponCode(c.code)));
    return Array.from(couponStatsMap.values())
      .filter((item) => !managedCodes.has(item.code))
      .sort((a, b) => b.revenue - a.revenue || b.orders - a.orders);
  }, [adminCoupons, couponStatsMap]);

  const metrics = useMemo(() => {
    const now = Date.now();
    let activeCount = 0;
    let pausedOrExpired = 0;
    let quickChipCount = 0;
    for (const c of adminCoupons) {
      const expired = isCouponExpired(c, now);
      if (c.isActive && !expired) {
        activeCount += 1;
        if (c.showInCheckout) quickChipCount += 1;
      } else {
        pausedOrExpired += 1;
      }
    }
    let totalCouponOrders = 0;
    let totalCouponRevenue = 0;
    let totalDiscountGiven = 0;
    for (const s of couponStatsMap.values()) {
      totalCouponOrders += s.orders;
      totalCouponRevenue += s.revenue;
      totalDiscountGiven += s.discountGiven;
    }
    return {
      activeCount,
      pausedOrExpired,
      quickChipCount,
      totalCouponOrders,
      totalCouponRevenue,
      totalDiscountGiven,
    };
  }, [adminCoupons, couponStatsMap]);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingCode(null);
  };

  const handleEdit = (c: Coupon) => {
    setEditingCode(c.code);
    setForm({
      code: c.code,
      type: c.type,
      value: c.value,
      minPrice: c.minPrice && c.minPrice > 0 ? String(c.minPrice) : '',
      maxDiscount: c.maxDiscount && c.maxDiscount > 0 ? String(c.maxDiscount) : '',
      allowedSeriesIds: Array.isArray(c.allowedSeriesIds) ? c.allowedSeriesIds : [],
      description: c.description || '',
      expiryDate: toDateInputValue(c.expiresAt),
      isActive: c.isActive,
      showInCheckout: c.showInCheckout,
    });
  };

  const handleToggleSeries = (seriesId: string) => {
    setForm((prev) => ({
      ...prev,
      allowedSeriesIds: prev.allowedSeriesIds.includes(seriesId)
        ? prev.allowedSeriesIds.filter((id) => id !== seriesId)
        : [...prev.allowedSeriesIds, seriesId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = normalizeCouponCode(form.code);
    if (cleanCode.length < 2) {
      showToast('Enter a code with at least 2 letters or numbers.', 'error');
      return;
    }
    if (!editingCode && adminCoupons.some((c) => c.code === cleanCode)) {
      showToast(`Coupon ${cleanCode} already exists. Click Edit to modify it.`, 'error');
      return;
    }
    const numericValue = Number(form.value);
    if (!Number.isFinite(numericValue) || numericValue < 1) {
      showToast('Discount value must be at least 1.', 'error');
      return;
    }
    if (form.type === 'percent' && numericValue > 95) {
      showToast('Percentage discount cannot exceed 95%.', 'error');
      return;
    }
    if (form.minPrice.trim()) {
      const mp = Number(form.minPrice);
      if (!Number.isFinite(mp) || mp < 0 || mp > 100000) {
        showToast('Minimum package price must be between ₹0 and ₹1,00,000.', 'error');
        return;
      }
    }
    if (form.type === 'percent' && form.maxDiscount.trim()) {
      const md = Number(form.maxDiscount);
      if (!Number.isFinite(md) || md < 1 || md > 100000) {
        showToast('Max discount cap must be between ₹1 and ₹1,00,000.', 'error');
        return;
      }
    }

    setSaving(true);
    try {
      const ok = await upsertCoupon(
        {
          code: cleanCode,
          type: form.type,
          value: numericValue,
          minPrice: form.minPrice.trim() ? Number(form.minPrice) : null,
          maxDiscount:
            form.type === 'percent' && form.maxDiscount.trim() ? Number(form.maxDiscount) : null,
          allowedSeriesIds: form.allowedSeriesIds,
          description: form.description,
          expiresAt: parseEndOfDay(form.expiryDate),
          isActive: form.isActive,
          showInCheckout: form.showInCheckout,
        },
        Boolean(editingCode)
      );
      if (ok) resetForm();
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 1500);
  };

  const handleSeedDefaults = async () => {
    setSaving(true);
    try {
      await seedDefaultCoupons();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fluent-card p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Active Coupons</p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#107C10] dark:text-[#54B054]">
            {metrics.activeCount}
          </p>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#9E9E9E]">
            {metrics.quickChipCount} checkout chips · {metrics.pausedOrExpired} paused/exp
          </p>
        </div>
        <div className="fluent-card p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Coupon Orders
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {metrics.totalCouponOrders}
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#9E9E9E]">
            Completed orders using codes
          </p>
        </div>
        <div className="fluent-card p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Coupon Revenue
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#242424] dark:text-white">
            ₹{metrics.totalCouponRevenue.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#9E9E9E]">
            Net amount collected
          </p>
        </div>
        <div className="fluent-card p-5">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">
            Discounts Given
          </p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#BC4B09] dark:text-[#F4A261]">
            ₹{metrics.totalDiscountGiven.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-[#616161] dark:text-[#9E9E9E]">
            Total student savings
          </p>
        </div>
      </div>

      {/* Create / Edit Form */}
      <form onSubmit={(e) => void handleSubmit(e)} className="fluent-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              {editingCode ? `Edit Coupon: ${editingCode}` : 'Create Coupon Code'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {editingCode && (
              <button
                type="button"
                onClick={resetForm}
                className="fluent-btn-secondary inline-flex items-center gap-1 h-8 px-3 text-xs cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSeedDefaults()}
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-8 px-3 text-xs disabled:opacity-50 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
              <span>Load Starter Codes</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              Coupon Code
            </label>
            <input
              type="text"
              required
              disabled={Boolean(editingCode)}
              value={form.code}
              onChange={(e) =>
                setForm((p) => ({ ...p, code: normalizeCouponCode(e.target.value) }))
              }
              placeholder="e.g. SAVE100"
              className="fluent-input h-9 px-3 w-full text-xs font-mono uppercase disabled:opacity-60"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              Discount Type
            </label>
            <select
              value={form.type}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  type: e.target.value === 'percent' ? 'percent' : 'flat',
                }))
              }
              className="fluent-input h-9 px-3 w-full text-xs"
            >
              <option value="flat">Flat Amount (₹ off)</option>
              <option value="percent">Percentage (% off)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              {form.type === 'percent' ? 'Discount (%)' : 'Discount (₹)'}
            </label>
            <input
              type="number"
              required
              min={1}
              max={form.type === 'percent' ? 95 : 10000}
              value={form.value}
              onChange={(e) => setForm((p) => ({ ...p, value: Number(e.target.value) }))}
              className="fluent-input h-9 px-3 w-full text-xs font-mono tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              Expiry Date (optional)
            </label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
              className="fluent-input h-9 px-3 w-full text-xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              Min. Package Price (₹, optional)
            </label>
            <input
              type="number"
              min={0}
              max={100000}
              value={form.minPrice}
              onChange={(e) => setForm((p) => ({ ...p, minPrice: e.target.value }))}
              placeholder="Any paid series"
              className="fluent-input h-9 px-3 w-full text-xs font-mono tabular-nums"
            />
          </div>

          {form.type === 'percent' && (
            <div>
              <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
                Max Discount Cap (₹, optional)
              </label>
              <input
                type="number"
                min={1}
                max={100000}
                value={form.maxDiscount}
                onChange={(e) => setForm((p) => ({ ...p, maxDiscount: e.target.value }))}
                placeholder="No cap"
                className="fluent-input h-9 px-3 w-full text-xs font-mono tabular-nums"
              />
            </div>
          )}

          <div className={form.type === 'percent' ? 'sm:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
            <label className="block text-[11px] font-medium text-[#616161] dark:text-[#ADADAD] mb-1">
              Description / Note (optional)
            </label>
            <input
              type="text"
              maxLength={240}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="e.g. Festival offer for JEE 2027 students"
              className="fluent-input h-9 px-3 w-full text-xs"
            />
          </div>
        </div>

        {/* Series Scope */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-[#616161] dark:text-[#ADADAD]">
            Applicable Test Series{' '}
            <span className="font-normal">
              (leave unchecked to allow on all paid series)
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {paidSeries.map((s) => {
              const checked = form.allowedSeriesIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleToggleSeries(s.id)}
                  className={`px-2.5 py-1 rounded border text-xs transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#479EF5] font-semibold'
                      : 'border-[#E0E0E0] dark:border-[#3D3D3D] bg-white dark:bg-[#1F1F1F] text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]'
                  }`}
                >
                  {s.title.replace(' 2027 ', ' ')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-[#EBEBEB] dark:border-[#333333] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer text-[#242424] dark:text-[#E0E0E0]">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                className="rounded border-[#C7C7C7]"
              />
              <span>Active</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer text-[#242424] dark:text-[#E0E0E0]">
              <input
                type="checkbox"
                checked={form.showInCheckout}
                onChange={(e) => setForm((p) => ({ ...p, showInCheckout: e.target.checked }))}
                className="rounded border-[#C7C7C7]"
              />
              <span>Show as quick-apply chip in checkout</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingCode ? 'Save Changes' : 'Create Coupon'}</span>
          </button>
        </div>
      </form>

      {/* Coupons List */}
      <div className="fluent-card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#EBEBEB] dark:border-[#333333] flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Managed Coupons ({adminCoupons.length})
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Checkout and Razorpay order verification enforce these Firestore coupons live.
            </p>
          </div>
        </div>

        {adminCoupons.length === 0 ? (
          <div className="px-5 py-10 text-center space-y-2.5">
            <Tag className="w-6 h-6 mx-auto text-[#616161] dark:text-[#ADADAD]" />
            <p className="text-sm font-medium text-[#242424] dark:text-white">
              No custom coupons in Firestore yet
            </p>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] max-w-md mx-auto">
              Default starter codes (FIRST50, PREP100, SAVE10, COMBO150) remain active until you
              create your own or click &ldquo;Load Starter Codes&rdquo; to manage them here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#EBEBEB] dark:border-[#333333] text-[#616161] dark:text-[#ADADAD]">
                  <th className="px-4 py-2.5 font-semibold">Code</th>
                  <th className="px-3 py-2.5 font-semibold">Discount</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Orders</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Total Amount</th>
                  <th className="px-3 py-2.5 font-semibold">Scope</th>
                  <th className="px-3 py-2.5 font-semibold">Min. Price</th>
                  <th className="px-3 py-2.5 font-semibold">Expiry</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {adminCoupons.map((c) => {
                  const expired = isCouponExpired(c);
                  const expDate = getCouponExpiryDate(c.expiresAt);
                  const stat = couponStatsMap.get(normalizeCouponCode(c.code));
                  const scopeLabel =
                    !c.allowedSeriesIds || c.allowedSeriesIds.length === 0
                      ? 'All paid series'
                      : c.allowedSeriesIds
                          .map((id) => {
                            const found = testSeries.find((s) => s.id === id);
                            return found ? found.title.replace(' 2027 ', ' ') : id;
                          })
                          .join(', ');
                  return (
                    <tr key={c.id} className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-[#242424] dark:text-white">
                            {c.code}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(c.code)}
                            aria-label={`Copy ${c.code}`}
                            className="p-1 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#EBEBEB] dark:hover:bg-[#383838] cursor-pointer"
                          >
                            {copiedCode === c.code ? (
                              <Check className="w-3 h-3 text-[#107C10] dark:text-[#54B054]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                        {c.description && (
                          <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] max-w-[220px] truncate">
                            {c.description}
                          </p>
                        )}
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap">
                        {formatCouponLabel(c)}
                        {c.type === 'percent' && c.maxDiscount ? (
                          <span className="block text-[10.5px] font-sans text-[#616161] dark:text-[#ADADAD]">
                            Max ₹{c.maxDiscount}
                          </span>
                        ) : null}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap">
                        <span className="font-semibold">{stat?.orders ?? 0}</span>
                        {stat && stat.refundedOrders > 0 && (
                          <span className="block text-[10.5px] font-sans text-[#C50F1F] dark:text-[#F1707B]">
                            {stat.refundedOrders} refunded
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums text-[#242424] dark:text-white whitespace-nowrap">
                        <span className="font-semibold">
                          ₹{(stat?.revenue ?? 0).toLocaleString()}
                        </span>
                        {stat && stat.discountGiven > 0 && (
                          <span className="block text-[10.5px] font-sans text-[#616161] dark:text-[#9E9E9E]">
                            Saved ₹{stat.discountGiven.toLocaleString()}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#424242] dark:text-[#D6D6D6] max-w-[200px] truncate">
                        {scopeLabel}
                        {c.showInCheckout && (
                          <span className="block text-[10.5px] text-[#0F6CBD] dark:text-[#479EF5]">
                            Quick chip in checkout
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-[#424242] dark:text-[#D6D6D6]">
                        {c.minPrice && c.minPrice > 0 ? `₹${c.minPrice}` : '—'}
                      </td>
                      <td className="px-3 py-3 text-[#616161] dark:text-[#ADADAD] whitespace-nowrap">
                        {expDate
                          ? expDate.toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'No expiry'}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        {expired ? (
                          <span className="text-[11px] font-semibold text-[#C50F1F] dark:text-[#F1707B]">
                            Expired
                          </span>
                        ) : c.isActive ? (
                          <span className="text-[11px] font-semibold text-[#107C10] dark:text-[#54B054]">
                            Active
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#BC4B09] dark:text-[#F4A261]">
                            Paused
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void toggleCouponActive(c)}
                            className="fluent-btn-secondary h-7 px-2.5 text-[11px] cursor-pointer"
                          >
                            {c.isActive ? 'Pause' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEdit(c)}
                            aria-label={`Edit ${c.code}`}
                            className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#EBEBEB] dark:hover:bg-[#383838] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {confirmDeleteId === c.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                void deleteCoupon(c.id);
                                setConfirmDeleteId(null);
                              }}
                              className="h-7 px-2 rounded bg-[#C50F1F] text-white text-[11px] font-semibold cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(c.id)}
                              aria-label={`Delete ${c.code}`}
                              className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#C50F1F] dark:hover:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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

      {/* Unlisted / Historical Coupon Orders */}
      {unlistedCouponStats.length > 0 && (
        <div className="fluent-card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#EBEBEB] dark:border-[#333333]">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Past / Unlisted Codes with Orders ({unlistedCouponStats.length})
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD]">
              Orders recorded with starter or removed coupon codes are tracked here for accurate totals.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#EBEBEB] dark:border-[#333333] text-[#616161] dark:text-[#ADADAD]">
                  <th className="px-4 py-2.5 font-semibold">Code</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Completed Orders</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Refunded</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Discount Given</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBEB] dark:divide-[#333333]">
                {unlistedCouponStats.map((item) => (
                  <tr key={item.code} className="hover:bg-[#FAFAFA] dark:hover:bg-[#2E2E2E]/40">
                    <td className="px-4 py-3 font-mono font-bold text-[#242424] dark:text-white">
                      {item.code}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                      {item.orders}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                      {item.refundedOrders}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-[#BC4B09] dark:text-[#F4A261]">
                      ₹{item.discountGiven.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#242424] dark:text-white">
                      ₹{item.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
