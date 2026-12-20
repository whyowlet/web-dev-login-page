import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from '../lib/storage';
import { useAuthStore } from './authStore';

const correct = { login: 'login@example.com', password: 'password123' };

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

async function runLogin(credentials: typeof correct, remember: boolean) {
  const promise = useAuthStore.getState().login(credentials, remember);
  await vi.advanceTimersByTimeAsync(1000);
  return promise;
}

describe('authStore.login', () => {
  it('на время проверки ставит статус loading', async () => {
    const promise = useAuthStore.getState().login(correct, false);
    expect(useAuthStore.getState().status).toBe('loading');
    await vi.advanceTimersByTimeAsync(1000);
    await promise;
  });

  it('при верных данных входит и показывает приветствие', async () => {
    await expect(runLogin(correct, false)).resolves.toBe(true);
    const state = useAuthStore.getState();
    expect(state.status).toBe('success');
    expect(state.user).toBe(correct.login);
    expect(state.messageType).toBe('success');
  });

  it('при неверных данных возвращает false и показывает ошибку', async () => {
    await expect(
      runLogin({ ...correct, password: 'wrong123' }, false),
    ).resolves.toBe(false);
    const state = useAuthStore.getState();
    expect(state.status).toBe('error');
    expect(state.user).toBeNull();
    expect(state.messageType).toBe('error');
  });

  it('с галочкой сохраняет логин в localStorage', async () => {
    await runLogin(correct, true);
    expect(localStorage.getItem(STORAGE_KEY)).toBe(correct.login);
  });

  it('без галочки сохраняет логин в sessionStorage', async () => {
    await runLogin(correct, false);
    expect(sessionStorage.getItem(STORAGE_KEY)).toBe(correct.login);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});

describe('сообщения', () => {
  it('showMessage задаёт, а clearMessage очищает сообщение', () => {
    useAuthStore.getState().showMessage('Привет', 'error');
    expect(useAuthStore.getState().message).toBe('Привет');
    useAuthStore.getState().clearMessage();
    expect(useAuthStore.getState().message).toBe('');
  });
});
