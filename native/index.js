'use strict';

const CORRECT_LOGIN = 'login@example.com';
const CORRECT_PASSWORD = 'password123';
const STORAGE_KEY = 'savedLogin';
const MIN_PASSWORD_LENGTH = 8;
const DELAY_MS = 1000;

const form = document.querySelector('#login-form');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const rememberInput = document.querySelector('#remember');
const submitBtn = form.querySelector('.submit-btn');
const formMessage = document.querySelector('#form-message');

function validateLogin(value) {
    if (!value) return 'Введите email';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value)
        ? ''
        : 'Введите корректный email, например email@example.com';
}

function validatePassword(value) {
    if (!value) return 'Введите пароль';
    if (value.length < MIN_PASSWORD_LENGTH) {
        return `Минимум ${MIN_PASSWORD_LENGTH} символов`;
    }
    if (!/\p{L}/u.test(value) || !/\d/.test(value)) {
        return 'Пароль должен содержать буквы и цифры';
    }
    return '';
}

const setFieldError = (input, message) => {
    const field = input.closest('.field');
    const errorEl = document.getElementById(`${input.id}-error`);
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

const setFormMessage = (text, type = '') => {
    formMessage.textContent = text;
    formMessage.className = type ? `form-message is-${type}` : 'form-message';
};

const setLoading = (isLoading) => {
    submitBtn.classList.toggle('is-loading', isLoading);
    submitBtn.disabled = isLoading;
    submitBtn.setAttribute('aria-busy', String(isLoading));
};

function saveLogin(login, persistent) {
    try {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.removeItem(STORAGE_KEY);
        (persistent ? localStorage : sessionStorage).setItem(STORAGE_KEY, login);
    } catch {
    }
}

function loadSavedLogin() {
    try {
        const fromLocal = localStorage.getItem(STORAGE_KEY);
        if (fromLocal) return { login: fromLocal, persistent: true };
        const fromSession = sessionStorage.getItem(STORAGE_KEY);
        return fromSession ? { login: fromSession, persistent: false } : null;
    } catch {
        return null;
    }
}

function restoreSavedLogin() {
    const saved = loadSavedLogin();
    if (!saved) return;
    loginInput.value = saved.login;
    rememberInput.checked = saved.persistent;
    setFormMessage(`С возвращением, ${saved.login}! Введите пароль, чтобы войти.`);
}

function handleLoginResult(login, password) {
    if (login === CORRECT_LOGIN && password === CORRECT_PASSWORD) {
        saveLogin(login, rememberInput.checked);
        passwordInput.value = '';
        setFormMessage(`Добро пожаловать, ${login}!`, 'success');
        launchConfetti();
    } else {
        setFieldError(passwordInput, 'Неверный email или пароль');
        setFormMessage('Не удалось войти. Проверьте данные и попробуйте снова.', 'error');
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
        handleLoginResult(login, password);
    }, DELAY_MS);
});

[loginInput, passwordInput].forEach((input) => {
    input.addEventListener('input', () => {
        setFieldError(input, '');
        setFormMessage('');
    });
});

loginInput.addEventListener('blur', () => {
    if (loginInput.value) setFieldError(loginInput, validateLogin(loginInput.value.trim()));
});

document.querySelectorAll('.social__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        setFormMessage(
            `Вход через ${btn.textContent.trim()} пока что недоступен`,
            'error'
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
            { duration: 1800 + Math.random() * 1400, easing: 'ease-in' }
        );
        fall.onfinish = () => piece.remove();
    }
}

const logo = document.querySelector('.site-header__logo');
let logoClicks = 0;
logo.addEventListener('click', () => {
    logoClicks += 1;
    if (logoClicks === 5) {
        logoClicks = 0;
        launchConfetti(150);
    }
});

restoreSavedLogin();