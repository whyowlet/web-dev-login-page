import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { launchConfetti } from '../lib/confetti';
import { useAuthStore } from '../store/authStore';
import { LoginForm } from './LoginForm';

vi.mock('../lib/confetti', () => ({ launchConfetti: vi.fn() }));

const loginMock = vi.fn();

beforeEach(() => {
  loginMock.mockReset();
  vi.mocked(launchConfetti).mockClear();
  useAuthStore.setState({ login: loginMock });
});

const email = () => screen.getByLabelText('Email');
const password = () => screen.getByLabelText('Пароль');
const submit = () => screen.getByRole('button', { name: 'Войти' });

describe('LoginForm', () => {
  it('при пустой отправке показывает ошибки и ставит фокус на email', async () => {
    render(<LoginForm />);
    await userEvent.click(submit());
    expect(email()).toHaveAccessibleDescription('Введите email');
    expect(password()).toHaveAccessibleDescription('Введите пароль');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Исправьте ошибки в форме',
    );
    expect(email()).toHaveFocus();
    expect(loginMock).not.toHaveBeenCalled();
  });

  it('проверяет формат email', async () => {
    render(<LoginForm />);
    await userEvent.type(email(), 'abc');
    await userEvent.type(password(), 'password123');
    await userEvent.click(submit());
    expect(email()).toHaveAccessibleDescription(/корректный email/);
    expect(loginMock).not.toHaveBeenCalled();
  });

  it('убирает ошибку, когда пользователь начинает исправлять поле', async () => {
    render(<LoginForm />);
    await userEvent.click(submit());
    await userEvent.type(email(), 'a');
    expect(email()).not.toHaveAccessibleDescription('Введите email');
  });

  it('передаёт введённые данные в хранилище', async () => {
    loginMock.mockResolvedValue(true);
    render(<LoginForm />);
    await userEvent.type(email(), 'login@example.com');
    await userEvent.type(password(), 'password123');
    await userEvent.click(submit());
    expect(loginMock).toHaveBeenCalledWith(
      { login: 'login@example.com', password: 'password123' },
      false,
    );
  });

  it('передаёт состояние галочки «Запомнить email»', async () => {
    loginMock.mockResolvedValue(true);
    render(<LoginForm />);
    await userEvent.type(email(), 'login@example.com');
    await userEvent.type(password(), 'password123');
    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Запомнить email' }),
    );
    await userEvent.click(submit());
    expect(loginMock).toHaveBeenCalledWith(expect.anything(), true);
  });

  it('при успехе запускает конфетти и очищает пароль', async () => {
    loginMock.mockResolvedValue(true);
    render(<LoginForm />);
    await userEvent.type(email(), 'login@example.com');
    await userEvent.type(password(), 'password123');
    await userEvent.click(submit());
    await waitFor(() => {
      expect(launchConfetti).toHaveBeenCalledTimes(1);
    });
    expect(password()).toHaveValue('');
  });

  it('при неверных данных показывает ошибку под паролем и возвращает ему фокус', async () => {
    loginMock.mockResolvedValue(false);
    render(<LoginForm />);
    await userEvent.type(email(), 'login@example.com');
    await userEvent.type(password(), 'wrong1234');
    await userEvent.click(submit());
    await waitFor(() => {
      expect(password()).toHaveAccessibleDescription(
        'Неверный email или пароль',
      );
    });
    expect(password()).toHaveFocus();
    expect(launchConfetti).not.toHaveBeenCalled();
  });

  it('подставляет сохранённый логин и состояние галочки', () => {
    useAuthStore.setState({
      savedLogin: { login: 'saved@example.com', persistent: true },
    });
    render(<LoginForm />);
    expect(email()).toHaveValue('saved@example.com');
    expect(
      screen.getByRole('checkbox', { name: 'Запомнить email' }),
    ).toBeChecked();
  });

  it('блокирует кнопку, пока идёт проверка', () => {
    useAuthStore.setState({ status: 'loading' });
    render(<LoginForm />);
    expect(submit()).toBeDisabled();
  });
});
