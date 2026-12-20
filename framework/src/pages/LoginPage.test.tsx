import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { launchConfetti } from '../lib/confetti';
import { LoginPage } from './LoginPage';

vi.mock('../lib/confetti', () => ({ launchConfetti: vi.fn() }));

beforeEach(() => {
  vi.mocked(launchConfetti).mockClear();
});

describe('LoginPage', () => {
  it('содержит шапку, основную область, подвал и заголовок', () => {
    render(<LoginPage />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Вход в аккаунт' }),
    ).toBeInTheDocument();
  });

  it('пасхалка срабатывает на пятый клик по логотипу', async () => {
    render(<LoginPage />);
    const logo = screen.getByRole('button', { name: 'Авторизация' });
    for (let i = 0; i < 4; i += 1) await userEvent.click(logo);
    expect(launchConfetti).not.toHaveBeenCalled();
    await userEvent.click(logo);
    expect(launchConfetti).toHaveBeenCalledWith(150);
  });

  it('нажатие на соцсеть показывает сообщение, что вход недоступен', async () => {
    render(<LoginPage />);
    await userEvent.click(screen.getByRole('button', { name: 'Google' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Вход через Google пока что недоступен',
    );
  });
});
