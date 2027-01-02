import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FALLBACK_FIREBASE_CONFIG = {
  projectId: 'gen-lang-client-0602995631',
  firestoreDatabaseId: 'ai-studio-63d85e11-9f03-492a-8df8-19d6431ed711',
  measurementId: '',
};

function loadFirebaseConfig() {
  const candidates = [
    path.resolve(__dirname, 'firebase-applet-config.json'),
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
  ];
  for (const configPath of candidates) {
    try {
      if (fs.existsSync(configPath)) {
        const raw = fs.readFileSync(configPath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed && parsed.projectId) {
          return {
            projectId: parsed.projectId,
            firestoreDatabaseId:
              parsed.firestoreDatabaseId || FALLBACK_FIREBASE_CONFIG.firestoreDatabaseId,
            measurementId: parsed.measurementId || '',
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
    measurementId: '',
  };
}

const firebaseConfig = loadFirebaseConfig();

const AUTHORITATIVE_SEED_SERIES = {
  'jee-main-complete-2026': {
    id: 'jee-main-complete-2026',
    examId: 'jee-main',
    title: 'JEE Main 2027 Complete Mock Series',
    price: 499,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
  'jee-adv-iit-ranker-2026': {
    id: 'jee-adv-iit-ranker-2026',
    examId: 'jee-advanced',
    title: 'JEE Advanced 2027 IIT Ranker Series',
    price: 499,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
  'jee-main-adv-combo-2026': {
    id: 'jee-main-adv-combo-2026',
    examId: 'jee-main',
    title: 'JEE Main + Advanced 2027 Combined Series',
    price: 799,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
  'bitsat-complete-2027': {
    id: 'bitsat-complete-2027',
    examId: 'bitsat',
    title: 'BITSAT 2027 Complete Prep Series',
    price: 499,
    currency: 'INR',
    isFree: false,
    isPublished: true,
  },
};

const COUPON_RULES = [
  {
    code: 'FIRST50',
    label: '₹50 off',
    type: 'flat',
    value: 50,
    minPrice: 200,
  },
  {
    code: 'PREP100',
    label: '₹100 off',
    type: 'flat',
    value: 100,
    minPrice: 499,
  },
  {
    code: 'SAVE10',
    label: '10% off',
    type: 'percent',
    value: 10,
    minPrice: 200,
  },
  {
    code: 'COMBO150',
    label: '₹150 off',
    type: 'flat',
    value: 150,
    allowedSeriesIds: ['jee-main-adv-combo-2026'],
  },
];

function normalizeCouponCode(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40);
}

function readFirestoreArrayStrings(field) {
  if (!field || !field.arrayValue || !Array.isArray(field.arrayValue.values)) return [];
  return field.arrayValue.values
    .map((v) => (v && typeof v.stringValue === 'string' ? v.stringValue : ''))
    .filter(Boolean);
}

function readFirestoreTimestampMs(field) {
  if (!field || typeof field.timestampValue !== 'string') return null;
  const ms = Date.parse(field.timestampValue);
  return Number.isFinite(ms) ? ms : null;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const rateLimitBuckets = new Map();

function getClientIp(req) {
  const fwd = req.headers && req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim().slice(0, 64);
  }
  if (Array.isArray(fwd) && typeof fwd[0] === 'string' && fwd[0].trim()) {
    return fwd[0].split(',')[0].trim().slice(0, 64);
  }
  const remote = req.socket && typeof req.socket.remoteAddress === 'string'
    ? req.socket.remoteAddress
    : 'unknown';
  return remote.slice(0, 64);
}

function checkRateLimit(req, res, bucketKey) {
  const now = Date.now();
  if (rateLimitBuckets.size > 5000) {
    for (const [k, entry] of rateLimitBuckets.entries()) {
      if (now >= entry.resetAt) rateLimitBuckets.delete(k);
    }
  }
  const key = `${bucketKey}:${getClientIp(req)}`;
  const existing = rateLimitBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    sendJson(res, 429, {
      error: 'Too many payment requests. Please wait a minute and try again.',
      code: 'RATE_LIMITED',
    });
    return false;
  }
  existing.count += 1;
  return true;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10_000) {
  return fetch(url, {
    ...options,
    signal: AbortSignal.timeout(timeoutMs),
  });
}

async function resolveCouponRule(code) {
  const databaseId = firebaseConfig.firestoreDatabaseId || '(default)';
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId
  )}/databases/${encodeURIComponent(databaseId)}/documents/coupons`;

  try {
    const docResp = await fetchWithTimeout(
      `${base}/${encodeURIComponent(code)}`,
      { method: 'GET' },
      8_000
    );
    if (docResp.ok) {
      const json = await docResp.json();
      const fields = json && json.fields;
      if (!fields) return { found: true, lookupError: false, rule: null };
      const type = readFirestoreString(fields.type) === 'percent' ? 'percent' : 'flat';
      const value = readFirestoreNumber(fields.value);
      const minPrice = readFirestoreNumber(fields.minPrice);
      const maxDiscount = readFirestoreNumber(fields.maxDiscount);
      const allowedSeriesIds = readFirestoreArrayStrings(fields.allowedSeriesIds);
      const isActive = readFirestoreBool(fields.isActive) ?? false;
      const expiresAtMs = readFirestoreTimestampMs(fields.expiresAt);
      if (value === null || value < 1 || (type === 'percent' && value > 95)) {
        return { found: true, lookupError: false, rule: null };
      }
      return {
        found: true,
        lookupError: false,
        rule: {
          code,
          type,
          value,
          minPrice: minPrice !== null && minPrice > 0 ? minPrice : undefined,
          maxDiscount: maxDiscount !== null && maxDiscount > 0 ? maxDiscount : undefined,
          allowedSeriesIds,
          isActive,
          expiresAtMs,
        },
      };
    }

    // Only fall back to starter coupons when Firestore confirms the coupon doc does not exist
    // AND the coupons collection itself is genuinely empty.
    if (docResp.status === 404) {
      const listResp = await fetchWithTimeout(`${base}?pageSize=1`, { method: 'GET' }, 8_000);
      if (!listResp.ok) {
        return { found: false, managedInDb: true, lookupError: true, rule: null };
      }
      const listJson = await listResp.json();
      const hasAnyDocs = Array.isArray(listJson?.documents) && listJson.documents.length > 0;
      if (hasAnyDocs) {
        return { found: false, managedInDb: true, lookupError: false, rule: null };
      }
      const fallback = COUPON_RULES.find((r) => r.code === code) || null;
      return { found: Boolean(fallback), managedInDb: false, lookupError: false, rule: fallback };
    }

    // Non-404 error (e.g., 403/429/5xx): fail closed so deleted/paused codes cannot be bypassed
    return { found: false, managedInDb: true, lookupError: true, rule: null };
  } catch (err) {
    console.error('Coupon lookup error:', err instanceof Error ? err.message : err);
    return { found: false, managedInDb: true, lookupError: true, rule: null };
  }
}

async function evaluateCouponServer(rawCode, seriesId, originalPrice) {
  const code = normalizeCouponCode(rawCode);
  const price = Math.max(0, Math.round(Number(originalPrice) || 0));
  if (!code) {
    return { valid: true, code: '', discountAmount: 0, finalPrice: price };
  }
  const { rule, lookupError } = await resolveCouponRule(code);
  if (lookupError) {
    return {
      valid: false,
      lookupError: true,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: 'Unable to validate coupon code right now. Please try again shortly.',
    };
  }
  if (!rule) {
    return {
      valid: false,
      lookupError: false,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" is not valid.`,
    };
  }
  if (rule.isActive === false) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" is currently inactive.`,
    };
  }
  if (typeof rule.expiresAtMs === 'number' && rule.expiresAtMs < Date.now()) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: `Coupon "${code}" has expired.`,
    };
  }
  if (price <= 0) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: 'Coupons apply to paid series only.',
    };
  }
  if (
    Array.isArray(rule.allowedSeriesIds) &&
    rule.allowedSeriesIds.length > 0 &&
    !rule.allowedSeriesIds.includes(seriesId)
  ) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      finalPrice: price,
      error: `${code} does not apply to the selected test series.`,
    };
  }
  if (rule.minPrice && price < rule.minPrice) {
    return {
      valid: false,
      code,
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
  return {
    valid: true,
    code: rule.code,
    discountAmount,
    finalPrice: Math.max(1, price - discountAmount),
  };
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let cachedCertsExpiresAt = 0;

function parseCacheControlMaxAge(headerValue) {
  if (!headerValue) return 3600;
  const match = /max-age=(\d+)/i.exec(headerValue);
  if (!match) return 3600;
  const seconds = Number(match[1]);
  return Number.isFinite(seconds) && seconds > 60 ? seconds : 3600;
}

async function getFirebasePublicCerts(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && now < cachedCertsExpiresAt) {
    return cachedCerts;
  }

  const resp = await fetchWithTimeout(FIREBASE_CERTS_URL, { method: 'GET' }, 10_000);
  if (!resp.ok) {
    throw new Error(`Failed to fetch Firebase signing certificates (HTTP ${resp.status})`);
  }

  const certs = await resp.json();
  if (!certs || typeof certs !== 'object') {
    throw new Error('Invalid Firebase signing certificates payload');
  }

  const maxAgeSeconds = parseCacheControlMaxAge(resp.headers.get('cache-control'));
  cachedCerts = certs;
  cachedCertsExpiresAt = now + maxAgeSeconds * 1000;
  return certs;
}

function decodeBase64Url(segment) {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (base64.length % 4)) % 4;
  return Buffer.from(base64 + '='.repeat(padLength), 'base64');
}

