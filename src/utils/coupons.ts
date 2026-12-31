import type { Coupon } from '../types/exam';

export interface CouponRule {
  code: string;
  label: string;
  type: 'flat' | 'percent';
  value: number;
  minPrice?: number;
  maxDiscount?: number;
  allowedSeriesIds?: string[];
  description: string;
  expiresAt?: unknown;
  isActive?: boolean;
  showInCheckout?: boolean;
}

export const COUPON_RULES: CouponRule[] = [
  {
    code: 'FIRST50',
    label: '₹50 off',
    type: 'flat',
    value: 50,
    minPrice: 200,
    allowedSeriesIds: [],
    description: 'Flat ₹50 off on any paid test series.',
    isActive: true,
    showInCheckout: true,
  },
  {
    code: 'PREP100',
    label: '₹100 off',
    type: 'flat',
    value: 100,
    minPrice: 499,
    allowedSeriesIds: [],
    description: 'Flat ₹100 off on series priced ₹499 and above.',
    isActive: true,
    showInCheckout: true,
  },
  {
    code: 'SAVE10',
    label: '10% off',
    type: 'percent',
    value: 10,
    minPrice: 200,
    allowedSeriesIds: [],
    description: '10% off on any paid test series.',
    isActive: true,
    showInCheckout: true,
  },
  {
    code: 'COMBO150',
    label: '₹150 off',
    type: 'flat',
    value: 150,
    allowedSeriesIds: ['jee-main-adv-combo-2026'],
    description: 'Flat ₹150 off on JEE Main + Advanced 2027 Combined Series.',
    isActive: true,
    showInCheckout: true,
  },
];

export interface CouponEvaluation {
  valid: boolean;
  code: string;
  label: string;
  description: string;
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  error?: string;
}

export function normalizeCouponCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40);
}

export function formatCouponLabel(coupon: Pick<CouponRule, 'type' | 'value'>): string {
  return coupon.type === 'percent' ? `${coupon.value}% off` : `₹${coupon.value} off`;
}

export function getCouponExpiryDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'number') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === 'string') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === 'object') {
    if ('toDate' in value && typeof (value as { toDate?: unknown }).toDate === 'function') {
      const d = (value as { toDate: () => Date }).toDate();
      return d instanceof Date && !Number.isNaN(d.getTime()) ? d : null;
    }
    if ('seconds' in value && typeof (value as { seconds?: unknown }).seconds === 'number') {
      const d = new Date((value as { seconds: number }).seconds * 1000);
      return Number.isNaN(d.getTime()) ? null : d;
    }
  }
  return null;
}

export function isCouponExpired(coupon: Pick<CouponRule, 'expiresAt'>, nowMs = Date.now()): boolean {
  const exp = getCouponExpiryDate(coupon.expiresAt);
  if (!exp) return false;
  return exp.getTime() < nowMs;
}

export function couponToRule(c: Coupon): CouponRule {
  return {
    code: c.code,
    label: formatCouponLabel(c),
    type: c.type,
    value: c.value,
    minPrice: c.minPrice,
    maxDiscount: c.maxDiscount,
    allowedSeriesIds: Array.isArray(c.allowedSeriesIds) ? c.allowedSeriesIds : [],
    description: c.description || '',
    expiresAt: c.expiresAt,
    isActive: c.isActive,
    showInCheckout: c.showInCheckout,
  };
}

export function evaluateCoupon(
  rawCode: string,
  seriesId: string,
  originalPrice: number,
  availableRules?: CouponRule[]
): CouponEvaluation {
  const code = normalizeCouponCode(rawCode);
  const price = Math.max(0, Math.round(originalPrice));
  const pool = availableRules ?? COUPON_RULES;

  if (!code) {
    return {
      valid: false,
      code: '',
      label: '',
      description: '',
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: 'Enter a coupon code to apply.',
    };
  }

  const rule = pool.find((r) => r.code.toUpperCase() === code);
  if (!rule) {
    return {
      valid: false,
      code,
      label: '',
      description: '',
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" is not valid.`,
    };
  }

  if (rule.isActive === false) {
    return {
      valid: false,
      code,
      label: rule.label,
      description: rule.description,
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" is currently inactive.`,
    };
  }

  if (isCouponExpired(rule)) {
    return {
      valid: false,
      code,
      label: rule.label,
      description: rule.description,
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" has expired.`,
    };
  }

  if (price <= 0) {
    return {
      valid: false,
      code,
      label: rule.label,
      description: rule.description,
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: 'Coupons apply to paid test series only.',
    };
  }

  if (rule.allowedSeriesIds && rule.allowedSeriesIds.length > 0 && !rule.allowedSeriesIds.includes(seriesId)) {
    return {
      valid: false,
      code,
      label: rule.label,
      description: rule.description,
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: `${code} does not apply to the selected test series.`,
    };
  }

  if (rule.minPrice && price < rule.minPrice) {
    return {
      valid: false,
      code,
      label: rule.label,
      description: rule.description,
      originalPrice: price,
      discountAmount: 0,
      finalPrice: price,
      error: `${code} requires a minimum package price of ₹${rule.minPrice}.`,
    };
  }

  let rawDiscount =
    rule.type === 'percent' ? Math.round((price * rule.value) / 100) : Math.round(rule.value);
  if (rule.maxDiscount && rule.maxDiscount > 0) {
    rawDiscount = Math.min(rawDiscount, Math.round(rule.maxDiscount));
  }
  const discountAmount = Math.max(0, Math.min(rawDiscount, Math.max(0, price - 1)));
  const finalPrice = Math.max(1, price - discountAmount);

  return {
    valid: true,
    code: rule.code,
    label: rule.label,
    description: rule.description,
    originalPrice: price,
    discountAmount,
    finalPrice,
  };
}
