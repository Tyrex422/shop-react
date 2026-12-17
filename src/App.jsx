import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { ShopProvider } from './context/ShopContext.jsx';
import Account from './pages/Account.jsx';
import Catalog from './pages/Catalog.jsx';
import Contacts from './pages/Contacts.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Order from './pages/Order.jsx';
import Product from './pages/Product.jsx';
import Register from './pages/Register.jsx';

export default function App() {
  return (
    <HashRouter>
      <ShopProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="product/:id" element={<Product />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="order" element={<Order />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </ShopProvider>
    </HashRouter>
  );
}