function decodeJwtPart(segment) {
  try {
    const jsonText = decodeBase64Url(segment).toString('utf-8');
    const parsed = JSON.parse(jsonText);
    return typeof parsed === 'object' && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}

async function verifyFirebaseIdToken(idToken, projectId) {
  const parts = idToken.split('.');
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    const err = new Error('Malformed JWT');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeJwtPart(headerB64);
  const payload = decodeJwtPart(payloadB64);

  if (!header || !payload || header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    const err = new Error('Invalid JWT header');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  let certs;
  try {
    certs = await getFirebasePublicCerts(false);
    if (!certs[header.kid]) {
      certs = await getFirebasePublicCerts(true);
    }
  } catch (fetchErr) {
    const err = new Error(
      fetchErr instanceof Error ? fetchErr.message : 'Unable to load signing keys'
    );
    err.code = 'AUTH_INIT_FAILED';
    throw err;
  }

  const certPem = certs[header.kid];
  if (typeof certPem !== 'string' || !certPem.includes('BEGIN CERTIFICATE')) {
    const err = new Error('Signing certificate not found for kid');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  let signatureValid = false;
  try {
    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    signatureValid = verifier.verify(certPem, decodeBase64Url(signatureB64));
  } catch {
    signatureValid = false;
  }

  if (!signatureValid) {
    const err = new Error('JWT signature verification failed');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const clockSkewSec = 300;
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;

  if (
    typeof payload.exp !== 'number' ||
    payload.exp <= nowSec ||
    typeof payload.iat !== 'number' ||
    payload.iat > nowSec + clockSkewSec ||
    payload.aud !== projectId ||
    payload.iss !== expectedIssuer ||
    typeof payload.sub !== 'string' ||
    !payload.sub ||
    payload.sub.length > 128 ||
    (payload.auth_time !== undefined &&
      (typeof payload.auth_time !== 'number' || payload.auth_time > nowSec + clockSkewSec))
  ) {
    const err = new Error('JWT claims verification failed');
    err.code = 'INVALID_TOKEN';
    throw err;
  }

  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : '',
    email_verified: payload.email_verified === true,
    name: typeof payload.name === 'string' ? payload.name : '',
  };
}

function getRazorpayCredentials() {
  const keyId = process.env.RAZORPAY_KEY_ID ? process.env.RAZORPAY_KEY_ID.trim() : '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET ? process.env.RAZORPAY_KEY_SECRET.trim() : '';
  if (!keyId || !keySecret) {
    return null;
  }
  const basicAuth = `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
  return { keyId, keySecret, basicAuth };
}

async function razorpayApiRequest(creds, method, apiPath, bodyPayload) {
  const url = `https://api.razorpay.com/v1${apiPath}`;
  const resp = await fetchWithTimeout(
    url,
    {
      method,
      headers: {
        Authorization: creds.basicAuth,
        Accept: 'application/json',
        ...(bodyPayload ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(bodyPayload ? { body: JSON.stringify(bodyPayload) } : {}),
    },
    15_000
  );

  const text = await resp.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!resp.ok || !json) {
    const reason =
      json && json.error && typeof json.error.description === 'string'
        ? json.error.description
        : `Razorpay API error (HTTP ${resp.status})`;
    throw new Error(reason);
  }

  return json;
}

export function sendJson(res, statusCode, payload) {
  if (res.headersSent) return;
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'object' && req.body !== null && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    if (typeof req.body === 'string') {
      try {
        const parsed = JSON.parse(req.body);
        return typeof parsed === 'object' && parsed !== null ? parsed : null;
      } catch {
        return null;
      }
    }
    if (Buffer.isBuffer(req.body)) {
      try {
        const parsed = JSON.parse(req.body.toString('utf-8'));
        return typeof parsed === 'object' && parsed !== null ? parsed : null;
      } catch {
        return null;
      }
    }
  }

  return new Promise((resolve) => {
    const chunks = [];
    let totalBytes = 0;
    const MAX_BYTES = 1024 * 1024;

    req.on('data', (chunk) => {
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
        resolve(typeof parsed === 'object' && parsed !== null ? parsed : null);
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

function readFirestoreString(field) {
  if (!field || typeof field.stringValue !== 'string') return null;
  return field.stringValue;
}

function readFirestoreNumber(field) {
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

function readFirestoreBool(field) {
  if (!field || typeof field.booleanValue !== 'boolean') return null;
  return field.booleanValue;
}

async function resolveSeriesForPurchase(seriesId) {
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
    const resp = await fetchWithTimeout(endpoint, { method: 'GET' }, 8_000);
    if (resp.ok) {
      const json = await resp.json();
      const fields = json && json.fields;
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

async function authenticateRequest(req, res) {
  const rawHeader = req.headers && req.headers.authorization;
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
    const decoded = await verifyFirebaseIdToken(idToken, firebaseConfig.projectId);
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
  } catch (err) {
    const errCode = err && typeof err.code === 'string' ? err.code : 'INVALID_TOKEN';
    if (errCode === 'AUTH_INIT_FAILED') {
      console.error('Firebase token key fetch failed:', err instanceof Error ? err.message : err);
      sendJson(res, 502, {
        error: 'Unable to reach Google authentication keys right now. Please try again.',
        code: 'AUTH_INIT_FAILED',
      });
      return null;
    }
    sendJson(res, 401, {
      error: 'Your sign-in session expired. Please sign in again to continue.',
      code: 'INVALID_TOKEN',
    });
    return null;
  }
}

function timingSafeHexCompare(a, b) {
  if (!/^[a-f0-9]+$/i.test(a) || !/^[a-f0-9]+$/i.test(b) || a.length !== b.length) {
    return false;
  }
  const bufA = Buffer.from(a.toLowerCase(), 'utf8');
  const bufB = Buffer.from(b.toLowerCase(), 'utf8');
  return crypto.timingSafeEqual(bufA, bufB);
}

export function handleHealth(_req, res) {
  sendJson(res, 200, { ok: true });
}

export function handlePaymentsConfig(_req, res) {
  const keyId = process.env.RAZORPAY_KEY_ID ? process.env.RAZORPAY_KEY_ID.trim() : '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET ? process.env.RAZORPAY_KEY_SECRET.trim() : '';
  sendJson(res, 200, {
    configured: Boolean(keyId && keySecret),
    provider: 'razorpay',
  });
}

export function handleAnalyticsConfig(_req, res) {
  const rawId =
    (process.env.GA_MEASUREMENT_ID && process.env.GA_MEASUREMENT_ID.trim()) ||
    (process.env.VITE_GA_MEASUREMENT_ID && process.env.VITE_GA_MEASUREMENT_ID.trim()) ||
    (firebaseConfig.measurementId && firebaseConfig.measurementId.trim()) ||
    '';
  const valid = /^(G|GT)-[A-Z0-9]{4,20}$/i.test(rawId);
  const measurementId = valid ? rawId.toUpperCase() : '';
  sendJson(res, 200, {
    configured: Boolean(measurementId),
    measurementId,
  });
}

export async function handleCreateOrder(req, res) {
  try {
    if (req.method && req.method !== 'POST') {
      sendJson(res, 405, { error: 'Method not allowed.' });
      return;
    }

    if (!checkRateLimit(req, res, 'create-order')) return;

    const authUser = await authenticateRequest(req, res);
    if (!authUser) return;

    const rzp = getRazorpayCredentials();
    if (!rzp) {
      sendJson(res, 503, {
        error:
          'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.',
        code: 'RAZORPAY_NOT_CONFIGURED',
      });
      return;
    }

    const body = await readJsonBody(req);
    const seriesId = typeof body?.seriesId === 'string' ? body.seriesId.trim() : '';
    const couponInput = typeof body?.couponCode === 'string' ? body.couponCode : '';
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

    const couponResult = await evaluateCouponServer(couponInput, series.id, series.price);
    if (!couponResult.valid) {
      sendJson(res, couponResult.lookupError ? 503 : 400, {
        error: couponResult.error || 'Invalid coupon code.',
      });
      return;
    }

    const finalPrice = couponResult.finalPrice;
    const amountPaise = Math.round(finalPrice * 100);
    const shortUid = authUser.uid.slice(0, 8);
    const receipt = `fp_${shortUid}_${Date.now().toString(36)}`.slice(0, 40);

    try {
      const order = await razorpayApiRequest(rzp, 'POST', '/orders', {
        amount: amountPaise,
        currency: series.currency || 'INR',
        receipt,
        notes: {
          userId: authUser.uid,
          userEmail: authUser.email,
          seriesId: series.id,
          seriesTitle: series.title.slice(0, 120),
          ...(couponResult.code
            ? {
                couponCode: couponResult.code,
                discountAmount: String(couponResult.discountAmount),
              }
            : {}),
        },
      });

      sendJson(res, 200, {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: rzp.keyId,
        couponCode: couponResult.code || null,
        discountAmount: couponResult.discountAmount,
        series: {
          id: series.id,
          title: series.title,
          examId: series.examId,
          price: finalPrice,
          originalPrice: series.price,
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
  } catch (err) {
    console.error('Unhandled error in handleCreateOrder:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Unexpected payment server error while creating order. Please try again.',
    });
  }
}

export async function handleVerifyPayment(req, res) {
  try {
    if (req.method && req.method !== 'POST') {
      sendJson(res, 405, { error: 'Method not allowed.' });
      return;
    }

    if (!checkRateLimit(req, res, 'verify-payment')) return;

    const authUser = await authenticateRequest(req, res);
    if (!authUser) return;

    const rzp = getRazorpayCredentials();
    if (!rzp) {
      sendJson(res, 503, {
        error:
          'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.',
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

    try {
      const [order, payment] = await Promise.all([
        razorpayApiRequest(rzp, 'GET', `/orders/${encodeURIComponent(orderId)}`),
        razorpayApiRequest(rzp, 'GET', `/payments/${encodeURIComponent(paymentId)}`),
      ]);

      const orderUserId =
        order.notes && typeof order.notes.userId === 'string' ? order.notes.userId : '';
      const orderSeriesId =
        order.notes && typeof order.notes.seriesId === 'string' ? order.notes.seriesId : '';
      const orderCouponCode =
        order.notes && typeof order.notes.couponCode === 'string' ? order.notes.couponCode : '';

      if (orderUserId !== authUser.uid || orderSeriesId !== series.id) {
        sendJson(res, 403, {
          error: 'Payment order does not match your account or selected package.',
        });
        return;
      }

      const couponCheck = await evaluateCouponServer(orderCouponCode, series.id, series.price);
      if (!couponCheck.valid) {
        sendJson(res, couponCheck.lookupError ? 503 : 400, {
          error: couponCheck.lookupError
            ? 'Unable to verify applied coupon right now. Please try again shortly.'
            : 'Applied coupon code is no longer valid for this order.',
        });
        return;
      }
      const expectedPaise = Math.round(couponCheck.finalPrice * 100);
      const expectedCurrency = (series.currency || 'INR').toUpperCase();

      if (
        Number(order.amount) !== expectedPaise ||
        Number(payment.amount) !== expectedPaise ||
        (typeof order.currency === 'string' && order.currency.toUpperCase() !== expectedCurrency) ||
        (typeof payment.currency === 'string' && payment.currency.toUpperCase() !== expectedCurrency)
      ) {
        sendJson(res, 400, {
          error: 'Paid amount or currency does not match the package price.',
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
        amount: couponCheck.finalPrice,
        couponCode: couponCheck.code || null,
        discountAmount: couponCheck.discountAmount,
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
  } catch (err) {
    console.error('Unhandled error in handleVerifyPayment:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Unexpected payment server error while verifying payment. Please try again.',
    });
  }
}
