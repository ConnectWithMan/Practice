import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleAnalyticsConfig,
  handleCreateOrder,
  handleHealth,
  handlePaymentsConfig,
  handleVerifyPayment,
} from './serverHandlers.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '1mb' }));

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && req.path.startsWith('/api/')) {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
    if (err && req.path.startsWith('/api/')) {
      console.error('Unhandled API middleware error:', err instanceof Error ? err.message : err);
      res.status(500).json({ error: 'Unexpected server error. Please try again.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (req: Request, res: Response) => {
    handleHealth(req, res);
  });

  app.get('/api/payments/config', (req: Request, res: Response) => {
    handlePaymentsConfig(req, res);
  });

  app.get('/api/analytics/config', (req: Request, res: Response) => {
    handleAnalyticsConfig(req, res);
  });

  app.post('/api/payments/create-order', (req: Request, res: Response) => {
    void handleCreateOrder(req, res);
  });

  app.post('/api/payments/verify', (req: Request, res: Response) => {
    void handleVerifyPayment(req, res);
  });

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
