const PROVIDERS = [
  { id: 'google', label: 'Google' },
  { id: 'apple', label: 'Apple' },
] as const;

interface SocialButtonsProps {
  onSelect: (label: string) => void;
}

export function SocialButtons({ onSelect }: SocialButtonsProps) {
  return (
    <div
      className="social"
      role="group"
      aria-label="Войти через социальные сети"
    >
      {PROVIDERS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className="social__btn"
          data-provider={id}
          onClick={() => {
            onSelect(label);
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
