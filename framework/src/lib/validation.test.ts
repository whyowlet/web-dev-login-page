import { describe, expect, it } from 'vitest';
import {
  MIN_PASSWORD_LENGTH,
  validateLogin,
  validatePassword,
} from './validation';

describe('validateLogin', () => {
  it('требует непустое значение', () => {
    expect(validateLogin('')).toBe('Введите email');
  });

  it.each(['abc', 'a@b', 'a b@c.d', '@example.com'])(
    'отклоняет некорректный email',
    (value) => {
      expect(validateLogin(value)).not.toBe('');
    },
  );

  it('принимает корректный email', () => {
    expect(validateLogin('user@example.com')).toBe('');
  });
});

describe('validatePassword', () => {
  it('требует непустой пароль', () => {
    expect(validatePassword('')).toBe('Введите пароль');
  });

  it('отклоняет слишком короткий пароль', () => {
    expect(validatePassword('a1')).toBe(
      `Минимум ${MIN_PASSWORD_LENGTH} символов`,
    );
  });

  it.each(['abcdefgh', '12345678'])('требует и буквы, и цифры', (value) => {
    expect(validatePassword(value)).toBe(
      'Пароль должен содержать буквы и цифры',
    );
  });

  it('принимает пароль с кириллицей и цифрами', () => {
    expect(validatePassword('пароль123')).toBe('');
  });

  it('принимает корректный пароль', () => {
    expect(validatePassword('password123')).toBe('');
  });
});
