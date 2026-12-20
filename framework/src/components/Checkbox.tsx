import type { ComponentProps } from 'react';

interface CheckboxProps extends Omit<ComponentProps<'input'>, 'id' | 'type'> {
  id: string;
  label: string;
}

export function Checkbox({ id, label, ...inputProps }: CheckboxProps) {
  return (
    <div className="remember">
      <input id={id} name={id} type="checkbox" {...inputProps} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
