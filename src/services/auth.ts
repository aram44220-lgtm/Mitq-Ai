import type { AuthUser, GradeLevel } from '../types/app';

const USERS_KEY = 'mitq_ai_auth_users_v1';
const SESSION_KEY = 'mitq_ai_auth_session_v1';

function getApiBaseUrl(): string {
  const env =
    typeof import.meta !== 'undefined' && 'env' in import.meta
      ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      : undefined;
  return (env?.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
}

function isBackendEnabled(): boolean {
  return Boolean(getApiBaseUrl());
}

async function requestBackendAuth(path: string, payload: Record<string, unknown>): Promise<AuthResult> {
  try {
    const response = await fetch(`${getApiBaseUrl()}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await response.json().catch(() => ({}))) as {
      user?: AuthUser;
      idToken?: string;
      refreshToken?: string;
      expiresIn?: string;
      error?: string;
    };
    if (!response.ok || !body.user) {
      const code = body.error ?? 'storage_error';
      const mapped: AuthErrorCode =
        code === 'email_exists'
          ? 'email_exists'
          : code === 'account_not_found'
            ? 'account_not_found'
            : code === 'invalid_credentials'
              ? 'invalid_credentials'
              : code === 'weak_password'
                ? 'weak_password'
                : 'storage_error';
      return { ok: false, code: mapped };
    }
    const user: AuthUser = {
      ...body.user,
      provider: 'firebase',
      idToken: body.idToken,
      refreshToken: body.refreshToken,
      expiresAt: Date.now() + Number(body.expiresIn ?? 3600) * 1000,
    };
    setCurrentAuthUser(user);
    return { ok: true, user };
  } catch {
    return { ok: false, code: 'storage_error' };
  }
}

interface StoredAuthRecord {
  uid: string;
  email: string;
  displayName: string;
  grade: GradeLevel;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export type AuthErrorCode =
  | 'invalid_email'
  | 'weak_password'
  | 'password_mismatch'
  | 'missing_name'
  | 'email_exists'
  | 'invalid_credentials'
  | 'account_not_found'
  | 'storage_error';

export type AuthResult =
  | { ok: true; user: AuthUser }
  | { ok: false; code: AuthErrorCode };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(normalizeEmail(email));
}

export function getPasswordStrength(password: string): 0 | 1 | 2 | 3 {
  if (!password || password.length < 6) return 0;
  let score = 1;
  if (password.length >= 8 && /[A-Za-zԱ-ֆА-я]/.test(password) && /\d/.test(password)) {
    score = 2;
  }
  if (password.length >= 10 && /[^A-Za-z0-9Ա-ֆА-я]/.test(password)) {
    score = 3;
  }
  return score as 0 | 1 | 2 | 3;
}

export function validateRegistrationInput(input: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}): AuthErrorCode | null {
  if (!input.name.trim()) return 'missing_name';
  if (!isValidEmail(input.email)) return 'invalid_email';
  if (input.password.length < 6) return 'weak_password';
  if (input.password !== input.confirmPassword) return 'password_mismatch';
  return null;
}

export function validateLoginInput(input: {
  email: string;
  password: string;
}): AuthErrorCode | null {
  if (!isValidEmail(input.email)) return 'invalid_email';
  if (input.password.length < 6) return 'weak_password';
  return null;
}

function generateSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: enc.encode(salt),
      iterations: 60000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return Array.from(new Uint8Array(derivedBits), (b) => b.toString(16).padStart(2, '0')).join('');
}

function generateLocalUid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `local-${crypto.randomUUID()}`;
  }
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return `local-${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`;
}

function readUsers(): StoredAuthRecord[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredAuthRecord[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(records: StoredAuthRecord[]): boolean {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

function toAuthUser(record: StoredAuthRecord): AuthUser {
  return {
    uid: record.uid,
    email: record.email,
    displayName: record.displayName,
    grade: record.grade,
    createdAt: record.createdAt,
    provider: 'local',
  };
}

export function getCurrentAuthUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.uid || !parsed?.email) return null;
    if (isBackendEnabled() && parsed.provider !== 'firebase') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setCurrentAuthUser(user: AuthUser | null): void {
  try {
    if (!user) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
  } catch {
    // Ignore storage errors
  }
}

export async function registerWithEmail(input: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  grade: GradeLevel;
}): Promise<AuthResult> {
  const validationError = validateRegistrationInput(input);
  if (validationError) return { ok: false, code: validationError };

  if (isBackendEnabled()) {
    return requestBackendAuth('/api/auth/register', {
      displayName: input.name.trim(),
      email: normalizeEmail(input.email),
      password: input.password,
      grade: input.grade,
    });
  }

  const normalized = normalizeEmail(input.email);
  const users = readUsers();
  if (users.some((u) => u.email === normalized)) {
    return { ok: false, code: 'email_exists' };
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(input.password, salt);
  const record: StoredAuthRecord = {
    uid: generateLocalUid(),
    email: normalized,
    displayName: input.name.trim(),
    grade: input.grade,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  if (!writeUsers([...users, record])) {
    return { ok: false, code: 'storage_error' };
  }

  const user = toAuthUser(record);
  setCurrentAuthUser(user);
  return { ok: true, user };
}

export async function loginWithEmail(input: {
  email: string;
  password: string;
}): Promise<AuthResult> {
  const validationError = validateLoginInput(input);
  if (validationError) return { ok: false, code: validationError };

  if (isBackendEnabled()) {
    return requestBackendAuth('/api/auth/login', {
      email: normalizeEmail(input.email),
      password: input.password,
    });
  }

  const normalized = normalizeEmail(input.email);
  const users = readUsers();
  const record = users.find((u) => u.email === normalized);
  if (!record) {
    return { ok: false, code: 'account_not_found' };
  }

  const computedHash = await hashPassword(input.password, record.salt);
  if (computedHash !== record.passwordHash) {
    return { ok: false, code: 'invalid_credentials' };
  }

  const user = toAuthUser(record);
  setCurrentAuthUser(user);
  return { ok: true, user };
}

export function logoutAuthUser(): void {
  setCurrentAuthUser(null);
}

export function isFirebaseConfigured(): boolean {
  const env =
    typeof import.meta !== 'undefined' && 'env' in import.meta
      ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      : undefined;
  return Boolean(
    env?.VITE_FIREBASE_API_KEY && env?.VITE_FIREBASE_AUTH_DOMAIN && env?.VITE_FIREBASE_PROJECT_ID
  );
}

export function getAuthIdToken(): string | undefined {
  return getCurrentAuthUser()?.idToken;
}
