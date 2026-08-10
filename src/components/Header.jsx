import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu as MenuIcon, ShoppingBag, LogOut } from 'lucide-react';
import useStore from '../store/useStore';
import { translations } from '../i18n';
import img from '../assets/pitsa-logo.png';
import { logout } from '../lib/firebase';
export default function Header() {
  const navigate = useNavigate();
  const theme = useStore((state) => state.theme);
  const language = useStore((state) => state.language);
  const setTheme = useStore((state) => state.setTheme);
  const setLanguage = useStore((state) => state.setLanguage);
  const setToast = useStore((state) => state.setToast);
  const setUser = useStore((state) => state.setUser);
  const openCart = useStore((state) => state.openCart);
  const cart = useStore((state) => state.cart);
  const user = useStore((state) => state.user);
  const t = translations[language] || translations.en;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
         <div className="flex h-[57px] w-[57px] items-center justify-center overflow-hidden rounded-full bg-transparent">
  <img
    src={img}
    alt="PITSA"
    className="h-full w-full object-cover"
  />
</div>
          <div>
            <p className="text-lg font-semibold tracking-[0.24em] text-white">PITSA</p>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Luxury pizza</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}>{t.home}</NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}>{t.menu}</NavLink>
          <NavLink to="/checkout" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}>{t.checkout}</NavLink>
          <NavLink to="/admin" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}>{t.admin}</NavLink>
          <NavLink to="/account" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}>{t.account}</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={() => setLanguage(language === 'uz' ? 'ru' : language === 'ru' ? 'en' : 'uz')} className="rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300">{language === 'uz' ? 'UZ' : language === 'ru' ? 'RU' : 'EN'}</button>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300">{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <button onClick={openCart} className="relative rounded-full border border-white/10 p-3 text-zinc-300">
            <ShoppingBag className="h-5 w-5" />
            {cart.length ? <span className="absolute -right-1 -top-1 rounded-full bg-[#FF3B30] px-1.5 py-0.5 text-[10px] font-semibold text-white">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span> : null}
          </button>
          {user ? (
            <button
              type="button"
              onClick={async () => {
                try {
                  await logout();
                  setUser(null);
                  setToast('Successfully logged out.');
                  navigate('/');
                } catch (error) {
                  console.error('Logout failed', error);
                }
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-transparent text-white shadow-sm transition duration-300 ease-in-out hover:scale-105 hover:bg-[#1F1F1F] hover:border-white/20 hover:text-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-white/10"
            >
              <LogOut className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/5"
            >
              {t.login}
            </button>
          )}
          <button
            type="button"
            onClick={() => (user ? navigate('/account') : navigate('/auth'))}
            className="rounded-full border border-white/10 p-3 text-zinc-300 md:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

