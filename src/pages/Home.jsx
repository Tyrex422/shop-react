import { useState } from 'react';
import { Link } from 'react-router-dom';
import AnchorLink from '../components/AnchorLink.jsx';
import BookCover from '../components/BookCover.jsx';
import OrderDialog from '../components/OrderDialog.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../lib/shop.js';
import usePageTitle from '../lib/usePageTitle.js';

const FAQ = [
  [
    'Как оформить заказ?',
    'Добавьте книги в корзину и откройте страницу оформления заказа. Либо нажмите «Заказать» на карточке книги — откроется форма заявки: имя, e-mail, телефон, тема и комментарий. После отправки мы свяжемся с вами для подтверждения.',
  ],
  [
    'Сколько стоит доставка?',
    'Доставка по городу — бесплатно при заказе от 3 000 ₽, иначе 300 ₽. Самовывоз из магазина бесплатный.',
  ],
  [
    'Можно ли вернуть книгу?',
    'Да, в течение 14 дней, если книга в первоначальном виде: без пометок, в плёнке или с чеком.',
  ],
  [
    'Есть ли подарочная упаковка?',
    'Да, бесплатно: крафтовая бумага и открытка с вашим текстом. Напишите пожелание в комментарии к заказу.',
  ],
];

export default function Home() {
  usePageTitle('');
  const [dialog, setDialog] = useState({ open: false, product: '' });
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__eyebrow">Книжный магазин · с 2026 года</p>
          <h1>Книги, которые хочется перечитывать</h1>
          <p>
            Русская и мировая классика, фантастика, детективы, научпоп и сказки для детей. Свежие
            издания, честные цены и бесплатная доставка от 3 000 ₽.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/catalog">
              Перейти в каталог
            </Link>
            <AnchorLink className="button button--secondary" anchor="popular">
              Хиты продаж
            </AnchorLink>
          </div>
        </div>
        <div className="hero__books" aria-hidden="true">
          {[products[1], products[7], products[15]].map((b, i) => (
            <div key={b.id} className={`hero__book hero__book--${i + 1}`}>
              <BookCover book={b} />
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="advantages">
        <h2>О нас</h2>
        <ul className="advantages-list">
          <li>
            <strong>Бесплатная доставка</strong>
            <span>по городу при заказе от 3 000 ₽, самовывоз — всегда бесплатно.</span>
          </li>
          <li>
            <strong>Возврат 14 дней</strong>
            <span>если книга вам не подошла — вернём деньги без лишних вопросов.</span>
          </li>
          <li>
            <strong>Подарочная упаковка</strong>
            <span>крафтовая бумага и открытка с вашим текстом — бесплатно.</span>
          </li>
          <li>
            <strong>Только новые издания</strong>
            <span>книги в плёнке, напрямую от издательств, без «серых» тиражей.</span>
          </li>
        </ul>
      </section>

      <section className="section" id="popular">
        <h2>Хиты продаж</h2>
        <div className="products-grid">
          {products
            .slice()
            .sort((a, b) => b.pop - a.pop || a.id - b.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                variant="home"
                onOrder={(x) => {
                  setDialog({ open: true, product: x.name });
                }}
              />
            ))}
        </div>
        <p className="section__more">
          <Link to="/catalog">Смотреть весь каталог →</Link>
        </p>
      </section>

      <section className="faq section" id="faq">
        <h2 className="faq__title">Часто задаваемые вопросы</h2>
        <div className="faq__list">
          {FAQ.map(([q, a]) => (
            <details className="faq__item" key={q}>
              <summary className="faq__question">{q}</summary>
              <p className="faq__answer">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <aside className="aside-info">
        <h2>Книжный клуб</h2>
        <p>
          Раз в месяц мы выбираем одну книгу и встречаемся, чтобы её обсудить, — онлайн или в
          магазине. Участие бесплатное, а клубная книга месяца продаётся со скидкой.
        </p>
      </aside>

      <OrderDialog
        open={dialog.open}
        product={dialog.product}
        onClose={() => setDialog((d) => ({ ...d, open: false }))}
        onSent={() => setSent(true)}
      />
      <p className="success-message" role="status" hidden={!sent}>
        Форма успешно отправлена!
      </p>
    </>
  );
}
