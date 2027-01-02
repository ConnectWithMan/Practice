import { handleVerifyPayment, sendJson } from '../../serverHandlers.mjs';

export default async function handler(req, res) {
  try {
    await handleVerifyPayment(req, res);
  } catch (err) {
    console.error('verify handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Unexpected payment verification failure.',
    });
  }
}
