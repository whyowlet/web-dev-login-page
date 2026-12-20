import { useRef } from 'react';
import { LoginCard } from '../components/LoginCard';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { launchConfetti } from '../lib/confetti';

export function LoginPage() {
  const clicks = useRef(0);

  const handleLogoClick = () => {
    clicks.current += 1;
    if (clicks.current === 5) {
      clicks.current = 0;
      launchConfetti(150);
    }
  };

  return (
    <>
      <SiteHeader onLogoClick={handleLogoClick} />
      <main>
        <LoginCard />
      </main>
      <SiteFooter />
    </>
  );
}
