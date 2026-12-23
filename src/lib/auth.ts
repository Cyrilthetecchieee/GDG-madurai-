const SESSION_KEY = 'gdg_madurai_session';

export interface AuthSession {
  email: string;
  signedInAt: string;
}

export function getSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed.email) return null;
    return { email: parsed.email, signedInAt: parsed.signedInAt ?? new Date().toISOString() };
  } catch {
    return null;
  }
}

export function signIn(email: string): AuthSession {
  const session: AuthSession = { email, signedInAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
  return session;
}

export function signOut(): void {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors.
  }
}
