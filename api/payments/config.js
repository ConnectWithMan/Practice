import { handlePaymentsConfig, sendJson } from '../../serverHandlers.mjs';

export default function handler(req, res) {
  try {
    handlePaymentsConfig(req, res);
  } catch (err) {
    sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Payments config error.',
    });
  }
}
