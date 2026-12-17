import {
  handlePaymentsConfig,
  type ApiRequest,
  type ApiResponse,
} from '../../serverHandlers.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  handlePaymentsConfig(req, res);
}
