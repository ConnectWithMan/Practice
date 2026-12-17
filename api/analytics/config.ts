import {
  handleAnalyticsConfig,
  type ApiRequest,
  type ApiResponse,
} from '../../serverHandlers.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  handleAnalyticsConfig(req, res);
}
