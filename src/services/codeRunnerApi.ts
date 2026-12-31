import { getAuthIdToken } from './auth';
import { getApiBaseUrl } from './apiConfig';

export type CodeRunnerErrorCode =
  | 'unavailable'
  | 'session_required'
  | 'rate_limited'
  | 'invalid'
  | 'too_large'
  | 'timeout'
  | 'failed';

export class CodeRunnerError extends Error {
  code: CodeRunnerErrorCode;
  constructor(code: CodeRunnerErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'CodeRunnerError';
    this.code = code;
  }
}

export interface CodeRunResult {
  supported: boolean;
  provider?: 'paiza';
  language?: string;
  stdout?: string;
  stderr?: string;
  buildStdout?: string;
  buildStderr?: string;
  exitCode?: string;
  buildExitCode?: string;
  buildResult?: string;
  result?: string;
  time?: string;
  memory?: string;
}

/** Real code execution through the authenticated C++ gateway (Paiza.io). */
export async function runCodeOnServer(
  language: string,
  sourceCode: string,
  stdin = ''
): Promise<CodeRunResult> {
  const base = getApiBaseUrl();
  if (!base) throw new CodeRunnerError('unavailable', 'backend_not_configured');
  const token = getAuthIdToken();
  if (!token) throw new CodeRunnerError('session_required');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 40000);
  try {
    const response = await fetch(`${base}/api/code/run`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ language, sourceCode, stdin }),
      signal: controller.signal,
    });
    const body = (await response.json().catch(() => ({}))) as CodeRunResult & { error?: string };
    if (response.ok && typeof body.supported === 'boolean') {
      return body;
    }
    if (response.status === 401 || response.status === 403) throw new CodeRunnerError('session_required');
    if (response.status === 429) throw new CodeRunnerError('rate_limited');
    if (response.status === 400) throw new CodeRunnerError('invalid', body.error);
    if (response.status === 413) throw new CodeRunnerError('too_large', body.error);
    if (response.status === 504 || body.error === 'runner_timeout') throw new CodeRunnerError('timeout', body.error);
    if (response.status === 503 || body.error === 'runner_unavailable') {
      throw new CodeRunnerError('unavailable', body.error);
    }
    throw new CodeRunnerError('failed', body.error);
  } catch (error) {
    if (error instanceof CodeRunnerError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new CodeRunnerError('timeout');
    }
    throw new CodeRunnerError('unavailable');
  } finally {
    clearTimeout(timer);
  }
}
