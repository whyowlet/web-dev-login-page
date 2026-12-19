export const MIN_PASSWORD_LENGTH = 8;

export function validateLogin(value: string): string {
  if (!value) return 'Введите email';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value)
    ? ''
    : 'Введите корректный email, например email@example.com';
}

export function validatePassword(value: string): string {
  if (!value) return 'Введите пароль';
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Минимум ${MIN_PASSWORD_LENGTH} символов`;
  }
  if (!/\p{L}/u.test(value) || !/\d/.test(value)) {
    return 'Пароль должен содержать буквы и цифры';
  }
  return '';
}
