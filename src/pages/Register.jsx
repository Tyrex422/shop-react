import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { hash } from '../lib/storage.js';
import usePageTitle from '../lib/usePageTitle.js';

export default function Register() {
  usePageTitle('Регистрация');
  const { users, user, setUsers, login } = useShop();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: '', email: '', phone: '', pass: '', pass2: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  if (user) return <Navigate to="/account" replace />;

  const bind = (k) => ({
    value: f[k],
    onChange: (e) => setF((x) => ({ ...x, [k]: e.target.value })),
  });
  const type = show ? 'text' : 'password';

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = f.email.trim().toLowerCase();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (f.pass !== f.pass2) return setError('Пароли не совпадают.');
    if (users[email]) return setError('Аккаунт с таким e-mail уже есть. Попробуйте войти.');
    setUsers({
      ...users,
      [email]: { name: f.name.trim(), phone: f.phone.trim(), pass: await hash(f.pass) },
    });
    login(email);
    navigate('/account');
  };

  return (
    <AuthShell title="Регистрация" lead="Создайте аккаунт" subtitle="Это займёт меньше минуты.">
      <form id="register-form" className="order-page-form" noValidate onSubmit={submit}>
        <label htmlFor="r-name">Имя</label>
        <input id="r-name" required minLength={2} autoComplete="given-name" {...bind('name')} />
        <label htmlFor="r-email">E-mail</label>
        <input id="r-email" type="email" required autoComplete="email" {...bind('email')} />
        <label htmlFor="r-phone">Телефон (необязательно)</label>
        <input
          id="r-phone"
          type="tel"
          pattern={String.raw`[0-9 +\(\)\-]{10,18}`}
          autoComplete="tel"
          {...bind('phone')}
        />
        <label htmlFor="r-pass">Пароль (от 6 символов)</label>
        <input
          id="r-pass"
          type={type}
          required
          minLength={6}
          autoComplete="new-password"
          {...bind('pass')}
        />
        <label htmlFor="r-pass2">Повторите пароль</label>
        <input
          id="r-pass2"
          type={type}
          required
          autoComplete="new-password"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'auth-msg' : undefined}
          {...bind('pass2')}
        />
        <label className="check">
          <input
            id="show-pass"
            type="checkbox"
            checked={show}
            onChange={(e) => setShow(e.target.checked)}
          />{' '}
          Показать пароли
        </label>
        <p id="auth-msg" className="alert alert--bad" role="alert" hidden={!error}>
          {error}
        </p>
        <button className="button" type="submit">
          Создать аккаунт
        </button>
      </form>
      <p className="auth__switch">
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </AuthShell>
  );
}
