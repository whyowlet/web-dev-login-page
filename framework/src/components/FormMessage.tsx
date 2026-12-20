import type { MessageType } from '../lib/types';

interface FormMessageProps {
  message: string;
  type: MessageType;
}

export function FormMessage({ message, type }: FormMessageProps) {
  const className = type ? `form-message is-${type}` : 'form-message';
  return (
    <p id="form-message" className={className} role="status" aria-live="polite">
      {message}
    </p>
  );
}
