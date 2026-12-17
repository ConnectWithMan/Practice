import { handleHealth, sendJson } from '../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handleHealth(req, res);
  } catch (err) {
    sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Health check error.',
    });
  }
}
