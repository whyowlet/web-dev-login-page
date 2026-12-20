import { describe, expect, it } from 'vitest';
import { checkCredentials } from './auth';

describe('checkCredentials', () => {
  it('принимает верную пару', () => {
    expect(
      checkCredentials({ login: 'login@example.com', password: 'password123' }),
    ).toBe(true);
  });

  it('отклоняет неверный пароль', () => {
    expect(
      checkCredentials({ login: 'login@example.com', password: 'wrong123' }),
    ).toBe(false);
  });

  it('отклоняет неверный логин', () => {
    expect(
      checkCredentials({ login: 'other@example.com', password: 'password123' }),
    ).toBe(false);
  });

  it('учитывает регистр', () => {
    expect(
      checkCredentials({ login: 'LOGIN@example.com', password: 'password123' }),
    ).toBe(false);
  });
});
