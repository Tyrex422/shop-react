import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { byId, finalPrice } from '../lib/shop.js';
import { load, remove, save } from '../lib/storage.js';

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

const initialTheme = () =>
  load('shop_theme', null) ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export function ShopProvider({ children }) {
  // Всё состояние лежит в localStorage; React-состояние — его «зеркало»
  const [theme, setThemeState] = useState(initialTheme);
  const [favRaw, setFavRaw] = useState(() => load('shop_fav', []));
  const [cartRaw, setCartRaw] = useState(() => load('shop_cart', {}));
  const [users, setUsersState] = useState(() => load('shop_users', {}));
  const [session, setSessionState] = useState(() => load('shop_session', null));
  const [orders, setOrdersState] = useState(() => load('shop_orders', []));
  const [zoomId, setZoomId] = useState(null);
  const themeTimer = useRef();

  // Синхронизация между вкладками
  useEffect(() => {
    const onStorage = () => {
      setFavRaw(load('shop_fav', []));
      setCartRaw(load('shop_cart', {}));
      setUsersState(load('shop_users', {}));
      setSessionState(load('shop_session', null));
      setOrdersState(load('shop_orders', []));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // ---------- тема ----------
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-anim'); // плавный переход только на время переключения
    setThemeState((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      save('shop_theme', next);
      return next;
    });
    clearTimeout(themeTimer.current);
    themeTimer.current = setTimeout(() => root.classList.remove('theme-anim'), 700);
  }, []);

  // ---------- избранное ----------
  const fav = useMemo(() => favRaw.filter(byId), [favRaw]);
  const toggleFav = useCallback((id) => {
    setFavRaw((prev) => {
      const f = prev.filter(byId);
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      save('shop_fav', next);
      return next;
    });
  }, []);

  // ---------- корзина: { [id]: количество }, без отсутствующих товаров ----------
  const cart = useMemo(() => {
    const c = {};
    Object.entries(cartRaw).forEach(([k, q]) => {
      const p = byId(+k);
      if (p && p.isAvailable) c[k] = q;
    });
    return c;
  }, [cartRaw]);
  const cartQty = useMemo(() => Object.values(cart).reduce((s, q) => s + q, 0), [cart]);
  const cartSum = useMemo(
    () => Object.entries(cart).reduce((s, [id, q]) => s + finalPrice(byId(+id)) * q, 0),
    [cart],
  );

  const changeQty = useCallback((id, d) => {
    const p = byId(id);
    if (!p) return;
    setCartRaw((prev) => {
      const c = { ...prev };
      const q = Math.min(p.stock, Math.max(0, (c[id] || 0) + d));
      if (q) c[id] = q;
      else delete c[id];
      save('shop_cart', c);
      return c;
    });
  }, []);
  const toggleCart = useCallback(
    (id) => {
      if (cart[id]) {
        setCartRaw((prev) => {
          const c = { ...prev };
          delete c[id];
          save('shop_cart', c);
          return c;
        });
      } else changeQty(id, 1);
    },
    [cart, changeQty],
  );
  const clearCart = useCallback(() => {
    setCartRaw({});
    save('shop_cart', {});
  }, []);

  // ---------- пользователи и заказы ----------
  const setUsers = useCallback((u) => {
    setUsersState(u);
    save('shop_users', u);
  }, []);
  const login = useCallback((email) => {
    setSessionState(email);
    save('shop_session', email);
  }, []);
  const logout = useCallback(() => {
    setSessionState(null);
    remove('shop_session');
  }, []);
  const addOrder = useCallback((order) => {
    const next = [...load('shop_orders', []), order];
    setOrdersState(next);
    save('shop_orders', next);
  }, []);
  const user = session && users[session] ? users[session] : null;

  const value = {
    theme,
    toggleTheme,
    fav,
    toggleFav,
    cart,
    cartQty,
    cartSum,
    changeQty,
    toggleCart,
    clearCart,
    users,
    setUsers,
    session,
    user,
    login,
    logout,
    orders,
    addOrder,
    zoomId,
    openZoom: setZoomId,
    closeZoom: () => setZoomId(null),
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
