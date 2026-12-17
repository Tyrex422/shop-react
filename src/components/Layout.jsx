import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Chat from './Chat.jsx';
import FavPanel from './FavPanel.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import RouteAnnouncer from './RouteAnnouncer.jsx';
import ScrollManager from './ScrollManager.jsx';
import ScrollTop from './ScrollTop.jsx';
import ZoomModal from './ZoomModal.jsx';

export default function Layout() {
  const [favOpen, setFavOpen] = useState(false);
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          // обычный переход по #main сломал бы адрес в HashRouter
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Перейти к содержимому
      </a>
      <ScrollManager />
      <RouteAnnouncer />
      <Header onOpenFav={() => setFavOpen(true)} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FavPanel open={favOpen} onClose={() => setFavOpen(false)} />
      <ZoomModal />
      <Chat />
      <ScrollTop />
    </>
  );
}
