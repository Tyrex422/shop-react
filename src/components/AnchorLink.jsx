import { Link } from 'react-router-dom';

// Ссылка на якорь внутри страницы: href="index.html#faq" -> <AnchorLink to="/" anchor="faq">.
// Прокрутку выполняет ScrollManager (в HashRouter обычный #id занят маршрутизатором).
export default function AnchorLink({ to = '/', anchor, ...props }) {
  return <Link to={to} state={{ anchor }} {...props} />;
}
