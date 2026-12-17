import { CONTACTS } from '../lib/contacts.js';
import SocialLinks from './SocialLinks.jsx';

// Иконки для строк контактов (декоративные: смысл передаёт текст рядом)
const ICONS = {
  address: (
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  ),
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  ),
  hours: (
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7z" />
  ),
  email: (
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" />
  ),
};

function Icon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

// Контакты магазина с иконками — один и тот же список в футере и на странице «Контакты».
// block — BEM-префикс классов: строки получают `${block}__contact`, иконки — `${block}__icon`.
export default function ContactList({ listClass, block, socialsClass = 'socials' }) {
  const row = `${block}__contact`;
  const icon = `${block}__icon`;
  return (
    <ul className={listClass}>
      <li className={row}>
        <Icon name="address" className={icon} />
        <span>{CONTACTS.address}</span>
      </li>
      <li className={row}>
        <Icon name="phone" className={icon} />
        <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
      </li>
      <li className={row}>
        <Icon name="hours" className={icon} />
        <span>{CONTACTS.hours}</span>
      </li>
      <li className={row}>
        <Icon name="email" className={icon} />
        <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
      </li>
      <li>
        <SocialLinks className={socialsClass} />
      </li>
    </ul>
  );
}
