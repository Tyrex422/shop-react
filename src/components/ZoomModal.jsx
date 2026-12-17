import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { products } from '../lib/shop.js';
import BookCover from './BookCover.jsx';
import Modal from './Modal.jsx';

export default function ZoomModal() {
  const { zoomId, closeZoom } = useShop();
  const open = zoomId !== null;
  const [i, setI] = useState(0);
  const n = products.length;

  // при открытии встаём на нужную обложку
  useEffect(() => {
    if (open)
      setI(
        Math.max(
          0,
          products.findIndex((p) => p.id === zoomId),
        ),
      );
  }, [open, zoomId]);

  const go = (k) => setI((k + n) % n);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n);
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, n]);

  const p = products[i];
  return (
    <Modal
      open={open}
      onClose={closeZoom}
      id="zoomModal"
      className="zoom"
      aria-labelledby="zoomTitle"
    >
      <div className="drawer__head">
        <h2 id="zoomTitle">{p.name}</h2>
        <button type="button" className="icon-btn" onClick={closeZoom} aria-label="Закрыть">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="zoom__body">
        <button
          type="button"
          className="icon-btn"
          aria-label="Предыдущая обложка"
          onClick={() => go(i - 1)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div className="zoom__cover">
          <BookCover book={p} />
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Следующая обложка"
          onClick={() => go(i + 1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <p className="zoom__foot">
        <span aria-live="polite">{`${i + 1} из ${n} · ${p.author}`}</span>{' '}
        <Link to={`/product/${p.id}`} onClick={closeZoom}>
          Подробнее
        </Link>
      </p>
    </Modal>
  );
}
