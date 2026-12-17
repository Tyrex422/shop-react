import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { byId, finalPrice, formatPrice } from '../lib/shop.js';
import Modal from './Modal.jsx';

export default function FavPanel({ open, onClose }) {
  const { fav, toggleFav } = useShop();
  return (
    <Modal
      open={open}
      onClose={onClose}
      id="favPanel"
      className="drawer"
      aria-labelledby="favTitle"
    >
      <div className="drawer__head">
        <h2 id="favTitle">Избранное</h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Закрыть">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div id="favBody">
        {fav.length ? (
          <ul className="list">
            {fav.map((id) => {
              const p = byId(id);
              return (
                <li key={id}>
                  <Link to={`/product/${id}`} onClick={onClose}>
                    {p.name}
                  </Link>{' '}
                  <span>{formatPrice(finalPrice(p))}</span>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Убрать из избранного: ${p.name}`}
                    onClick={() => toggleFav(id)}
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <>
            <p>Пока пусто. Нажмите ♡ на карточке книги, чтобы сохранить её здесь.</p>
            <Link className="button" to="/catalog" onClick={onClose}>
              Перейти в каталог
            </Link>
          </>
        )}
      </div>
    </Modal>
  );
}
