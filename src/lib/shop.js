// Данные товаров и чистые функции (бывший js/shop.js).

export const CATS = { k: 'Классика', f: 'Фантастика', d: 'Детективы', s: 'Научпоп', c: 'Детям' };

export const LOW_STOCK_LIMIT = 10;
export const CURRENCY = '₽';
export const FREE_DELIVERY_FROM = 3000;
export const DELIVERY_PRICE = 300;
export const SHOP_NAME = 'Книжная лавка';

// name — название книги.
// image — необязательный путь к картинке обложки внутри public/ (например 'images/books/1.jpg').
//   Пока image не задан, обложка рисуется из параметров cover (см. components/BookCover.jsx).
// alt — необязательный свой alt-текст; по умолчанию он собирается из названия и автора.
export const products = [
  {
    id: 1,
    name: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    cat: 'k',
    year: 1866,
    pages: 608,
    price: 450,
    discount: 0,
    stock: 24,
    isAvailable: true,
    pop: 10,
    isNew: false,
    desc: 'Роман о студенте Раскольникове, теории «права на кровь» и мучительном пути к раскаянию.',
    cover: { a: '#4a2b2b', b: '#1d1212', ink: '#ecd9bd', orn: 'frame' },
    image: 'images/books/1.jpg',
    alt: 'Обложка книги «Преступление и наказание», автор Фёдор Достоевский',
  },
  {
    id: 2,
    name: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    cat: 'k',
    year: 1967,
    pages: 480,
    price: 520,
    discount: 10,
    stock: 15,
    isAvailable: true,
    pop: 10,
    isNew: false,
    desc: 'Дьявол в Москве тридцатых, рукопись, которая не горит, и самая известная любовная история русской литературы.',
    cover: { a: '#1d2a4a', b: '#0c1226', ink: '#f2d58a', orn: 'moon' },
    image: 'images/books/2.jpg',
    alt: 'Обложка книги «Мастер и Маргарита», автор Михаил Булгаков',
  },
  {
    id: 3,
    name: 'Война и мир',
    author: 'Лев Толстой',
    cat: 'k',
    year: 1869,
    pages: 1296,
    price: 990,
    discount: 15,
    stock: 8,
    isAvailable: true,
    pop: 8,
    isNew: false,
    desc: 'Эпопея о судьбах нескольких семей на фоне наполеоновских войн. В подарочном издании в двух томах.',
    cover: { a: '#5b6b4a', b: '#2a3320', ink: '#f1ead2', orn: 'lines' },
    image: 'images/books/3.jpg',
    alt: 'Обложка книги «Война и мир», автор Лев Толстой',
  },
  {
    id: 4,
    name: 'Вишнёвый сад',
    author: 'Антон Чехов',
    cat: 'k',
    year: 1904,
    pages: 96,
    price: 290,
    discount: 0,
    stock: 30,
    isAvailable: true,
    pop: 5,
    isNew: false,
    desc: 'Последняя пьеса Чехова о продаже родового имения и уходящей эпохе.',
    cover: { a: '#c98a9a', b: '#7d3c52', ink: '#fff2ec', orn: 'blossom' },
    image: 'images/books/4.jpg',
    alt: 'Обложка книги «Вишнёвый сад», автор Антон Чехов',
  },
  {
    id: 5,
    name: 'Евгений Онегин',
    author: 'Александр Пушкин',
    cat: 'k',
    year: 1833,
    pages: 224,
    price: 340,
    discount: 0,
    stock: 18,
    isAvailable: true,
    pop: 7,
    isNew: false,
    desc: 'Роман в стихах — «энциклопедия русской жизни». Издание с комментариями.',
    cover: { a: '#2d4a43', b: '#12241f', ink: '#e9dfc4', orn: 'diamond' },
    image: 'images/books/5.jpg',
    alt: 'Обложка книги «Евгений Онегин», автор Александр Пушкин',
  },
  {
    id: 6,
    name: 'Двадцать тысяч лье под водой',
    author: 'Жюль Верн',
    cat: 'f',
    year: 1870,
    pages: 448,
    price: 410,
    discount: 0,
    stock: 20,
    isAvailable: true,
    pop: 6,
    isNew: false,
    desc: 'Капитан Немо и подводный корабль «Наутилус»: приключения на дне океана.',
    cover: { a: '#14587a', b: '#082a3d', ink: '#d9f1f5', orn: 'waves' },
    image: 'images/books/6.jpg',
    alt: 'Обложка книги «Двадцать тысяч лье под водой», автор Жюль Верн',
  },
  {
    id: 7,
    name: 'Машина времени',
    author: 'Герберт Уэллс',
    cat: 'f',
    year: 1895,
    pages: 160,
    price: 320,
    discount: 0,
    stock: 12,
    isAvailable: true,
    pop: 6,
    isNew: true,
    desc: 'Изобретатель отправляется в 802 701 год и встречает элоев и морлоков.',
    cover: { a: '#6a3f86', b: '#2a1640', ink: '#f6e3a4', orn: 'rings' },
    image: 'images/books/7.jpg',
    alt: 'Обложка книги «Машина времени», автор Герберт Уэллс',
  },
  {
    id: 8,
    name: 'Солярис',
    author: 'Станислав Лем',
    cat: 'f',
    year: 1961,
    pages: 288,
    price: 480,
    discount: 0,
    stock: 14,
    isAvailable: true,
    pop: 7,
    isNew: false,
    desc: 'Океан-разум далёкой планеты и учёные, которых он заставляет встретиться с собственной памятью.',
    cover: { a: '#c0512f', b: '#4b1a12', ink: '#ffe9c7', orn: 'sun' },
    image: 'images/books/8.jpg',
    alt: 'Обложка книги «Солярис», автор Станислав Лем',
  },
  {
    id: 9,
    name: 'Я, робот',
    author: 'Айзек Азимов',
    cat: 'f',
    year: 1950,
    pages: 352,
    price: 460,
    discount: 0,
    stock: 6,
    isAvailable: true,
    pop: 8,
    isNew: true,
    desc: 'Сборник рассказов, в которых впервые прозвучали три закона робототехники.',
    cover: { a: '#2b3440', b: '#0f1318', ink: '#9fe3ff', orn: 'circuit' },
    image: 'images/books/9.jpg',
    alt: 'Обложка книги «Я, робот», автор Айзек Азимов',
  },
  {
    id: 10,
    name: 'Собака Баскервилей',
    author: 'Артур Конан Дойл',
    cat: 'd',
    year: 1902,
    pages: 256,
    price: 380,
    discount: 0,
    stock: 22,
    isAvailable: true,
    pop: 8,
    isNew: false,
    desc: 'Холмс и Ватсон расследуют легенду о призрачном псе, преследующем род Баскервилей.',
    cover: { a: '#3b4a3a', b: '#161d16', ink: '#e6e0c4', orn: 'moor' },
    image: 'images/books/10.jpg',
    alt: 'Обложка книги «Собака Баскервилей», автор Артур Конан Дойл',
  },
  {
    id: 11,
    name: 'Убийство в «Восточном экспрессе»',
    author: 'Агата Кристи',
    cat: 'd',
    year: 1934,
    pages: 320,
    price: 420,
    discount: 10,
    stock: 16,
    isAvailable: true,
    pop: 9,
    isNew: false,
    desc: 'Поезд, застрявший в снегах, двенадцать подозреваемых и Эркюль Пуаро.',
    cover: { a: '#7a1f2b', b: '#33090f', ink: '#f0d9a8', orn: 'rails' },
    image: 'images/books/11.jpg',
    alt: 'Обложка книги «Убийство в „Восточном экспрессе“», автор Агата Кристи',
  },
  {
    id: 12,
    name: 'Этюд в багровых тонах',
    author: 'Артур Конан Дойл',
    cat: 'd',
    year: 1887,
    pages: 192,
    price: 350,
    discount: 0,
    stock: 9,
    isAvailable: true,
    pop: 5,
    isNew: true,
    desc: 'С этой повести начинается знакомство Шерлока Холмса и доктора Ватсона.',
    cover: { a: '#8f2d2d', b: '#2c0d0d', ink: '#f5e6c8', orn: 'magnifier' },
    image: 'images/books/12.jpg',
    alt: 'Обложка книги «Этюд в багровых тонах», автор Артур Конан Дойл',
  },
  {
    id: 13,
    name: 'Краткая история времени',
    author: 'Стивен Хокинг',
    cat: 's',
    year: 1988,
    pages: 272,
    price: 560,
    discount: 10,
    stock: 13,
    isAvailable: true,
    pop: 7,
    isNew: true,
    desc: 'От Большого взрыва до чёрных дыр — о Вселенной без единой формулы на странице.',
    cover: { a: '#101a3a', b: '#04060f', ink: '#c9d8ff', orn: 'stars' },
    image: 'images/books/13.jpg',
    alt: 'Обложка книги «Краткая история времени», автор Стивен Хокинг',
  },
  {
    id: 14,
    name: 'Sapiens. Краткая история человечества',
    author: 'Юваль Ной Харари',
    cat: 's',
    year: 2011,
    pages: 512,
    price: 690,
    discount: 0,
    stock: 11,
    isAvailable: true,
    pop: 9,
    isNew: false,
    desc: 'Как человек разумный покорил планету: когнитивная, аграрная и научная революции.',
    cover: { a: '#d89a3a', b: '#7a4410', ink: '#2a1606', orn: 'steps' },
    image: 'images/books/14.jpg',
    alt: 'Обложка книги «Sapiens. Краткая история человечества», автор Юваль Ной Харари',
  },
  {
    id: 15,
    name: 'Думай медленно… решай быстро',
    author: 'Даниэль Канеман',
    cat: 's',
    year: 2011,
    pages: 656,
    price: 640,
    discount: 0,
    stock: 0,
    isAvailable: false,
    pop: 8,
    isNew: false,
    desc: 'Две системы мышления и ошибки, которые мы совершаем, даже когда уверены в своей правоте.',
    cover: { a: '#2a6f6b', b: '#0e2f2d', ink: '#e8fbf6', orn: 'split' },
    image: 'images/books/15.jpg',
    alt: 'Обложка книги «Думай медленно… решай быстро», автор Даниэль Канеман',
  },
  {
    id: 16,
    name: 'Маленький принц',
    author: 'Антуан де Сент-Экзюпери',
    cat: 'c',
    year: 1943,
    pages: 112,
    price: 270,
    discount: 0,
    stock: 40,
    isAvailable: true,
    pop: 10,
    isNew: false,
    desc: 'Философская сказка для детей и взрослых — с авторскими иллюстрациями.',
    cover: { a: '#2c5aa0', b: '#122a52', ink: '#ffe28a', orn: 'planet' },
    image: 'images/books/16.jpg',
    alt: 'Обложка книги «Маленький принц», автор Антуан де Сент-Экзюпери',
  },
  {
    id: 17,
    name: 'Алиса в Стране чудес',
    author: 'Льюис Кэрролл',
    cat: 'c',
    year: 1865,
    pages: 176,
    price: 310,
    discount: 0,
    stock: 25,
    isAvailable: true,
    pop: 7,
    isNew: true,
    desc: 'Падение в кроличью нору, чаепитие у Безумного Шляпника и Королева Червей.',
    cover: { a: '#4aa3a0', b: '#1d5a63', ink: '#fff6e0', orn: 'cards' },
    image: 'images/books/17.jpg',
    alt: 'Обложка книги «Алиса в Стране чудес», автор Льюис Кэрролл',
  },
  {
    id: 18,
    name: 'Винни-Пух и все-все-все',
    author: 'Алан Милн',
    cat: 'c',
    year: 1926,
    pages: 240,
    price: 360,
    discount: 0,
    stock: 7,
    isAvailable: true,
    pop: 6,
    isNew: false,
    desc: 'Медвежонок, Пятачок и их друзья из Стоакрового леса.',
    cover: { a: '#e3b24b', b: '#a56a1c', ink: '#3b2208', orn: 'honey' },
    image: 'images/books/18.jpg',
    alt: 'Обложка книги «Винни-Пух и все-все-все», автор Алан Милн',
  },
  {
    id: 19,
    name: 'Приключения Тома Сойера',
    author: 'Марк Твен',
    cat: 'c',
    year: 1876,
    pages: 288,
    price: 330,
    discount: 0,
    stock: 19,
    isAvailable: true,
    pop: 5,
    isNew: false,
    desc: 'Побеленный забор, клад индейца Джо и приключения на берегу Миссисипи.',
    cover: { a: '#7f9a4e', b: '#34451d', ink: '#fbf2cf', orn: 'river' },
    image: 'images/books/19.jpg',
    alt: 'Обложка книги «Приключения Тома Сойера», автор Марк Твен',
  },
];

