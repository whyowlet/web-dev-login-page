import type { Credentials } from './types';

const CORRECT_LOGIN = 'login@example.com';
const CORRECT_PASSWORD = 'password123';

export function checkCredentials({ login, password }: Credentials): boolean {
  return login === CORRECT_LOGIN && password === CORRECT_PASSWORD;
}
