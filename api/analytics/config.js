import { handleAnalyticsConfig, sendJson } from '../../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handleAnalyticsConfig(req, res);
  } catch (err) {
    sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Analytics config error.',
    });
  }
}
