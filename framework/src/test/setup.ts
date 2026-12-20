import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { useAuthStore } from '../store/authStore';

const initialAuthState = useAuthStore.getState();

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  useAuthStore.setState(initialAuthState, true);
});

afterEach(() => {
  cleanup();
});
