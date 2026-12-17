import {
  handleCreateOrder,
  type ApiRequest,
  type ApiResponse,
} from '../../serverHandlers.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  await handleCreateOrder(req, res);
}
