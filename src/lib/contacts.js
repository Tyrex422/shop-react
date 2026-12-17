// Контакты магазина — единственное место, где их нужно менять.
export const CONTACTS = {
  phone: '+7 (988) 833-96-12',
  phoneHref: 'tel:+79888339612',
  email: 'knijnayalavka@gmail.com',
  address: 'г. Москва, проспект Вернадского, 42',
  hours: 'Ежедневно 10:00–21:00',
  // Ссылки на соцсети: замените на адреса ваших страниц
  socials: [
    { id: 'tg', name: 'Telegram', href: 'https://t.me/' },
    { id: 'vk', name: 'ВКонтакте', href: 'https://vk.com/' },
    { id: 'wa', name: 'WhatsApp', href: 'https://wa.me/79888339612' },
  ],
};

const q = encodeURIComponent(CONTACTS.address);
export const MAP_EMBED = `https://yandex.ru/map-widget/v1/?text=${q}&z=16`;
export const MAP_LINK = `https://yandex.ru/maps/?text=${q}`;
