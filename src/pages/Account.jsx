import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { byId, finalPrice, formatPrice } from '../lib/shop.js';
import usePageTitle from '../lib/usePageTitle.js';

export default function Account() {
  usePageTitle('Личный кабинет');
  const { user, session, users, setUsers, logout, orders: allOrders, fav } = useShop();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saved, setSaved] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const orders = allOrders.filter((o) => o.email === session).reverse();
  const spent = orders.reduce((s, o) => s + o.total, 0);

  const saveProfile = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setUsers({ ...users, [session]: { ...user, name: name.trim(), phone: phone.trim() } });
    setName(name.trim());
    setPhone(phone.trim());
    setSaved(true);
  };
  const remove = () => {
    if (!confirm('Удалить аккаунт? История заказов останется только на этом устройстве.')) return;
    const { [session]: _, ...rest } = users;
    setUsers(rest);
    logout();
  };

  return (
    <div className="section">
      <div className="account-head">
        <h1>Здравствуйте, {user.name}!</h1>
        <button type="button" className="button button--secondary" onClick={logout}>
          Выйти
        </button>
      </div>
      <ul className="account-stats">
        <li>
          <strong>{orders.length}</strong> заказов
        </li>
        <li>
          <strong>{formatPrice(spent)}</strong> потрачено
        </li>
        <li>
          <strong>{fav.length}</strong> в избранном
        </li>
      </ul>

      <h2>Профиль</h2>
      <form id="profile" className="order-page-form" noValidate onSubmit={saveProfile}>
        <label htmlFor="p-email">E-mail</label>
        <input id="p-email" value={session} readOnly />
        <label htmlFor="p-name">Имя</label>
        <input
          id="p-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSaved(false);
          }}
          required
          minLength={2}
        />
        <label htmlFor="p-phone">Телефон</label>
        <input
          id="p-phone"
          type="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setSaved(false);
          }}
          pattern={String.raw`[0-9 +\(\)\-]{10,18}`}
        />
        <p id="p-msg" role="status" className="alert alert--ok" hidden={!saved}>
          Профиль сохранён.
        </p>
        <button className="button" type="submit">
          Сохранить
        </button>
      </form>

      <h2>История заказов</h2>
      {orders.length ? (
        <div className="table-wrap" tabIndex={0} role="region" aria-label="История заказов">
          <table className="compare-table">
            <caption>Ваши заказы</caption>
            <thead>
              <tr>
                <th scope="col">№</th>
                <th scope="col">Дата</th>
                <th scope="col">Состав</th>
                <th scope="col">Сумма</th>
                <th scope="col">Статус</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id + o.date}>
                  <th scope="row">{o.id}</th>
                  <td>{new Date(o.date).toLocaleDateString('ru-RU')}</td>
                  <td>{o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</td>
                  <td>{formatPrice(o.total)}</td>
                  <td>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>
          Заказов пока нет. <Link to="/catalog">Перейти в каталог</Link>.
        </p>
      )}

      <h2>Избранное</h2>
      {fav.length ? (
        <ul className="list">
          {fav.map((id) => {
            const p = byId(id);
            return (
              <li key={id}>
                <Link to={`/product/${id}`}>{p.name}</Link>
                <span>{formatPrice(finalPrice(p))}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>В избранном пусто.</p>
      )}

      <p>
        <button type="button" className="button button--secondary" onClick={remove}>
          Удалить аккаунт
        </button>
      </p>
    </div>
  );
}
