import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { byId, finalPrice, formatPrice, getProductStatus } from '../lib/shop.js';
import BookCover from './BookCover.jsx';

const statusMod = (p) =>
  ({ 'В наличии': 'ok', Заканчивается: 'low', 'Нет в наличии': 'out' })[getProductStatus(p)];

export function ProductMedia({ p, className = '' }) {
  const { openZoom } = useShop();
  return (
    // Клик по обложке — удобство для мыши; для клавиатуры есть отдельная кнопка «Увеличить обложку»
    <div
      className={`product-card__image cover-wrap ${className}`}
      data-zoom={p.id}
      onClick={() => openZoom(p.id)}
    >
      <BookCover book={p} />
    </div>
  );
}

export function Price({ p }) {
  return (
    <>
      <span className="price__now">{formatPrice(finalPrice(p))}</span>
      {p.discount > 0 && (
        <>
          {' '}
          <s className="product-card__old-price">{formatPrice(p.price)}</s>{' '}
          <span className="price__off">−{p.discount}%</span>
        </>
      )}
    </>
  );
}

export function StatusChip({ p }) {
  return <span className={`status status--${statusMod(p)}`}>{getProductStatus(p)}</span>;
}

// Кнопка ♥. С label — текстовая версия для страницы товара.
// Иконка: постоянная подпись + aria-pressed. Текстовая версия: состояние понятно из самого текста.
export function FavButton({ id, label, className = 'icon-btn card-fav' }) {
  const { fav, toggleFav } = useShop();
  const on = fav.includes(id);
  const name = byId(id).name;
  return (
    <button
      type="button"
      className={`${className} fav-btn${on ? ' is-on' : ''}`}
      aria-pressed={label ? undefined : on}
      aria-label={label ? undefined : `В избранное: ${name}`}
      onClick={() => toggleFav(id)}
    >
      <span aria-hidden="true">{on ? '♥' : '♡'}</span>
      {label && (on ? ' В избранном' : ' В избранное')}
    </button>
  );
}

export function CartButton({ id, className = 'button' }) {
  const { cart, toggleCart } = useShop();
  const on = !!cart[id];
  const name = byId(id).name;
  return (
    <button
      type="button"
      className={`${className} cart-btn${on ? ' is-in-cart' : ''}`}
      aria-label={on ? `В корзине: ${name}. Убрать` : `В корзину: ${name}`}
      onClick={() => toggleCart(id)}
    >
      {on ? '✓ В корзине' : 'В корзину'}
    </button>
  );
}

// variant="home" — карточка на главной (кнопка «Заказать» открывает заявку);
// variant="catalog" — карточка каталога (ссылка «Подробнее»).
export default function ProductCard({ p, variant = 'catalog', onOrder }) {
  const { openZoom } = useShop();
  const cls = ['product-card'];
  if (p.discount) cls.push('product-card--discount');

  return (
    <article data-product-id={p.id} className={cls.join(' ')}>
      <div className="product-card__media">
        <FavButton id={p.id} />
        <button
          type="button"
          className="icon-btn card-zoom"
          aria-label={`Увеличить обложку: ${p.name}`}
          title="Увеличить обложку"
          onClick={() => openZoom(p.id)}
        >
          <span aria-hidden="true">⤢</span>
        </button>
        {p.isNew && <span className="badge">Новинка</span>}
        <ProductMedia p={p} />
      </div>
      <div className="product-card__body">
        <p className="product-card__author">{p.author}</p>
        <h3 className="product-card__title">
          <Link to={`/product/${p.id}`}>{p.name}</Link>
        </h3>
        <p className="product-card__description">{p.desc}</p>
        <div className="product-card__meta">
          <p className="product-card__price">
            <Price p={p} />
          </p>
          <p className="product-card__status">
            <StatusChip p={p} />
          </p>
        </div>
        <div className="product-card__actions">
          {variant === 'home' ? (
            <button
              type="button"
              disabled={!p.isAvailable}
              className={`button button--secondary product-card__button${p.isAvailable ? '' : ' button--disabled'}`}
              aria-label={`Заказать: ${p.name}`}
              onClick={() => onOrder(p)}
            >
              Заказать
            </button>
          ) : (
            <Link
              className="button button--secondary"
              to={`/product/${p.id}`}
              aria-label={`Подробнее: ${p.name}`}
            >
              Подробнее
            </Link>
          )}
          {p.isAvailable && <CartButton id={p.id} />}
        </div>
      </div>
    </article>
  );
}
