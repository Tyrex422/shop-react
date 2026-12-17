import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard, {
  CartButton,
  FavButton,
  Price,
  ProductMedia,
  StatusChip,
} from '../components/ProductCard.jsx';
import {
  CATS,
  FREE_DELIVERY_FROM,
  byId,
  finalPrice,
  formatPrice,
  getShortDescription,
  products,
} from '../lib/shop.js';
import usePageTitle from '../lib/usePageTitle.js';

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function Availability({ p }) {
  const [date, setDate] = useState('');
  const [qty, setQty] = useState('1');
  const [res, setRes] = useState(null); // { ok, text }

  const submit = (e) => {
    e.preventDefault();
    const q = parseInt(qty, 10);
    if (!date || !q || q < 1 || date < todayISO())
      return setRes({ ok: false, text: 'Проверьте дату и количество.' });
    if (!p.isAvailable || q > p.stock) {
      return setRes({
        ok: false,
        text: p.isAvailable ? `В наличии только ${p.stock} шт.` : 'Книги нет в наличии.',
      });
    }
    const total = finalPrice(p) * q;
    setRes({
      ok: true,
      text: `Доступно на ${date}! ${q} шт. — ${formatPrice(total)}. ${total >= FREE_DELIVERY_FROM ? 'Доставка бесплатная.' : 'Доставка 300 ₽ (бесплатно от 3 000 ₽).'}`,
    });
  };

  return (
    <>
      <h2>Проверить наличие и доставку</h2>
      <form className="avail" onSubmit={submit} noValidate>
        <label htmlFor="av-date">Дата получения</label>
        <input
          id="av-date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <label htmlFor="av-qty">Количество</label>
        <input
          id="av-qty"
          type="number"
          min="1"
          required
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
        <button className="button" type="submit">
          Проверить
        </button>
      </form>
      <div id="avail-res" role="status">
        {res && <p className={`alert ${res.ok ? 'alert--ok' : 'alert--bad'}`}>{res.text}</p>}
      </div>
    </>
  );
}

export default function Product() {
  const id = parseInt(useParams().id, 10);
  const p = byId(id) || products[0];
  usePageTitle(p.name);

  const others = products.filter((x) => x.id !== p.id);
  const similar = others
    .filter((x) => x.cat === p.cat)
    .concat(others.filter((x) => x.cat !== p.cat))
    .slice(0, 3);

  return (
    <div className="section">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>{' '}
        /{' '}
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>{' '}
        / <span aria-current="page">{p.name}</span>
      </nav>
      <div className="product-view" data-product-id={p.id}>
        <div className="product-view__media">
          <ProductMedia p={p} className="product-view__img" />
        </div>
        <div>
          <p className="product-view__genre">{CATS[p.cat]}</p>
          <h1>{p.name}</h1>
          <p className="product-view__author">{p.author}</p>
          <p className="product-card__price product-view__price">
            <Price p={p} />
          </p>
          <p className="product-card__status">
            <StatusChip p={p} />
          </p>
          <p className="muted">{getShortDescription(p)}</p>
          <div className="product-card__actions">
            {p.isAvailable && <CartButton id={p.id} className="button" />}
            <FavButton id={p.id} label className="button button--secondary" />
          </div>
        </div>
      </div>

      <h2>О книге</h2>
      <p>
        {p.desc} Новое издание в плёнке; вернуть можно в течение 14 дней, если книга в
        первоначальном виде.
      </p>

      <h2>Характеристики</h2>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Характеристики книги">
        <table className="compare-table">
          <tbody>
            <tr>
              <th scope="row">Автор</th>
              <td>{p.author}</td>
            </tr>
            <tr>
              <th scope="row">Жанр</th>
              <td>{CATS[p.cat]}</td>
            </tr>
            <tr>
              <th scope="row">Год первого издания</th>
              <td>{p.year}</td>
            </tr>
            <tr>
              <th scope="row">Страниц</th>
              <td>{p.pages}</td>
            </tr>
            <tr>
              <th scope="row">Цена</th>
              <td>{formatPrice(p.price)}</td>
            </tr>
            <tr>
              <th scope="row">Скидка</th>
              <td>{p.discount}%</td>
            </tr>
            <tr>
              <th scope="row">В наличии</th>
              <td>{p.stock} шт.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Availability key={p.id} p={p} />

      <h2>Похожие книги</h2>
      <div className="products-grid">
        {similar.map((x) => (
          <ProductCard key={x.id} p={x} />
        ))}
      </div>
    </div>
  );
}
