import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// В одностраничном сайте страница не перезагружается, поэтому скринридер не узнаёт о переходе.
// Невидимая область role="status" озвучивает заголовок новой страницы.
export default function RouteAnnouncer() {
  const { pathname } = useLocation();
  const [text, setText] = useState('');

  useEffect(() => {
    // ждём, пока страница выставит document.title
    const timer = setTimeout(() => setText(document.title), 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="visually-hidden" role="status" aria-live="polite">
      {text}
    </div>
  );
}
