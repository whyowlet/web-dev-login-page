import { create } from 'zustand';
import { checkCredentials } from '../lib/auth';
import { loadSavedLogin, saveLogin } from '../lib/storage';
import type { Credentials, MessageType, SavedLogin } from '../lib/types';

const DELAY_MS = 1000;

export type AuthStatus = 'idle' | 'loading' | 'success' | 'error';

interface AuthState {
  status: AuthStatus;
  user: string | null;
  savedLogin: SavedLogin | null;
  message: string;
  messageType: MessageType;
  login: (credentials: Credentials, remember: boolean) => Promise<boolean>;
  showMessage: (text: string, type?: MessageType) => void;
  clearMessage: () => void;
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const initialSaved = loadSavedLogin();

export const useAuthStore = create<AuthState>()((set) => ({
  status: 'idle',
  user: null,
  savedLogin: initialSaved,
  message: initialSaved
    ? `С возвращением, ${initialSaved.login}! Введите пароль, чтобы войти.`
    : '',
  messageType: '',

  login: async (credentials, remember) => {
    set({ status: 'loading', message: 'Проверяем данные…', messageType: '' });
    await wait(DELAY_MS);

    if (checkCredentials(credentials)) {
      saveLogin(credentials.login, remember);
      set({
        status: 'success',
        user: credentials.login,
        message: `Добро пожаловать, ${credentials.login}!`,
        messageType: 'success',
      });
      return true;
    }

    set({
      status: 'error',
      message: 'Не удалось войти. Проверьте данные и попробуйте снова.',
      messageType: 'error',
    });
    return false;
  },

  showMessage: (text, type = '') => set({ message: text, messageType: type }),
  clearMessage: () => set({ message: '', messageType: '' }),
}));
