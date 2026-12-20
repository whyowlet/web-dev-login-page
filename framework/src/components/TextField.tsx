import type { ComponentProps } from 'react';

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id'> {
  id: string;
  label: string;
  error: string;
  attempt: number;
}

export function TextField({
  id,
  label,
  error,
  attempt,
  ...inputProps
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const className = error
    ? `field is-invalid ${attempt % 2 === 0 ? 'shake-even' : 'shake-odd'}`
    : 'field';

  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        aria-describedby={errorId}
        aria-invalid={error ? true : undefined}
        {...inputProps}
      />
      <p id={errorId} className="field__error">
        {error}
      </p>
    </div>
  );
}
