import { Link } from 'react-router-dom';
import AnchorLink from './AnchorLink.jsx';
import ContactList from './ContactList.jsx';

export default function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__grid">
        <section>
          <h2 className="site-footer__title">❦ Книжная лавка</h2>
          <p>
            Классика, фантастика, детективы и научпоп. Новые книги с доставкой по городу и
            подарочной упаковкой.
          </p>
        </section>
        <nav aria-label="Разделы сайта">
          <h2 className="site-footer__title">Разделы</h2>
          <ul className="site-footer__list">
            <li>
              <Link to="/">Главная</Link>
            </li>
            <li>
              <Link to="/catalog">Каталог</Link>
            </li>
            <li>
              <Link to="/contacts">Контакты</Link>
            </li>
            <li>
              <AnchorLink anchor="advantages">О нас</AnchorLink>
            </li>
          </ul>
        </nav>
        <address className="site-footer__contacts">
          <h2 className="site-footer__title">Контакты</h2>
          <ContactList listClass="site-footer__list" block="site-footer" />
        </address>
      </div>
      <div className="site-footer__bottom">
        <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      </div>
    </footer>
  );
}
