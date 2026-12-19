import type { SavedLogin } from './types';

export const STORAGE_KEY = 'savedLogin';

export function saveLogin(login: string, persistent: boolean): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    (persistent ? localStorage : sessionStorage).setItem(STORAGE_KEY, login);
  } catch {
    /*хранилище недоступно*/
  }
}

export function loadSavedLogin(): SavedLogin | null {
  try {
    const fromLocal = localStorage.getItem(STORAGE_KEY);
    if (fromLocal) return { login: fromLocal, persistent: true };
    const fromSession = sessionStorage.getItem(STORAGE_KEY);
    return fromSession ? { login: fromSession, persistent: false } : null;
  } catch {
    return null;
  }
}
