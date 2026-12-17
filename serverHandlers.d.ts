import type { IncomingMessage, ServerResponse } from 'http';

export interface ApiRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

export type ApiResponse = ServerResponse;

export function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void;
export function handleHealth(req: ApiRequest, res: ApiResponse): void;
export function handlePaymentsConfig(req: ApiRequest, res: ApiResponse): void;
export function handleAnalyticsConfig(req: ApiRequest, res: ApiResponse): void;
export function handleCreateOrder(req: ApiRequest, res: ApiResponse): Promise<void>;
export function handleVerifyPayment(req: ApiRequest, res: ApiResponse): Promise<void>;
