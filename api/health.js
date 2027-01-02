import { handleHealth, sendJson } from '../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handleHealth(req, res);
  } catch (err) {
    console.error('health handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Health check error.',
    });
  }
}
