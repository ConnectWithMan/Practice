export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface RazorpayFailureResponse {
  error?: {
    code?: string;
    description?: string;
    reason?: string;
  };
}

export const RAZORPAY_BRAND_NAME = 'Famral Practice';
export const RAZORPAY_LOGO_PATH = '/famral-logo.png';
const RAZORPAY_FALLBACK_LOGO_URL = 'https://practice.famral.com/famral-logo.png';

export interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
}

export interface RazorpayInstance {
  open: () => void;
  on: (event: 'payment.failed', cb: (response: RazorpayFailureResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => RazorpayInstance;
  }
}

let razorpayLoadPromise: Promise<void> | null = null;
let logoDataUriPromise: Promise<string> | null = null;

export function loadRazorpayLogoDataUri(): Promise<string> {
  if (typeof window === 'undefined') {
    return Promise.resolve(RAZORPAY_FALLBACK_LOGO_URL);
  }
  if (logoDataUriPromise) {
    return logoDataUriPromise;
  }

  logoDataUriPromise = fetch(RAZORPAY_LOGO_PATH, { cache: 'force-cache' })
    .then(async (resp) => {
      if (!resp.ok) {
        throw new Error(`Logo HTTP ${resp.status}`);
      }
      const blob = await resp.blob();
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
            resolve(reader.result);
          } else {
            reject(new Error('Invalid logo data URI'));
          }
        };
        reader.onerror = () => reject(reader.error || new Error('Failed to read logo blob'));
        reader.readAsDataURL(blob);
      });
    })
    .catch(() => {
      logoDataUriPromise = null;
      return window.location.protocol === 'https:'
        ? `${window.location.origin}${RAZORPAY_LOGO_PATH}`
        : RAZORPAY_FALLBACK_LOGO_URL;
    });

  return logoDataUriPromise;
}

export function loadRazorpayCheckout(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Razorpay Checkout is only available in the browser.'));
  }
  if (window.Razorpay) {
    return Promise.resolve();
  }
  if (razorpayLoadPromise) {
    return razorpayLoadPromise;
  }

  razorpayLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          razorpayLoadPromise = null;
          reject(new Error('Failed to load Razorpay Checkout script.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) {
        resolve();
      } else {
        razorpayLoadPromise = null;
        reject(new Error('Razorpay Checkout failed to initialize.'));
      }
    };
    script.onerror = () => {
      razorpayLoadPromise = null;
      reject(new Error('Unable to reach Razorpay Checkout. Check your network connection.'));
    };
    document.head.appendChild(script);
  });

  return razorpayLoadPromise;
}
