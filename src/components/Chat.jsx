import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACTS } from '../lib/contacts.js';
import { CATS, finalPrice, formatPrice, products } from '../lib/shop.js';

const CHIPS = ['Посоветуйте', 'Скидки', 'Новинки', 'Доставка', 'Возврат'];

const List = ({ items }) => (
  <ul>
    {items.map((p) => (
      <li key={p.id}>
        <Link to={`/product/${p.id}`}>{p.name}</Link> — {formatPrice(finalPrice(p))}
        {p.isAvailable ? '' : ' (нет в наличии)'}
      </li>
    ))}
  </ul>
);
const has = (t, words) => words.some((x) => t.includes(x));

// Ответ бота: возвращает JSX (раньше — HTML-строка)
export function reply(raw) {
  const t = raw.toLowerCase().replace(/ё/g, 'е');
  if (/^\s*(привет|здравствуй\S*|добрый день|hi|hello)[\s!.,]*$/.test(t))
    return 'Здравствуйте! Подскажу по книгам, ценам, доставке и возврату. Что интересует?';
  if (has(t, ['спасибо'])) return 'Пожалуйста! Если появятся вопросы — пишите.';
  if (has(t, ['достав', 'привез', 'самовывоз']))
    return 'Доставка по городу бесплатна при заказе от 3 000 ₽, иначе 300 ₽. Самовывоз бесплатный.';
  if (has(t, ['возврат', 'вернуть']))
    return 'Книгу можно вернуть в течение 14 дней, если она в первоначальном виде: без пометок и в плёнке.';
  if (has(t, ['оформ', 'заказать', 'как купить']))
    return (
      <>
        Добавьте книги в корзину и откройте <Link to="/order">оформление заказа</Link>. Мы свяжемся
        с вами для подтверждения.
      </>
    );
  if (has(t, ['контакт', 'телефон', 'адрес', 'связаться']))
    return (
      <>
        Телефон: {CONTACTS.phone}, почта: {CONTACTS.email}, адрес: {CONTACTS.address}. Подробнее —
        на странице <Link to="/contacts">«Контакты»</Link>.
      </>
    );
  if (has(t, ['посовет', 'почитать', 'рекоменд', 'хит', 'популяр', 'бестселлер']))
    return (
      <>
        Самое популярное:
        <List
          items={products
            .slice()
            .sort((a, b) => b.pop - a.pop)
            .slice(0, 4)}
        />
      </>
    );
  if (has(t, ['скидк', 'акци']))
    return (
      <>
        Сейчас со скидкой:
        <List items={products.filter((p) => p.discount > 0)} />
      </>
    );
  if (has(t, ['избранн']))
    return 'Нажмите ♡ на карточке книги, она сохранится в «Избранном» (сердечко в шапке).';
  if (has(t, ['темн', 'ночн'])) return 'Тема переключается кнопкой с луной/солнцем в шапке сайта.';
  const m = t.match(/(?:до|не дороже|бюджет)\s*(\d+)/);
  if (m) {
    const r = products.filter((p) => finalPrice(p) <= +m[1]);
    return r.length ? (
      <>
        До {formatPrice(+m[1])} есть:
        <List items={r} />
      </>
    ) : (
      'Дешевле этой суммы ничего нет.'
    );
  }
  if (has(t, ['дешев', 'недорог']))
    return (
      <>
        Самые доступные:
        <List
          items={products
            .slice()
            .sort((a, b) => finalPrice(a) - finalPrice(b))
            .slice(0, 3)}
        />
      </>
    );
  if (has(t, ['новинк', 'нов']))
    return (
      <>
        Новинки:
        <List items={products.filter((p) => p.isNew)} />
      </>
    );
  const hit = products.filter((p) =>
    t
      .split(/[^а-яa-z0-9]+/)
      .some(
        (w) =>
          w.length > 3 &&
          (p.name + ' ' + p.author).toLowerCase().replace(/ё/g, 'е').includes(w.slice(0, -1)),
      ),
  );
  if (hit.length)
    return (
      <>
        Нашёл:
        <List items={hit} />
      </>
    );
  const cat = Object.keys(CATS).find((k) => t.includes(CATS[k].toLowerCase().slice(0, 5)));
  if (cat)
    return (
      <>
        Раздел «{CATS[cat]}»:
        <List items={products.filter((p) => p.cat === cat)} />
        <Link to={`/catalog?cat=${cat}`}>Открыть в каталоге</Link>
      </>
    );
  if (has(t, ['цена', 'цены', 'сколько', 'стоит']))
    return `Цены от ${formatPrice(Math.min(...products.map(finalPrice)))} до ${formatPrice(Math.max(...products.map(finalPrice)))}. Назовите книгу или автора — подскажу точнее.`;
  return 'Не уверен, что понял вопрос. Могу посоветовать книгу или рассказать о ценах, скидках, доставке и возврате.';
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const btnRef = useRef(null);
  const timers = useRef([]);
  const nextId = useRef(0);

  const push = (who, content) => setMsgs((m) => [...m, { id: nextId.current++, who, content }]);

  const toggle = (next) => {
    setOpen(next);
    if (next && !msgs.length)
      push('bot', 'Здравствуйте! Помогу выбрать книгу и отвечу про доставку и возврат.');
  };

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    const l = logRef.current;
    if (l) l.scrollTop = l.scrollHeight;
  }, [msgs]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (q) => {
    q = q.trim();
    if (!q) return;
    push('user', q);
    timers.current.push(setTimeout(() => push('bot', reply(q)), 350));
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        id="chatOpen"
        className="button chat-open"
        aria-expanded={open}
        aria-controls="chatPanel"
        onClick={() => toggle(!open)}
      >
        <span aria-hidden="true">💬</span> Консультант
      </button>
      <section id="chatPanel" className="chat" aria-label="Чат с консультантом" hidden={!open}>
        <div className="drawer__head">
          <strong>Консультант магазина</strong>
          <button
            type="button"
            className="icon-btn"
            aria-label="Закрыть чат"
            onClick={() => {
              setOpen(false);
              btnRef.current?.focus();
            }}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div id="chatLog" ref={logRef} role="log" aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`msg msg--${m.who}`}>
              {m.content}
            </div>
          ))}
        </div>
        <div id="chatChips" className="chips" role="group" aria-label="Быстрые вопросы">
          {CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              className="button button--secondary"
              onClick={() => ask(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <form
          id="chatForm"
          onSubmit={(e) => {
            e.preventDefault();
            const v = text;
            setText('');
            ask(v);
          }}
        >
          <label className="visually-hidden" htmlFor="chatInput">
            Ваш вопрос
          </label>
          <input
            id="chatInput"
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Напишите вопрос…"
            autoComplete="off"
            maxLength={200}
          />
          <button className="button" type="submit">
            Отправить
          </button>
        </form>
      </section>
    </>
  );
}
