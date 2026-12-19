import type { Credentials, MessageType } from './types';
import { checkCredentials } from './auth';
import { loadSavedLogin, saveLogin } from './storage';
import { validateLogin, validatePassword } from './validation';

const DELAY_MS = 1000;

function getElement<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Элемент не найден: ${selector}`);
  return el;
}

const form = getElement<HTMLFormElement>('#login-form');
const loginInput = getElement<HTMLInputElement>('#login');
const passwordInput = getElement<HTMLInputElement>('#password');
const rememberInput = getElement<HTMLInputElement>('#remember');
const submitBtn = getElement<HTMLButtonElement>('.submit-btn');
const formMessage = getElement<HTMLParagraphElement>('#form-message');

const setFieldError = (input: HTMLInputElement, message: string): void => {
  const field = input.closest<HTMLElement>('.field');
  const errorEl = document.getElementById(`${input.id}-error`);
  if (!field || !errorEl) return;
  errorEl.textContent = message;
  field.classList.remove('is-invalid');
  if (message) {
    void field.offsetWidth;
    field.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
};

const setFormMessage = (text: string, type: MessageType = ''): void => {
  formMessage.textContent = text;
  formMessage.className = type ? `form-message is-${type}` : 'form-message';
};

const setLoading = (isLoading: boolean): void => {
  submitBtn.classList.toggle('is-loading', isLoading);
  submitBtn.disabled = isLoading;
  submitBtn.setAttribute('aria-busy', String(isLoading));
};

function restoreSavedLogin(): void {
  const saved = loadSavedLogin();
  if (!saved) return;
  loginInput.value = saved.login;
  rememberInput.checked = saved.persistent;
  setFormMessage(
    `С возвращением, ${saved.login}! Введите пароль, чтобы войти.`,
  );
}

function handleLoginResult({ login, password }: Credentials): void {
  if (checkCredentials({ login, password })) {
    saveLogin(login, rememberInput.checked);
    passwordInput.value = '';
    setFormMessage(`Добро пожаловать, ${login}!`, 'success');
    launchConfetti();
  } else {
    setFieldError(passwordInput, 'Неверный email или пароль');
    setFormMessage(
      'Не удалось войти. Проверьте данные и попробуйте снова.',
      'error',
    );
    passwordInput.focus();
    passwordInput.select();
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;
  const loginError = validateLogin(login);
  const passwordError = validatePassword(password);

  setFieldError(loginInput, loginError);
  setFieldError(passwordInput, passwordError);

  if (loginError || passwordError) {
    setFormMessage('Исправьте ошибки в форме', 'error');
    (loginError ? loginInput : passwordInput).focus();
    return;
  }

  setFormMessage('Проверяем данные…');
  setLoading(true);
  setTimeout(() => {
    setLoading(false);
    handleLoginResult({ login, password });
  }, DELAY_MS);
});

[loginInput, passwordInput].forEach((input) => {
  input.addEventListener('input', () => {
    setFieldError(input, '');
    setFormMessage('');
  });
});

loginInput.addEventListener('blur', () => {
  if (loginInput.value)
    setFieldError(loginInput, validateLogin(loginInput.value.trim()));
});

document.querySelectorAll('.social__btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setFormMessage(
      `Вход через ${btn.textContent.trim()} пока что недоступен`,
      'error',
    );
  });
});

function launchConfetti(count = 80) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#008F00', '#941100', '#FF9300', '#FFB400', '#9D7A71'];

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.setAttribute('aria-hidden', 'true');
    Object.assign(piece.style, {
      position: 'fixed',
      top: '-20px',
      left: `${Math.random() * 100}vw`,
      width: '8px',
      height: '14px',
      background: colors[i % colors.length],
      pointerEvents: 'none',
      zIndex: '1000',
    });
    document.body.append(piece);

    const fall = piece.animate(
      [
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        {
          transform: `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 720}deg)`,
          opacity: 0.8,
        },
      ],
      { duration: 1800 + Math.random() * 1400, easing: 'ease-in' },
    );
    fall.onfinish = () => piece.remove();
  }
}

const logo = getElement<HTMLElement>('.site-header__logo');
let logoClicks = 0;
logo.addEventListener('click', () => {
  logoClicks += 1;
  if (logoClicks === 5) {
    logoClicks = 0;
    launchConfetti(150);
  }
});

restoreSavedLogin();
