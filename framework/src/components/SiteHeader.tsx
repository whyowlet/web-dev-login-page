interface SiteHeaderProps {
  onLogoClick: () => void;
}

export function SiteHeader({ onLogoClick }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <button type="button" className="site-header__logo" onClick={onLogoClick}>
        Авторизация
      </button>
    </header>
  );
}
