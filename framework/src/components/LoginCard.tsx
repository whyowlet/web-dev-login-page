import { useAuthStore } from '../store/authStore';
import { Divider } from './Divider';
import { LoginForm } from './LoginForm';
import { SocialButtons } from './SocialButtons';

export function LoginCard() {
  const showMessage = useAuthStore((s) => s.showMessage);

  return (
    <section className="login-card" aria-labelledby="login-title">
      <h1 id="login-title">Вход в аккаунт</h1>
      <SocialButtons
        onSelect={(label) => {
          showMessage(`Вход через ${label} пока что недоступен`, 'error');
        }}
      />
      <Divider>или по email</Divider>
      <LoginForm />
    </section>
  );
}
