import { getAuthIdToken } from './auth';
import { getApiBaseUrl } from './apiConfig';

export type WolframErrorCode =
  | 'unavailable'
  | 'session_required'
  | 'no_result'
  | 'invalid'
  | 'rate_limited'
  | 'not_configured'
  | 'auth_failed';

export class WolframApiError extends Error {
  code: WolframErrorCode;
  constructor(code: WolframErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'WolframApiError';
    this.code = code;
  }
}

export interface WolframAnswer {
  answer: string;
  query: string;
  provider: 'wolfram_alpha';
}

/**
 * Short-answer STEM lookup through the authenticated C++ gateway.
 * The Wolfram AppID never reaches the browser.
 */
export async function askWolfram(query: string): Promise<WolframAnswer> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length > 500) throw new WolframApiError('invalid');
  const base = getApiBaseUrl();
  if (!base) throw new WolframApiError('unavailable', 'backend_not_configured');
  const token = getAuthIdToken();
  if (!token) throw new WolframApiError('session_required');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(`${base}/api/tools/wolfram`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query: trimmed }),
      signal: controller.signal,
    });
    const body = (await response.json().catch(() => ({}))) as Partial<WolframAnswer> & { error?: string };
    if (response.ok && body.answer) {
      return {
        answer: body.answer,
        query: body.query ?? trimmed,
        provider: 'wolfram_alpha',
      };
    }
    if (response.status === 401 || response.status === 403) throw new WolframApiError('session_required');
    if (response.status === 429) throw new WolframApiError('rate_limited');
    if (response.status === 400) throw new WolframApiError('invalid');
    if (response.status === 422 || body.error === 'wolfram_no_result') throw new WolframApiError('no_result');
    if (body.error === 'wolfram_not_configured') throw new WolframApiError('not_configured');
    if (body.error === 'wolfram_auth_failed') throw new WolframApiError('auth_failed');
    throw new WolframApiError('unavailable', body.error);
  } catch (error) {
    if (error instanceof WolframApiError) throw error;
    throw new WolframApiError('unavailable');
  } finally {
    clearTimeout(timer);
  }
}
