import { handlePaymentsConfig, sendJson } from '../../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handlePaymentsConfig(req, res);
  } catch (err) {
    console.error('payments/config handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Payments config error.',
    });
  }
}
