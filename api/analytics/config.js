import { handleAnalyticsConfig, sendJson } from '../../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handleAnalyticsConfig(req, res);
  } catch (err) {
    console.error('analytics/config handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Analytics config error.',
    });
  }
}
