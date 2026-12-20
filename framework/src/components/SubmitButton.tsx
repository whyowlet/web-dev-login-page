import type { ReactNode } from 'react';

interface SubmitButtonProps {
  loading: boolean;
  children: ReactNode;
}

export function SubmitButton({ loading, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className={loading ? 'submit-btn is-loading' : 'submit-btn'}
      disabled={loading}
      aria-busy={loading}
    >
      {children}
    </button>
  );
}
