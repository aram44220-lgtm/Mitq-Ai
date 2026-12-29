import { generateMockAiReply } from './mockAi';
import { getAuthIdToken } from './auth';
import type { Language } from '../types/app';

export interface AiReply {
  content: string;
  suggestedFollowUps: string[];
  isDemo: boolean;
}

function getApiBaseUrl(): string {
  const env =
    typeof import.meta !== 'undefined' && 'env' in import.meta
      ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      : undefined;
  return (env?.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
}

export async function generateAiReply(
  message: string,
  language: Language,
  attachmentName?: string
): Promise<AiReply> {
  const baseUrl = getApiBaseUrl();
  const token = getAuthIdToken();
  if (!baseUrl || !token) {
    return generateMockAiReply(message, language, Boolean(attachmentName));
  }

  const response = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message, language, attachmentName }),
  });
  if (!response.ok) throw new Error('ai_request_failed');
  const payload = (await response.json()) as Partial<AiReply>;
  return {
    content: payload.content ?? '',
    suggestedFollowUps: payload.suggestedFollowUps ?? [],
    isDemo: false,
  };
}
