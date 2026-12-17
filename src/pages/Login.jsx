import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { hash } from '../lib/storage.js';
import usePageTitle from '../lib/usePageTitle.js';

export default function Login() {
  usePageTitle('Вход');
  const { users, user, login } = useShop();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  if (user) return <Navigate to="/account" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const mail = email.trim().toLowerCase();
    if (!mail || !pass) return setError('Введите e-mail и пароль.');
    const u = users[mail];
    if (!u || u.pass !== (await hash(pass))) return setError('Неверный e-mail или пароль.');
    login(mail);
    navigate('/account');
  };

  return (
    <AuthShell
      title="Вход"
      lead="С возвращением!"
      subtitle="Войдите, чтобы видеть заказы и избранное."
    >
      <form id="login-form" className="order-page-form" noValidate onSubmit={submit}>
        <label htmlFor="l-email">E-mail</label>
        <input
          id="l-email"
          type="email"
          required
          autoComplete="email"
          aria-describedby={error ? 'auth-msg' : undefined}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="l-pass">Пароль</label>
        <input
          id="l-pass"
          type={show ? 'text' : 'password'}
          required
          autoComplete="current-password"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'auth-msg' : undefined}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <label className="check">
          <input
            id="show-pass"
            type="checkbox"
            checked={show}
            onChange={(e) => setShow(e.target.checked)}
          />{' '}
          Показать пароль
        </label>
        <p id="auth-msg" className="alert alert--bad" role="alert" hidden={!error}>
          {error}
        </p>
        <button className="button" type="submit">
          Войти
        </button>
      </form>
      <p className="auth__switch">
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </AuthShell>
  );
}
