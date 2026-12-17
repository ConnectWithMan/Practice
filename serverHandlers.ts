import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import Razorpay from 'razorpay';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface ApiRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

export type ApiResponse = ServerResponse;

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
  measurementId?: string;
}

interface AuthenticatedUser {
  uid: string;
  email: string;
  name: string;
}

interface AuthoritativeSeries {
  id: string;
  examId: string;
  title: string;
  price: number;
  currency: string;
  isFree: boolean;
  isPublished: boolean;
}

const FALLBACK_FIREBASE_CONFIG: FirebaseAppletConfig = {
  projectId: 'gen-lang-client-0602995631',
  firestoreDatabaseId: 'ai-studio-63d85e11-9f03-492a-8df8-19d6431ed711',
};

function loadFirebaseConfig(): FirebaseAppletConfig {
  const candidates = [
    path.resolve(__dirname, 'firebase-applet-config.json'),
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
  ];
  for (const configPath of candidates) {
    try {
      if (fs.existsSync(configPath)) {
        const raw = fs.readFileSync(configPath, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<FirebaseAppletConfig>;
        if (parsed.projectId) {
          return {
            projectId: parsed.projectId,
            firestoreDatabaseId:
              parsed.firestoreDatabaseId || FALLBACK_FIREBASE_CONFIG.firestoreDatabaseId,
            measurementId: parsed.measurementId,
          };
        }
      }
    } catch {
      // Try next candidate
    }
  }
  return {
    projectId: process.env.FIREBASE_PROJECT_ID || FALLBACK_FIREBASE_CONFIG.projectId,
    firestoreDatabaseId:
      process.env.FIREBASE_DATABASE_ID || FALLBACK_FIREBASE_CONFIG.firestoreDatabaseId,
  };
}

const firebaseConfig = loadFirebaseConfig();
const adminApp = getApps().length
  ? getApp()
  : initializeApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAuth(adminApp);

const AUTHORITATIVE_SEED_SERIES: Record<string, AuthoritativeSeries> = {
  'jee-main-complete-2026': {
    id: 'jee-main-complete-2026',
    examId: 'jee-main',
    title: 'JEE Main 2027 Complete Mock Series',
    price: 299,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
  'jee-adv-iit-ranker-2026': {
    id: 'jee-adv-iit-ranker-2026',
    examId: 'jee-advanced',
    title: 'JEE Advanced 2027 IIT Ranker Series',
    price: 299,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
  'jee-main-adv-combo-2026': {
    id: 'jee-main-adv-combo-2026',
    examId: 'jee-main',
    title: 'JEE Main + Advanced 2027 Combined Series',
    price: 499,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
};

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: ApiRequest): Promise<Record<string, unknown> | null> {
  if (req.body !== undefined) {
    if (typeof req.body === 'object' && req.body !== null && !Buffer.isBuffer(req.body)) {
      return req.body as Record<string, unknown>;
    }
    if (typeof req.body === 'string') {
      try {
        const parsed = JSON.parse(req.body);
        return typeof parsed === 'object' && parsed !== null
          ? (parsed as Record<string, unknown>)
          : null;
      } catch {
        return null;
      }
    }
    if (Buffer.isBuffer(req.body)) {
      try {
        const parsed = JSON.parse(req.body.toString('utf-8'));
        return typeof parsed === 'object' && parsed !== null
          ? (parsed as Record<string, unknown>)
          : null;
      } catch {
        return null;
      }
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const MAX_BYTES = 1024 * 1024;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes <= MAX_BYTES) {
        chunks.push(buf);
      }
    });
    req.on('end', () => {
      if (totalBytes > MAX_BYTES || chunks.length === 0) {
        resolve(null);
        return;
      }
      try {
        const text = Buffer.concat(chunks).toString('utf-8').trim();
        if (!text) {
          resolve(null);
          return;
        }
        const parsed = JSON.parse(text);
        resolve(
          typeof parsed === 'object' && parsed !== null
            ? (parsed as Record<string, unknown>)
            : null
        );
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

function readFirestoreString(field: Record<string, unknown> | undefined): string | null {
  if (!field || typeof field.stringValue !== 'string') return null;
  return field.stringValue;
}

function readFirestoreNumber(field: Record<string, unknown> | undefined): number | null {
  if (!field) return null;
  if (typeof field.integerValue === 'string' || typeof field.integerValue === 'number') {
    const parsed = Number(field.integerValue);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (typeof field.doubleValue === 'number') {
    return Number.isFinite(field.doubleValue) ? field.doubleValue : null;
  }
  return null;
}

function readFirestoreBool(field: Record<string, unknown> | undefined): boolean | null {
  if (!field || typeof field.booleanValue !== 'boolean') return null;
  return field.booleanValue;
}

async function resolveSeriesForPurchase(seriesId: string): Promise<AuthoritativeSeries | null> {
  if (!VALID_ID_REGEX.test(seriesId)) {
    return null;
  }

  const canonicalSeries = AUTHORITATIVE_SEED_SERIES[seriesId];
  if (canonicalSeries) {
    return canonicalSeries;
  }

  const databaseId = firebaseConfig.firestoreDatabaseId || '(default)';
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId
  )}/databases/${encodeURIComponent(databaseId)}/documents/testSeries/${encodeURIComponent(
    seriesId
  )}`;

  try {
    const resp = await fetch(endpoint, { method: 'GET' });
    if (resp.ok) {
      const json = (await resp.json()) as { fields?: Record<string, Record<string, unknown>> };
      const fields = json.fields;
      if (fields) {
        const title = readFirestoreString(fields.title);
        const examId = readFirestoreString(fields.examId);
        const price = readFirestoreNumber(fields.price);
        const currency = readFirestoreString(fields.currency) || 'INR';
        const isFree = readFirestoreBool(fields.isFree) ?? false;
        const isPublished = readFirestoreBool(fields.isPublished) ?? true;
        if (title && examId && price !== null) {
          return {
            id: seriesId,
            examId,
            title,
            price,
            currency,
            isFree,
            isPublished,
          };
        }
      }
    }
  } catch {
    // Ignore transient Firestore REST errors
  }

  return null;
}

function getRazorpayClient(): {
  client: Razorpay;
  keyId: string;
  keySecret: string;
} | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) {
    return null;
  }
  return {
    client: new Razorpay({ key_id: keyId, key_secret: keySecret }),
    keyId,
    keySecret,
  };
}

async function authenticateRequest(
  req: ApiRequest,
  res: ApiResponse
): Promise<AuthenticatedUser | null> {
  const rawHeader = req.headers.authorization;
  const authHeader = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendJson(res, 401, {
      error: 'Please sign in with Google before making a purchase.',
      code: 'AUTH_REQUIRED',
    });
    return null;
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) {
    sendJson(res, 401, {
      error: 'Please sign in with Google before making a purchase.',
      code: 'AUTH_REQUIRED',
    });
    return null;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    if (!decoded.email || decoded.email_verified !== true) {
      sendJson(res, 403, {
        error: 'A verified Google email address is required to complete a purchase.',
        code: 'EMAIL_NOT_VERIFIED',
      });
      return null;
    }
    return {
      uid: decoded.uid,
      email: decoded.email,
      name:
        typeof decoded.name === 'string' && decoded.name.trim()
          ? decoded.name.trim()
          : 'Student',
    };
  } catch {
    sendJson(res, 401, {
      error: 'Your sign-in session expired. Please sign in again to continue.',
      code: 'INVALID_TOKEN',
    });
    return null;
  }
}

function timingSafeHexCompare(a: string, b: string): boolean {
  if (!/^[a-f0-9]+$/i.test(a) || !/^[a-f0-9]+$/i.test(b) || a.length !== b.length) {
    return false;
  }
  const bufA = Buffer.from(a.toLowerCase(), 'utf8');
  const bufB = Buffer.from(b.toLowerCase(), 'utf8');
  return crypto.timingSafeEqual(bufA, bufB);
}

export function handleHealth(_req: ApiRequest, res: ApiResponse): void {
  sendJson(res, 200, { ok: true });
}

export function handlePaymentsConfig(_req: ApiRequest, res: ApiResponse): void {
  const rzp = getRazorpayClient();
  sendJson(res, 200, {
    configured: Boolean(rzp),
    provider: 'razorpay',
  });
}

export function handleAnalyticsConfig(_req: ApiRequest, res: ApiResponse): void {
  const rawId =
    process.env.GA_MEASUREMENT_ID?.trim() ||
    process.env.VITE_GA_MEASUREMENT_ID?.trim() ||
    firebaseConfig.measurementId?.trim() ||
    '';
  const valid = /^(G|GT)-[A-Z0-9]{4,20}$/i.test(rawId);
  const measurementId = valid ? rawId.toUpperCase() : '';
  sendJson(res, 200, {
    configured: Boolean(measurementId),
    measurementId,
  });
}

export async function handleCreateOrder(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const authUser = await authenticateRequest(req, res);
  if (!authUser) return;

  const rzp = getRazorpayClient();
  if (!rzp) {
    sendJson(res, 503, {
      error:
        'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment secrets.',
      code: 'RAZORPAY_NOT_CONFIGURED',
    });
    return;
  }

  const body = await readJsonBody(req);
  const seriesId = typeof body?.seriesId === 'string' ? body.seriesId.trim() : '';
  if (!VALID_ID_REGEX.test(seriesId)) {
    sendJson(res, 400, { error: 'Invalid test series identifier.' });
    return;
  }

  const series = await resolveSeriesForPurchase(seriesId);
  if (!series || !series.isPublished) {
    sendJson(res, 404, { error: 'Selected test series package was not found.' });
    return;
  }

  if (series.isFree || series.price <= 0) {
    sendJson(res, 400, { error: 'This package does not require Razorpay checkout.' });
    return;
  }

  const amountPaise = Math.round(series.price * 100);
  const shortUid = authUser.uid.slice(0, 8);
  const receipt = `fp_${shortUid}_${Date.now().toString(36)}`.slice(0, 40);

  try {
    const order = await rzp.client.orders.create({
      amount: amountPaise,
      currency: series.currency || 'INR',
      receipt,
      notes: {
        userId: authUser.uid,
        userEmail: authUser.email,
        seriesId: series.id,
        seriesTitle: series.title.slice(0, 120),
      },
    });

    sendJson(res, 200, {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: rzp.keyId,
      series: {
        id: series.id,
        title: series.title,
        examId: series.examId,
        price: series.price,
        currency: series.currency,
      },
    });
  } catch (err) {
    console.error('Razorpay order creation failed:', err instanceof Error ? err.message : err);
    sendJson(res, 502, {
      error:
        'Could not initialize Razorpay checkout order. Please verify Razorpay keys and try again.',
    });
  }
}

export async function handleVerifyPayment(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const authUser = await authenticateRequest(req, res);
  if (!authUser) return;

  const rzp = getRazorpayClient();
  if (!rzp) {
    sendJson(res, 503, {
      error:
        'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment secrets.',
      code: 'RAZORPAY_NOT_CONFIGURED',
    });
    return;
  }

  const body = await readJsonBody(req);
  const seriesId = typeof body?.seriesId === 'string' ? body.seriesId.trim() : '';
  const orderId =
    typeof body?.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId =
    typeof body?.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature =
    typeof body?.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

  if (
    !VALID_ID_REGEX.test(seriesId) ||
    !orderId ||
    !paymentId ||
    !signature ||
    orderId.length > 80 ||
    paymentId.length > 80 ||
    signature.length > 256
  ) {
    sendJson(res, 400, { error: 'Missing or invalid Razorpay payment verification payload.' });
    return;
  }

  const expectedSignature = crypto
    .createHmac('sha256', rzp.keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  if (!timingSafeHexCompare(expectedSignature, signature)) {
    sendJson(res, 400, { error: 'Razorpay payment signature verification failed.' });
    return;
  }

  const series = await resolveSeriesForPurchase(seriesId);
  if (!series || !series.isPublished || series.isFree || series.price <= 0) {
    sendJson(res, 404, { error: 'Selected test series package was not found.' });
    return;
  }

  const expectedPaise = Math.round(series.price * 100);

  try {
    const [order, payment] = await Promise.all([
      rzp.client.orders.fetch(orderId),
      rzp.client.payments.fetch(paymentId),
    ]);

    const orderUserId =
      order.notes && typeof order.notes.userId === 'string' ? order.notes.userId : '';
    const orderSeriesId =
      order.notes && typeof order.notes.seriesId === 'string' ? order.notes.seriesId : '';

    if (orderUserId !== authUser.uid || orderSeriesId !== series.id) {
      sendJson(res, 403, {
        error: 'Payment order does not match your account or selected package.',
      });
      return;
    }

    if (Number(order.amount) !== expectedPaise || Number(payment.amount) !== expectedPaise) {
      sendJson(res, 400, {
        error: 'Paid amount does not match the package price.',
      });
      return;
    }

    if (
      payment.order_id !== orderId ||
      (payment.status !== 'captured' && payment.status !== 'authorized')
    ) {
      sendJson(res, 400, {
        error: 'Payment has not been completed in Razorpay.',
      });
      return;
    }

    const methodLabel =
      typeof payment.method === 'string' && payment.method.trim()
        ? `Razorpay (${payment.method.trim().slice(0, 24)})`
        : 'Razorpay';

    const expiresAtIso = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

    sendJson(res, 200, {
      verified: true,
      orderId,
      paymentId,
      seriesId: series.id,
      seriesTitle: series.title,
      examId: series.examId,
      amount: series.price,
      currency: series.currency || 'INR',
      paymentMethod: methodLabel.slice(0, 40),
      accessDays: 365,
      expiresAtIso,
    });
  } catch (err) {
    console.error(
      'Razorpay payment lookup failed:',
      err instanceof Error ? err.message : err
    );
    sendJson(res, 502, {
      error:
        'Could not verify payment status with Razorpay. Please contact support if charged.',
    });
  }
}
