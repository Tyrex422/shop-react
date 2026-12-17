import { useEffect, useState } from 'react';

const SHOW_AFTER = 100;

export default function ScrollTop() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY <= SHOW_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className="scroll-top"
      type="button"
      aria-label="Наверх"
      title="Наверх"
      hidden={hidden}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span className="scroll-top__icon" aria-hidden="true">
        /\
      </span>
    </button>
  );
}
