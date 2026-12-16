import type { PaymentRecord } from '../types/exam';

export const ONE_YEAR_DAYS = 365;
export const ONE_YEAR_MS = ONE_YEAR_DAYS * 24 * 60 * 60 * 1000;

export function toDateSafe(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    const d = (value as { toDate: () => Date }).toDate();
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    'seconds' in value &&
    typeof (value as { seconds: unknown }).seconds === 'number'
  ) {
    const d = new Date((value as { seconds: number }).seconds * 1000);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === 'number') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === 'string') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}

export function getOneYearFrom(baseDate = new Date()): Date {
  return new Date(baseDate.getTime() + ONE_YEAR_MS);
}

export function getPaymentExpiryDate(
  payment: Pick<PaymentRecord, 'expiresAt' | 'createdAt'>
): Date | null {
  const explicit = toDateSafe(payment.expiresAt);
  if (explicit) return explicit;
  const created = toDateSafe(payment.createdAt);
  if (created) return new Date(created.getTime() + ONE_YEAR_MS);
  return null;
}

export function isPaymentExpired(payment: PaymentRecord, nowMs = Date.now()): boolean {
  if (payment.status !== 'completed') return false;
  const expiry = getPaymentExpiryDate(payment);
  if (!expiry) return false;
  return expiry.getTime() <= nowMs;
}

export function isPaymentActive(payment: PaymentRecord, nowMs = Date.now()): boolean {
  if (payment.status !== 'completed') return false;
  const expiry = getPaymentExpiryDate(payment);
  if (!expiry) return true;
  return expiry.getTime() > nowMs;
}

export function getDaysRemaining(expiry: Date | null, nowMs = Date.now()): number | null {
  if (!expiry) return null;
  return Math.max(0, Math.ceil((expiry.getTime() - nowMs) / (24 * 60 * 60 * 1000)));
}

export function formatAccessDate(value: unknown): string {
  const d = toDateSafe(value);
  if (!d) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function toDateInputValue(value: unknown): string {
  const d = toDateSafe(value);
  if (!d) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
