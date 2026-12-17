import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import {
  CATS,
  calcDiscountPrice,
  finalPrice,
  formatPrice,
  getProductStatus,
  products,
} from '../lib/shop.js';
import usePageTitle from '../lib/usePageTitle.js';

const PAGE_SIZE = 6;
const EMPTY = { q: '', cat: '', min: '', max: '', sort: '' };

const SORTS = {
  price: (a, b) => finalPrice(a) - finalPrice(b),
  pop: (a, b) => b.pop - a.pop,
  new: (a, b) => b.isNew - a.isNew || b.id - a.id,
};

export default function Catalog() {
  usePageTitle('Каталог книг');
  const [params] = useSearchParams();
  const [f, setF] = useState(() => ({
    ...EMPTY,
    cat: CATS[params.get('cat')] ? params.get('cat') : '',
  }));
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);

  // ссылка вида /catalog?cat=b (например, из чата), когда каталог уже открыт
  useEffect(() => {
    const c = params.get('cat');
    if (CATS[c]) {
      setF((x) => ({ ...x, cat: c }));
      setPage(1);
    }
  }, [params]);

  const set = (key) => (e) => {
    setF((x) => ({ ...x, [key]: e.target.value }));
    setPage(1);
  };

  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    let res = products.filter(
      (p) =>
        (!q || (p.name + ' ' + p.author + ' ' + p.desc).toLowerCase().includes(q)) &&
        (!f.cat || p.cat === f.cat) &&
        (f.min === '' || finalPrice(p) >= +f.min) &&
        (f.max === '' || finalPrice(p) <= +f.max),
    );
    if (SORTS[f.sort]) res = res.slice().sort(SORTS[f.sort]);
    return res;
  }, [f]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);

  const goPage = (n) => {
    setPage(n);
    gridRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__current" aria-current="page">
          Каталог
        </span>
      </nav>

      <section className="section">
        <h1>Каталог книг</h1>
        <p>
          Ищите по названию или автору, выбирайте жанр и сортируйте по цене, популярности или
          новизне.
        </p>
      </section>

      <section className="catalog-layout">
        <aside className="catalog-filters">
          <h2>Фильтры</h2>
          <form
            className="filters-form"
            id="filters-form"
            role="search"
            aria-label="Поиск и фильтры каталога"
            onSubmit={(e) => e.preventDefault()}
            onReset={(e) => {
              e.preventDefault();
              setF(EMPTY);
              setPage(1);
            }}
          >
            <div>
              <label htmlFor="f-q">Поиск</label>
              <input
                id="f-q"
                type="search"
                placeholder="Название или автор"
                value={f.q}
                onChange={set('q')}
              />
            </div>
            <div>
              <label htmlFor="f-cat">Жанр</label>
              <select id="f-cat" value={f.cat} onChange={set('cat')}>
                <option value="">Все жанры</option>
                {Object.entries(CATS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <fieldset>
              <legend>Цена, ₽</legend>
              <label htmlFor="price-from">От</label>
              <input
                id="price-from"
                name="price-from"
                type="number"
                min="0"
                placeholder="0"
                value={f.min}
                onChange={set('min')}
              />
              <label htmlFor="price-to">До</label>
              <input
                id="price-to"
                name="price-to"
                type="number"
                min="0"
                placeholder="5000"
                value={f.max}
                onChange={set('max')}
              />
            </fieldset>
            <div>
              <label htmlFor="f-sort">Сортировка</label>
              <select id="f-sort" value={f.sort} onChange={set('sort')}>
                <option value="">По умолчанию</option>
                <option value="price">По цене</option>
                <option value="pop">По популярности</option>
                <option value="new">По новизне</option>
              </select>
            </div>
            <button className="button button--secondary" type="reset">
              Сбросить
            </button>
          </form>
        </aside>

        <section className="catalog-products">
          <h2>Книги</h2>
          <p id="catalog-count" role="status">{`Найдено: ${list.length}`}</p>
          <div className="products-grid" id="catalog-grid" ref={gridRef}>
            {shown.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <p id="catalog-empty" hidden={list.length > 0}>
            Ничего не найдено. Измените условия поиска.
          </p>
          <nav className="pagination" id="pagination" aria-label="Страницы каталога">
            {pages > 1 &&
              Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`button ${i + 1 === cur ? '' : 'button--secondary'}`}
                  aria-label={`Страница ${i + 1}`}
                  aria-current={i + 1 === cur ? 'page' : undefined}
                  onClick={() => goPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
          </nav>
        </section>
      </section>

      <section className="section" id="compare">
        <h2 id="compare-title">Сравнение книг</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="compare-title">
          <table className="compare-table">
            <caption>Сравнение цен, скидок и наличия книг</caption>
            <thead>
              <tr>
                <th scope="col">Книга</th>
                <th scope="col">Цена</th>
                <th scope="col">Скидка</th>
                <th scope="col">Цена со скидкой</th>
                <th scope="col">Статус</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <th scope="row">
                    {p.name} <span className="muted">· {p.author}</span>
                  </th>
                  <td>{formatPrice(p.price)}</td>
                  <td>{p.discount}%</td>
                  <td>{formatPrice(calcDiscountPrice(p.price, p.discount))}</td>
                  <td>{getProductStatus(p)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="section__note">
          Результат функций из <code>src/lib/shop.js</code> также выводится в консоль браузера (F12
          → Console).
        </p>
      </section>
    </>
  );
}
