import { handleVerifyPayment, sendJson } from '../../serverHandlers.mjs';

export default async function handler(req, res) {
  try {
    await handleVerifyPayment(req, res);
  } catch (err) {
    sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Unexpected payment verification failure.',
    });
  }
}