// Текст alt для обложки: берём book.alt, если задан, иначе собираем из названия и автора.
export const coverAlt = (book) => book.alt || `Обложка книги «${book.name}», автор ${book.author}`;

export const byId = (id) => products.find((p) => p.id === id);

// Путь к файлу из public/ с учётом base (работает и в подпапке GitHub Pages)
export const asset = (path) => import.meta.env.BASE_URL + path;

// 1234.5 -> "1 234,50 ₽"
export function formatPrice(value) {
  return (
    value.toLocaleString('ru-RU', {
      minimumFractionDigits: value % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }) +
    ' ' +
    CURRENCY
  );
}

export function calcDiscountPrice(price, discountPercent) {
  return price - (price * discountPercent) / 100;
}

export const finalPrice = (p) => calcDiscountPrice(p.price, p.discount);

export function getProductStatus(product) {
  if (!product.isAvailable || product.stock <= 0) return 'Нет в наличии';
  if (product.stock > 0 && product.stock < LOW_STOCK_LIMIT) return 'Заканчивается';
  return 'В наличии';
}

export function getShortDescription(product) {
  const fp = calcDiscountPrice(product.price, product.discount);
  const priceText =
    product.discount > 0 ? `${formatPrice(fp)} (скидка ${product.discount}%)` : formatPrice(fp);
  return `«${product.name}» — ${priceText}. ${getProductStatus(product)}.`;
}

// Стоимость доставки: платная только если выбрана доставка и сумма меньше порога
export const shippingCost = (sum, wantDelivery) =>
  wantDelivery && sum > 0 && sum < FREE_DELIVERY_FROM ? DELIVERY_PRICE : 0;

// Вывод результата функций в консоль (как в исходной лабораторной)
export function logResults() {
  console.group('Интернет-магазин: результаты функций');
  products.forEach((product) => {
    console.log('Товар:', product.name);
    console.log('  formatPrice:', formatPrice(product.price));
    console.log(
      '  calcDiscountPrice:',
      formatPrice(calcDiscountPrice(product.price, product.discount)),
    );
    console.log('  getProductStatus:', getProductStatus(product));
    console.log('  getShortDescription:', getShortDescription(product));
  });
  console.log(
    'Все товары в наличии:',
    products.every((p) => p.isAvailable),
  );
  console.log(
    'Суммарная цена всех товаров:',
    formatPrice(products.reduce((s, p) => s + p.price, 0)),
  );
  console.groupEnd();
}
