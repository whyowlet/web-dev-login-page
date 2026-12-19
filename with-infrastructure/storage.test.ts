// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { loadSavedLogin, saveLogin, STORAGE_KEY } from './storage';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe('saveLogin и loadSavedLogin', () => {
  it('возвращает null, если ничего не сохранено', () => {
    expect(loadSavedLogin()).toBeNull();
  });

  it('при persistent=true сохраняет в localStorage', () => {
    saveLogin('a@b.co', true);
    expect(localStorage.getItem(STORAGE_KEY)).toBe('a@b.co');
    expect(sessionStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(loadSavedLogin()).toEqual({ login: 'a@b.co', persistent: true });
  });

  it('при persistent=false сохраняет в sessionStorage', () => {
    saveLogin('a@b.co', false);
    expect(sessionStorage.getItem(STORAGE_KEY)).toBe('a@b.co');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(loadSavedLogin()).toEqual({ login: 'a@b.co', persistent: false });
  });

  it('при повторном сохранении убирает логин из другого хранилища', () => {
    saveLogin('a@b.co', true);
    saveLogin('a@b.co', false);
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
