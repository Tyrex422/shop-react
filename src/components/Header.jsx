import { Link, NavLink, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import AnchorLink from './AnchorLink.jsx';

export default function Header({ onOpenFav }) {
  const { theme, toggleTheme, fav, cartQty } = useShop();
  const dark = theme === 'dark';
  const { pathname } = useLocation();
  const linkClass = ({ isActive }) =>
    'site-nav__link' + (isActive ? ' site-nav__link--active' : '');

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/">
          <span className="site-header__mark" aria-hidden="true">
            ❦
          </span>{' '}
          Книжная лавка
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <NavLink className={linkClass} to="/" end>
                Главная
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className={linkClass} to="/catalog">
                Каталог
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className={linkClass} to="/contacts">
                Контакты
              </NavLink>
            </li>
            <li className="site-nav__item">
              <AnchorLink className="site-nav__link" anchor="advantages">
                О нас
              </AnchorLink>
            </li>
            <li className="site-nav__item">
              <AnchorLink className="site-nav__link" anchor="contacts">
                Связь
              </AnchorLink>
            </li>
            <li className="site-nav__item">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
              >
                <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
              </button>
            </li>
            <li className="site-nav__item">
              <button
                type="button"
                className="icon-btn"
                aria-label={`Избранное, книг: ${fav.length}`}
                title="Избранное"
                aria-haspopup="dialog"
                onClick={onOpenFav}
              >
                <span aria-hidden="true">♥</span>
                <span className="count" aria-hidden="true" hidden={!fav.length}>
                  {fav.length}
                </span>
              </button>
            </li>
            <li className="site-nav__item">
              <Link
                className="icon-btn"
                to="/order"
                aria-label={`Корзина, книг: ${cartQty}`}
                title="Корзина"
                aria-current={pathname === '/order' ? 'page' : undefined}
              >
                <span aria-hidden="true">🛒</span>
                <span className="count" aria-hidden="true" hidden={!cartQty}>
                  {cartQty}
                </span>
              </Link>
            </li>
            <li className="site-nav__item">
              <Link
                className="icon-btn"
                to="/account"
                aria-label="Личный кабинет"
                title="Личный кабинет"
              >
                <span aria-hidden="true">👤</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
