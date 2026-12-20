import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';
import { FormMessage } from './FormMessage';
import { SocialButtons } from './SocialButtons';
import { SubmitButton } from './SubmitButton';

describe('Checkbox', () => {
  it('переключается по клику на подпись', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox
        id="remember"
        label="Запомнить email"
        checked={false}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByText('Запомнить email'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('отражает состояние checked', () => {
    render(
      <Checkbox
        id="remember"
        label="Запомнить email"
        checked
        onChange={vi.fn()}
      />,
    );
    expect(
      screen.getByRole('checkbox', { name: 'Запомнить email' }),
    ).toBeChecked();
  });
});

describe('FormMessage', () => {
  it('показывает текст в области status с классом по типу', () => {
    render(<FormMessage message="Готово" type="success" />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Готово');
    expect(status).toHaveClass('is-success');
  });

  it('без типа не добавляет класс состояния', () => {
    render(<FormMessage message="" type="" />);
    expect(screen.getByRole('status')).not.toHaveClass(
      'is-error',
      'is-success',
    );
  });
});

describe('SubmitButton', () => {
  it('в обычном состоянии доступна', () => {
    render(<SubmitButton loading={false}>Войти</SubmitButton>);
    expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled();
  });

  it('при загрузке заблокирована и помечена как занятая', () => {
    render(<SubmitButton loading>Войти</SubmitButton>);
    const button = screen.getByRole('button', { name: 'Войти' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveClass('is-loading');
  });
});

describe('SocialButtons', () => {
  it('содержит кнопки входа в группе с подписью', () => {
    render(<SocialButtons onSelect={vi.fn()} />);
    const group = screen.getByRole('group', {
      name: 'Войти через социальные сети',
    });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('передаёт название выбранной соцсети', async () => {
    const onSelect = vi.fn();
    render(<SocialButtons onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: 'Google' }));
    expect(onSelect).toHaveBeenCalledWith('Google');
  });
});
