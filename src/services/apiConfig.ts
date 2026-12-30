const PRODUCTION_API_BASE_URL = 'https://mitq-ai-api.onrender.com';

function isLocalhostUrl(value: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(value);
}

export function getApiBaseUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';
  const usableConfiguredUrl = import.meta.env.PROD && isLocalhostUrl(configuredUrl) ? '' : configuredUrl;
  const baseUrl = usableConfiguredUrl || (import.meta.env.PROD ? PRODUCTION_API_BASE_URL : '');
  return baseUrl.replace(/\/+$/, '');
}
