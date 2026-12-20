import type { ReactNode } from 'react';

export function Divider({ children }: { children: ReactNode }) {
  return (
    <p className="divider">
      <span>{children}</span>
    </p>
  );
}
