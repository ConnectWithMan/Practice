import {
  handleVerifyPayment,
  type ApiRequest,
  type ApiResponse,
} from '../../serverHandlers.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  await handleVerifyPayment(req, res);
}
