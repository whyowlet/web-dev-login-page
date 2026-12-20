import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from './TextField';

describe('TextField', () => {
  it('связывает подпись с полем', () => {
    render(<TextField id="login" label="Email" error="" attempt={0} />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('показывает ошибку и связывает её с полем для скринридера', () => {
    render(
      <TextField id="login" label="Email" error="Введите email" attempt={0} />,
    );
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Введите email');
    expect(input.closest('.field')).toHaveClass('is-invalid');
  });

  it('без ошибки не помечает поле некорректным', () => {
    render(<TextField id="login" label="Email" error="" attempt={0} />);
    const input = screen.getByLabelText('Email');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input.closest('.field')).not.toHaveClass('is-invalid');
  });

  it('чередует класс анимации по номеру попытки', () => {
    const { rerender } = render(
      <TextField id="login" label="Email" error="Ошибка" attempt={0} />,
    );
    const field = () => screen.getByLabelText('Email').closest('.field');
    expect(field()).toHaveClass('shake-even');
    rerender(<TextField id="login" label="Email" error="Ошибка" attempt={1} />);
    expect(field()).toHaveClass('shake-odd');
  });

  it('вызывает onChange при вводе', async () => {
    const onChange = vi.fn();
    render(
      <TextField
        id="login"
        label="Email"
        error=""
        attempt={0}
        onChange={onChange}
      />,
    );
    await userEvent.type(screen.getByLabelText('Email'), 'ab');
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
