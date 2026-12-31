import { getAuthIdToken } from './auth';
import { getApiBaseUrl } from './apiConfig';

export type LanguageApiErrorCode =
  | 'unavailable'
  | 'not_found'
  | 'no_translation'
  | 'invalid'
  | 'session_required'
  | 'rate_limited';

export class LanguageApiError extends Error {
  code: LanguageApiErrorCode;
  constructor(code: LanguageApiErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'LanguageApiError';
    this.code = code;
  }
}

export interface TranslationResult {
  translation: string;
  match: number;
  source: 'deepl' | 'mymemory' | 'course';
  note?: string;
}

export interface DictionaryMeaning {
  partOfSpeech: string;
  definitions: { definition: string; example?: string }[];
}

export interface WordLookup {
  word: string;
  phonetic: string;
  audio?: string;
  meanings: DictionaryMeaning[];
  source: 'free-dictionary';
}

export interface TutorRequest {
  learningLanguage: string;
  learningName: string;
  uiLanguage: string;
  mode: 'explain' | 'roleplay' | 'quiz' | 'feedback';
  message: string;
  word?: string;
  recentWords?: string[];
}

export interface TutorResult {
  content: string;
  suggestedFollowUps: string[];
  isDemo: boolean;
  provider?: string;
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 12000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function mapMyMemory(payload: {
  responseData?: { translatedText?: string; match?: number };
  responseStatus?: number | string;
}): TranslationResult {
  const status = Number(payload.responseStatus ?? 0);
  const translation = payload.responseData?.translatedText?.trim() ?? '';
  if (status !== 200) throw new LanguageApiError('unavailable', 'mymemory_failed');
  if (!translation) throw new LanguageApiError('no_translation');
  return {
    translation,
    match: Number(payload.responseData?.match ?? 0),
    source: 'mymemory',
  };
}

/**
 * Translates a word or short phrase. The C++ gateway tries DeepL first when
 * DEEPL_API_KEY is configured, then falls back to keyless MyMemory. If the
 * gateway itself is unreachable, the browser uses MyMemory's public CORS API.
 */
export async function translateText(
  text: string,
  sourceLanguage: string,
  targetLanguage: string
): Promise<TranslationResult> {
  const query = text.trim();
  if (!query) throw new LanguageApiError('invalid');
  if (query.length > 200) throw new LanguageApiError('invalid', 'query_too_long');
  if (sourceLanguage === targetLanguage) {
    return { translation: query, match: 1, source: 'mymemory' };
  }
  const base = getApiBaseUrl();
  if (base) {
    try {
      const url = `${base}/api/languages/translate?q=${encodeURIComponent(query)}&from=${encodeURIComponent(sourceLanguage)}&to=${encodeURIComponent(targetLanguage)}`;
      const response = await fetchWithTimeout(url);
      if (response.ok) {
        const body = (await response.json()) as Partial<TranslationResult> & { ok?: boolean };
        if (body.translation) {
          return {
            translation: body.translation,
            match: typeof body.match === 'number' ? body.match : 0,
            source: body.source === 'deepl' || body.source === 'course' ? body.source : 'mymemory',
            ...(body.note ? { note: body.note } : {}),
          };
        }
        throw new LanguageApiError('no_translation');
      }
      if (response.status === 400 || response.status === 413) throw new LanguageApiError('invalid');
      // Other gateway errors fall through to the keyless public API below.
    } catch (error) {
      if (error instanceof LanguageApiError) throw error;
      // Gateway offline or endpoint not deployed yet: use the public CORS API.
    }
  }
  const pair = `${sourceLanguage}|${targetLanguage}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=${encodeURIComponent(pair)}`;
  try {
    const response = await fetchWithTimeout(url);
    if (response.status === 429) throw new LanguageApiError('rate_limited');
    if (!response.ok) throw new LanguageApiError('unavailable');
    return mapMyMemory((await response.json()) as Parameters<typeof mapMyMemory>[0]);
  } catch (error) {
    if (error instanceof LanguageApiError) throw error;
    throw new LanguageApiError('unavailable');
  }
}

function mapFreeDictionary(entries: Array<{
  word?: string;
  phonetic?: string;
  phonetics?: { text?: string; audio?: string }[];
  meanings?: { partOfSpeech?: string; definitions?: { definition?: string; example?: string }[] }[];
}>): WordLookup {
  const first = entries[0];
  if (!first) throw new LanguageApiError('not_found');
  const phonetic =
    first.phonetic ?? first.phonetics?.find((item) => item.text)?.text ?? '';
  const audio = first.phonetics?.find((item) => item.audio)?.audio;
  const meanings = (first.meanings ?? [])
    .map((meaning) => ({
      partOfSpeech: meaning.partOfSpeech ?? '—',
      definitions: (meaning.definitions ?? [])
        .filter((definition) => definition.definition)
        .slice(0, 3)
        .map((definition) => ({ definition: definition.definition as string, example: definition.example })),
    }))
    .filter((meaning) => meaning.definitions.length > 0)
    .slice(0, 4);
  if (!meanings.length) throw new LanguageApiError('not_found');
  return { word: first.word ?? '', phonetic, audio, meanings, source: 'free-dictionary' };
}

/** English dictionary lookup backed by dictionaryapi.dev (free, no key). */
export async function lookupEnglishWord(word: string): Promise<WordLookup> {
  const query = word.trim().toLowerCase();
  if (!/^[a-z][a-z'-]{0,39}$/i.test(query)) throw new LanguageApiError('invalid');
  const base = getApiBaseUrl();
  if (base) {
    try {
      const response = await fetchWithTimeout(`${base}/api/languages/dictionary/en/${encodeURIComponent(query)}`);
      if (response.ok) {
        const body = (await response.json()) as { entry?: WordLookup };
        if (body.entry?.meanings?.length) return { ...body.entry, source: 'free-dictionary' };
      }
      if (response.status === 404) throw new LanguageApiError('not_found');
    } catch (error) {
      if (error instanceof LanguageApiError) throw error;
      // Fall through to the public API when the gateway is unreachable.
    }
  }
  try {
    const response = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(query)}`);
    if (response.status === 404) throw new LanguageApiError('not_found');
    if (!response.ok) throw new LanguageApiError('unavailable');
    return mapFreeDictionary((await response.json()) as Parameters<typeof mapFreeDictionary>[0]);
  } catch (error) {
    if (error instanceof LanguageApiError) throw error;
    throw new LanguageApiError('unavailable');
  }
}

/** Server-side AI tutor. Provider keys never leave the C++ backend. */
export async function askLanguageTutor(payload: TutorRequest): Promise<TutorResult> {
  const token = getAuthIdToken();
  if (!token) throw new LanguageApiError('session_required');
  const base = getApiBaseUrl();
  if (!base) throw new LanguageApiError('unavailable', 'backend_not_configured');
  try {
    const response = await fetchWithTimeout(
      `${base}/api/languages/tutor`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      },
      35000
    );
    const body = (await response.json().catch(() => ({}))) as Partial<TutorResult> & { error?: string };
    if (response.status === 401) throw new LanguageApiError('session_required');
    if (!response.ok || !body.content) {
      throw new LanguageApiError(response.status === 429 ? 'rate_limited' : 'unavailable', body.error);
    }
    return {
      content: body.content,
      suggestedFollowUps: Array.isArray(body.suggestedFollowUps) ? body.suggestedFollowUps : [],
      isDemo: Boolean(body.isDemo),
      provider: body.provider,
    };
  } catch (error) {
    if (error instanceof LanguageApiError) throw error;
    throw new LanguageApiError('unavailable');
  }
}

let cachedVoices: SpeechSynthesisVoice[] = [];

function pickVoice(locale: string): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  if (!cachedVoices.length) cachedVoices = window.speechSynthesis.getVoices();
  const language = locale.toLowerCase();
  const base = language.split('-')[0];
  return (
    cachedVoices.find((voice) => voice.lang.toLowerCase() === language) ??
    cachedVoices.find((voice) => voice.lang.toLowerCase().startsWith(base + '-')) ??
    cachedVoices.find((voice) => voice.lang.toLowerCase() === base)
  );
}

/** Free browser text-to-speech (Web Speech API). Returns false when unavailable. */
export function speakText(text: string, locale: string, rate = 0.86): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = rate;
    utterance.pitch = 1.02;
    const voice = pickVoice(locale);
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function primeSpeechVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices();
  if (!cachedVoices.length) {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      cachedVoices = window.speechSynthesis.getVoices();
    }, { once: true });
  }
}
