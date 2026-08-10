import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter as Router, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import SectionHeading from './components/SectionHeading';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import RegisterPage from './pages/RegisterPage';
import WishlistPage from './pages/WishlistPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import NotFoundPage from './pages/NotFoundPage';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { translations } from './i18n';
import { loginWithEmail, loginWithGoogle, logout, registerWithEmail, resetPassword, saveOrderToFirebase, sendTelegramAlert, watchAuth, firebaseReady } from './lib/firebase';
import useStore from './store/useStore';
const currency = (value) => `$${value.toFixed(2)}`;

// translations and localizedCategoryLabel are provided by src/i18n.js




function App() {
  const theme = useStore((state) => state.theme);
  const language = useStore((state) => state.language);
  const setTheme = useStore((state) => state.setTheme);
  const setLanguage = useStore((state) => state.setLanguage);
  const setToast = useStore((state) => state.setToast);
  const clearToast = useStore((state) => state.clearToast);
  const setUser = useStore((state) => state.setUser);
  const toast = useStore((state) => state.toast);
  const cart = useStore((state) => state.cart);
  const openCart = useStore((state) => state.openCart);
  const t = translations[language] || translations.en;

  useEffect(() => {
    if (!firebaseReady) return;
    const unsubscribe = watchAuth((authUser) => {
      if (authUser) {
        // Merge any existing persisted profile fields with the auth data
        const existing = useStore.getState().user || {};
        setUser({
          id: authUser.uid,
          name: existing.name ?? authUser.displayName ?? authUser.email?.split('@')[0] ?? '',
          lastName: existing.lastName ?? '',
          email: authUser.email ?? existing.email ?? '',
          phone: existing.phone ?? authUser.phoneNumber ?? '',
          provider: authUser.providerData?.[0]?.providerId ?? 'firebase',
        });
      } else {
        setUser(null);
      }
    });
    return unsubscribe;
  }, [setUser]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const timeout = setTimeout(() => clearToast(), 2400);
    return () => clearTimeout(timeout);
  }, [toast, clearToast]);

  return (
    <Router>
      <div className={`relative isolate min-h-screen bg-[#111111] text-white ${theme === 'dark' ? 'bg-[#111111]' : 'bg-[#f7f2ea]'}`}>
        <Header />

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
            <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
            <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
            <Route path="/track/:id" element={<OrderTrackingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        <CartDrawer />
        <AnimatePresence>
          {toast ? (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-white/10 bg-zinc-900/90 px-4 py-3 text-sm text-white shadow-xl">
              {toast}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
