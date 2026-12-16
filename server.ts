import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import Razorpay from 'razorpay';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

interface AuthedRequest extends Request {
  authUser?: AuthenticatedUser;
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

function loadFirebaseConfig(): FirebaseAppletConfig {
  const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
  const raw = fs.readFileSync(configPath, 'utf-8');
  return JSON.parse(raw) as FirebaseAppletConfig;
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

  // Canonical catalog prices (matches client AppContext hydration) take precedence
  // so stale Firestore seed prices never cause Razorpay checkout mismatches.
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
    // Ignore transient Firestore REST errors for unknown custom series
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

async function requireFirebaseAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Please sign in with Google before making a purchase.',
      code: 'AUTH_REQUIRED',
    });
    return;
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) {
    res.status(401).json({
      error: 'Please sign in with Google before making a purchase.',
      code: 'AUTH_REQUIRED',
    });
    return;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    if (!decoded.email || decoded.email_verified !== true) {
      res.status(403).json({
        error: 'A verified Google email address is required to complete a purchase.',
        code: 'EMAIL_NOT_VERIFIED',
      });
      return;
    }
    req.authUser = {
      uid: decoded.uid,
      email: decoded.email,
      name: typeof decoded.name === 'string' && decoded.name.trim() ? decoded.name.trim() : 'Student',
    };
    next();
  } catch {
    res.status(401).json({
      error: 'Your sign-in session expired. Please sign in again to continue.',
      code: 'INVALID_TOKEN',
    });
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/payments/config', (_req: Request, res: Response) => {
    const rzp = getRazorpayClient();
    res.json({
      configured: Boolean(rzp),
      provider: 'razorpay',
    });
  });

  app.get('/api/analytics/config', (_req: Request, res: Response) => {
    const rawId =
      process.env.GA_MEASUREMENT_ID?.trim() ||
      process.env.VITE_GA_MEASUREMENT_ID?.trim() ||
      firebaseConfig.measurementId?.trim() ||
      '';
    const valid = /^(G|GT)-[A-Z0-9]{4,20}$/i.test(rawId);
    const measurementId = valid ? rawId.toUpperCase() : '';
    res.json({
      configured: Boolean(measurementId),
      measurementId,
    });
  });

  app.post(
    '/api/payments/create-order',
    requireFirebaseAuth,
    async (req: AuthedRequest, res: Response) => {
      const rzp = getRazorpayClient();
      if (!rzp) {
        res.status(503).json({
          error:
            'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Settings -> Secrets.',
          code: 'RAZORPAY_NOT_CONFIGURED',
        });
        return;
      }

      const body = req.body as { seriesId?: unknown } | undefined;
      const seriesId = typeof body?.seriesId === 'string' ? body.seriesId.trim() : '';
      if (!VALID_ID_REGEX.test(seriesId)) {
        res.status(400).json({ error: 'Invalid test series identifier.' });
        return;
      }

      const series = await resolveSeriesForPurchase(seriesId);
      if (!series || !series.isPublished) {
        res.status(404).json({ error: 'Selected test series package was not found.' });
        return;
      }

      if (series.isFree || series.price <= 0) {
        res.status(400).json({ error: 'This package does not require Razorpay checkout.' });
        return;
      }

      const amountPaise = Math.round(series.price * 100);
      const authUser = req.authUser!;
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

        res.json({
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
        res.status(502).json({
          error: 'Could not initialize Razorpay checkout order. Please verify Razorpay keys and try again.',
        });
      }
    }
  );

  app.post(
    '/api/payments/verify',
    requireFirebaseAuth,
    async (req: AuthedRequest, res: Response) => {
      const rzp = getRazorpayClient();
      if (!rzp) {
        res.status(503).json({
          error:
            'Razorpay keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Settings -> Secrets.',
          code: 'RAZORPAY_NOT_CONFIGURED',
        });
        return;
      }

      const body = req.body as
        | {
            seriesId?: unknown;
            razorpay_order_id?: unknown;
            razorpay_payment_id?: unknown;
            razorpay_signature?: unknown;
          }
        | undefined;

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
        res.status(400).json({ error: 'Missing or invalid Razorpay payment verification payload.' });
        return;
      }

      const expectedSignature = crypto
        .createHmac('sha256', rzp.keySecret)
        .update(`${orderId}|${paymentId}`)
        .digest('hex');

      if (!timingSafeHexCompare(expectedSignature, signature)) {
        res.status(400).json({ error: 'Razorpay payment signature verification failed.' });
        return;
      }

      const series = await resolveSeriesForPurchase(seriesId);
      if (!series || !series.isPublished || series.isFree || series.price <= 0) {
        res.status(404).json({ error: 'Selected test series package was not found.' });
        return;
      }

      const authUser = req.authUser!;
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
          res.status(403).json({
            error: 'Payment order does not match your account or selected package.',
          });
          return;
        }

        if (Number(order.amount) !== expectedPaise || Number(payment.amount) !== expectedPaise) {
          res.status(400).json({
            error: 'Paid amount does not match the package price.',
          });
          return;
        }

        if (
          payment.order_id !== orderId ||
          (payment.status !== 'captured' && payment.status !== 'authorized')
        ) {
          res.status(400).json({
            error: 'Payment has not been completed in Razorpay.',
          });
          return;
        }

        const methodLabel =
          typeof payment.method === 'string' && payment.method.trim()
            ? `Razorpay (${payment.method.trim().slice(0, 24)})`
            : 'Razorpay';

        const expiresAtIso = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

        res.json({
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
        res.status(502).json({
          error: 'Could not verify payment status with Razorpay. Please contact support if charged.',
        });
      }
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
