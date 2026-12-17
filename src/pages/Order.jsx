import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { byId, finalPrice, formatPrice, shippingCost } from '../lib/shop.js';
import usePageTitle from '../lib/usePageTitle.js';

const emptyForm = (user, email) => ({
  name: user?.name ?? '',
  email: user ? email : '',
  phone: user?.phone ?? '',
  date: '',
  delivery: false,
  comment: '',
  agree: false,
});

export default function Order() {
  usePageTitle('Оформление заказа');
  const { cart, cartQty, cartSum, changeQty, clearCart, user, session, addOrder } = useShop();
  const [form, setForm] = useState(() => emptyForm(user, session));
  const [invalid, setInvalid] = useState([]);
  const [cartErr, setCartErr] = useState(false);
  const [done, setDone] = useState(null); // { id, n, email }

  const ids = Object.keys(cart);
  const ship = shippingCost(cartSum, form.delivery);
  useEffect(() => {
    if (ids.length) setCartErr(false);
  }, [ids.length]);

  const field = (name) => ({
    value: form[name],
    onChange: (e) =>
      setForm((f) => ({
        ...f,
        [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
      })),
    'aria-invalid': invalid.includes(name) ? 'true' : undefined,
  });
  const check = (name) => ({
    checked: form[name],
    onChange: field(name).onChange,
    'aria-invalid': field(name)['aria-invalid'],
  });

  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const n = cartQty;
    setCartErr(n === 0);
    setInvalid([]);
    if (!f.checkValidity()) {
      setInvalid([...f.querySelectorAll(':invalid')].map((el) => el.name || el.id));
      f.reportValidity();
      return;
    }
    if (!n) return;
    const order = {
      id: Date.now().toString().slice(-6),
      email: form.email.trim().toLowerCase(),
      date: new Date().toISOString(),
      status: 'Принят',
      total: cartSum + shippingCost(cartSum, form.delivery),
      items: Object.entries(cart).map(([id, q]) => ({
        name: byId(+id).name,
        qty: q,
        sum: finalPrice(byId(+id)) * q,
      })),
    };
    addOrder(order);
    clearCart();
    setForm(emptyForm(null));
    setDone({ id: order.id, n, email: order.email });
  };

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>{' '}
        / <span aria-current="page">Оформление заказа</span>
      </nav>
      <section className="section">
        <h1>Оформление заказа</h1>
        <p id="order-ok" className="alert alert--ok" role="status" hidden={!done}>
          {done && (
            <>
              Спасибо! Заказ №{done.id} ({done.n} шт.) оформлен. Он появится в{' '}
              <Link to="/account">личном кабинете</Link> (вход по e-mail {done.email}).
            </>
          )}
        </p>

        <h2>Корзина</h2>
        <ul className="list" id="cartList">
          {ids.length ? (
            ids.map((k) => {
              const p = byId(+k),
                q = cart[k];
              return (
                <li className="cart-row" key={k}>
                  <Link to={`/product/${p.id}`}>{p.name}</Link>
                  <span className="qty">
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Уменьшить количество: ${p.name}`}
                      onClick={() => changeQty(p.id, -1)}
                    >
                      −
                    </button>
                    <output aria-label="Количество">{q}</output>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Увеличить количество: ${p.name}`}
                      disabled={q >= p.stock}
                      onClick={() => changeQty(p.id, 1)}
                    >
                      +
                    </button>
                  </span>
                  <strong>{formatPrice(finalPrice(p) * q)}</strong>
                </li>
              );
            })
          ) : (
            <li className="cart-row">
              Корзина пуста. <Link to="/catalog">Выберите книги в каталоге</Link>.
            </li>
          )}
        </ul>
        <div id="cartTotal" aria-live="polite">
          {ids.length > 0 && (
            <>
              <p>
                Книг: {cartQty}. Сумма: {formatPrice(cartSum)}. Доставка:{' '}
                {ship ? formatPrice(ship) : 'бесплатно / самовывоз'}.
              </p>
              <p className="cart-total">Итого: {formatPrice(cartSum + ship)}</p>
            </>
          )}
        </div>
        <p id="cartErr" className="alert alert--bad" role="alert" hidden={!cartErr}>
          Добавьте в корзину хотя бы одну книгу.
        </p>

        <h2>Данные получателя</h2>
        <form
          className="order-page-form"
          id="cart-form"
          noValidate
          onSubmit={submit}
          onReset={(e) => {
            e.preventDefault();
            setForm(emptyForm(null));
            setInvalid([]);
          }}
        >
          <label htmlFor="o-name">Имя *</label>
          <input
            id="o-name"
            name="name"
            required
            minLength={2}
            autoComplete="given-name"
            {...field('name')}
          />
          <label htmlFor="o-email">E-mail *</label>
          <input
            id="o-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            {...field('email')}
          />
          <label htmlFor="o-phone">Телефон *</label>
          <input
            id="o-phone"
            name="phone"
            type="tel"
            required
            pattern={String.raw`[0-9 +\(\)\-]{10,18}`}
            placeholder="+7 (900) 000-00-00"
            autoComplete="tel"
            {...field('phone')}
          />
          <label htmlFor="o-date">Дата получения *</label>
          <input id="o-date" name="date" type="date" required {...field('date')} />
          <label className="check">
            <input id="o-delivery" name="delivery" type="checkbox" {...check('delivery')} /> Нужна
            доставка (300 ₽, бесплатно от 3 000 ₽)
          </label>
          <label htmlFor="o-comment">Комментарий</label>
          <textarea id="o-comment" name="comment" rows={3} {...field('comment')} />
          <label className="check">
            <input id="o-agree" name="agree" type="checkbox" required {...check('agree')} />{' '}
            Согласен на обработку персональных данных *
          </label>
          <div className="product-card__actions">
            <button className="button" type="submit">
              Оформить заказ
            </button>
            <button className="button button--secondary" type="reset">
              Очистить форму
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
