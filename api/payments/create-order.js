import { handleCreateOrder, sendJson } from '../../serverHandlers.mjs';

export default async function handler(req, res) {
  try {
    await handleCreateOrder(req, res);
  } catch (err) {
    console.error('create-order handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      error: 'Unexpected order creation failure.',
    });
  }
}
