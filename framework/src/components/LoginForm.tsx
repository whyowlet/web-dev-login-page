import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { launchConfetti } from '../lib/confetti';
import { validateLogin, validatePassword } from '../lib/validation';
import { useAuthStore } from '../store/authStore';
import { Checkbox } from './Checkbox';
import { FormMessage } from './FormMessage';
import { SubmitButton } from './SubmitButton';
import { TextField } from './TextField';

export function LoginForm() {
  const savedLogin = useAuthStore((s) => s.savedLogin);
  const status = useAuthStore((s) => s.status);
  const message = useAuthStore((s) => s.message);
  const messageType = useAuthStore((s) => s.messageType);
  const submitLogin = useAuthStore((s) => s.login);
  const showMessage = useAuthStore((s) => s.showMessage);
  const clearMessage = useAuthStore((s) => s.clearMessage);

  const [login, setLogin] = useState(savedLogin?.login ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(savedLogin?.persistent ?? false);
  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [attempt, setAttempt] = useState(0);

  const loginRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleLoginChange = (event: ChangeEvent<HTMLInputElement>) => {
    setLogin(event.target.value);
    setLoginError('');
    clearMessage();
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
    setPasswordError('');
    clearMessage();
  };

  const handleLoginBlur = () => {
    if (login) setLoginError(validateLogin(login.trim()));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedLogin = login.trim();
    const nextLoginError = validateLogin(trimmedLogin);
    const nextPasswordError = validatePassword(password);

    setLoginError(nextLoginError);
    setPasswordError(nextPasswordError);
    setAttempt((n) => n + 1);

    if (nextLoginError || nextPasswordError) {
      showMessage('Исправьте ошибки в форме', 'error');
      (nextLoginError ? loginRef : passwordRef).current?.focus();
      return;
    }

    const success = await submitLogin(
      { login: trimmedLogin, password },
      remember,
    );
    if (success) {
      setPassword('');
      launchConfetti();
    } else {
      setPasswordError('Неверный email или пароль');
      passwordRef.current?.focus();
      passwordRef.current?.select();
    }
  };

  return (
    <form id="login-form" noValidate onSubmit={handleSubmit}>
      <TextField
        ref={loginRef}
        id="login"
        label="Email"
        type="email"
        autoComplete="username"
        required
        value={login}
        onChange={handleLoginChange}
        onBlur={handleLoginBlur}
        error={loginError}
        attempt={attempt}
      />
      <TextField
        ref={passwordRef}
        id="password"
        label="Пароль"
        type="password"
        autoComplete="current-password"
        required
        minLength={8}
        value={password}
        onChange={handlePasswordChange}
        error={passwordError}
        attempt={attempt}
      />
      <Checkbox
        id="remember"
        label="Запомнить email"
        checked={remember}
        onChange={(event) => {
          setRemember(event.target.checked);
        }}
      />
      <FormMessage message={message} type={messageType} />
      <SubmitButton loading={status === 'loading'}>Войти</SubmitButton>
    </form>
  );
}
