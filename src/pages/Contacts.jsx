import AnchorLink from '../components/AnchorLink.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { CONTACTS, MAP_EMBED, MAP_LINK } from '../lib/contacts.js';
import usePageTitle from '../lib/usePageTitle.js';
import { Link } from 'react-router-dom';

export default function Contacts() {
  usePageTitle('Контакты');
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Контакты
        </span>
      </nav>
      <section className="section">
        <h1>Контакты</h1>
        <p>Мы всегда рады помочь с выбором книги, подарком или заказом.</p>
        <ul className="contact-list">
          <li>
            <strong>Телефон:</strong> <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
          </li>
          <li>
            <strong>E-mail:</strong> <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
          </li>
          <li>
            <strong>Адрес:</strong> {CONTACTS.address}
          </li>
          <li>
            <strong>Часы работы:</strong> {CONTACTS.hours}
          </li>
        </ul>
        <SocialLinks className="socials socials--light" />
      </section>
      <section className="section" id="map">
        <h2>Как нас найти</h2>
        <div className="map-frame">
          <iframe
            title="Карта: Книжная лавка на Яндекс Картах"
            src={MAP_EMBED}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="section__note">
          {CONTACTS.address}.{' '}
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">
            Открыть в Яндекс Картах
          </a>
        </p>
      </section>

      <section className="section" id="feedback">
        <h2>Обратная связь</h2>
        <p>Для отправки заявки используйте форму в модальном окне на главной странице.</p>
        <AnchorLink className="button" anchor="contacts">
          Перейти к форме
        </AnchorLink>
      </section>
    </>
  );
}
