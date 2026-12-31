import { generateMockAiReply } from './mockAi';
import { getAuthIdToken } from './auth';
import { getApiBaseUrl } from './apiConfig';
import type { Language } from '../types/app';

export interface AiReply {
  content: string;
  suggestedFollowUps: string[];
  isDemo: boolean;
  provider?: string;
  ocrUsed?: boolean;
}

export function isRemoteAiEnabled(): boolean {
  return Boolean(getApiBaseUrl());
}

export async function generateAiReply(
  message: string,
  language: Language,
  attachmentName?: string,
  attachmentDataUrl?: string
): Promise<AiReply> {
  const baseUrl = getApiBaseUrl();
  const token = getAuthIdToken();
  if (!baseUrl) {
    console.warn('[Mitq AI] VITE_API_BASE_URL is missing; using the local demo engine.');
    return generateMockAiReply(message, language, Boolean(attachmentName));
  }

  const url = `${baseUrl}/api/ai/chat`;
  const headers: Record<string, string> = {'Content-Type': 'application/json'};
  if (token) headers.Authorization = `Bearer ${token}`;

  const imageDataUrl = attachmentDataUrl && attachmentDataUrl.startsWith('data:image/')
    ? attachmentDataUrl
    : undefined;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ message, language, attachmentName, attachmentDataUrl: imageDataUrl }),
    });
  } catch (cause) {
    console.error('[Mitq AI] Network error while calling the backend.', { url, cause });
    throw new Error('ai_network_error');
  }

  const rawBody = await response.text();
  let payload: Partial<AiReply> & { error?: string } = {};
  try {
    payload = rawBody ? (JSON.parse(rawBody) as Partial<AiReply> & { error?: string }) : {};
  } catch (cause) {
    console.error('[Mitq AI] Backend returned invalid JSON.', { url, status: response.status, cause });
  }

  if (!response.ok) {
    console.error('[Mitq AI] Backend request failed.', {
      url,
      status: response.status,
      error: payload.error,
    });
    throw new Error(payload.error || `ai_request_failed_${response.status}`);
  }

  return {
    content: payload.content ?? '',
    suggestedFollowUps: payload.suggestedFollowUps ?? [],
    isDemo: false,
    provider: payload.provider,
    ocrUsed: Boolean(payload.ocrUsed),
  };
}
