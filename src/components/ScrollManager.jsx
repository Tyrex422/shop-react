import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollManager() {
  const { pathname, key, state } = useLocation();
  useEffect(() => {
    const anchor = state?.anchor;
    if (anchor) {
      // ждём отрисовки новой страницы
      requestAnimationFrame(() =>
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }),
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, key, state]);
  return null;
}
