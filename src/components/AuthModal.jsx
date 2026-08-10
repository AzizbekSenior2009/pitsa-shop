import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { loginWithEmail, loginWithGoogle, registerWithEmail } from '../lib/firebase';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function AuthModal({ open, onClose, nextPath }) {
  const language = useStore((state) => state.language);
  const setUser = useStore((state) => state.setUser);
  const setToast = useStore((state) => state.setToast);
  const t = translations[language] || translations.en;
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState('login');
  const [authValues, setAuthValues] = useState({ email: '', password: '', name: '', lastName: '', phone: '' });
  const [authLoading, setAuthLoading] = useState(false);

  if (!open) return null;

  const handleAuth = async () => {
    if (!authValues.email || !authValues.password) {
      alert(t.orderError || 'Email and password are required.');
      return;
    }

    if (authMode === 'register' && (!authValues.name || !authValues.lastName || !authValues.phone)) {
      alert(t.orderError || 'Name, last name, and phone are required.');
      return;
    }

    setAuthLoading(true);
    try {
      const result = authMode === 'login'
        ? await loginWithEmail(authValues.email, authValues.password)
        : await registerWithEmail(authValues.email, authValues.password);

      const authUser = result.user || result;
      setUser({
        id: authUser.uid || authValues.email,
        name: authMode === 'register' ? authValues.name : authUser.displayName || authValues.email.split('@')[0],
        lastName: authMode === 'register' ? authValues.lastName : '',
        email: authUser.email || authValues.email,
        phone: authMode === 'register' ? authValues.phone : authUser.phoneNumber || '',
        provider: authUser.providerData?.[0]?.providerId || (authMode === 'login' ? 'email' : 'email'),
      });
      setToast(t.authentication || 'Authentication completed.');
      setAuthValues({ email: '', password: '', name: '', lastName: '', phone: '' });
      setAuthMode('login');
      try { sessionStorage.removeItem('pendingCheckout'); } catch (e) {}
      onClose();
      navigate(nextPath || '/');
    } catch (error) {
      console.error(error);
      alert(t.authFailed || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    try {
      const result = await loginWithGoogle();
      const authUser = result.user || result;
      const email = authUser.email || `user-${Date.now()}@demo.com`;
      setUser({
        id: authUser.uid || email,
        name: authUser.displayName || email.split('@')[0],
        lastName: '',
        email,
        phone: authUser.phoneNumber || '',
        provider: authUser.providerData?.[0]?.providerId || 'google',
      });
      setToast(t.googleSignedIn || 'Google sign in successful.');
      setAuthValues({ email: '', password: '', name: '', lastName: '', phone: '' });
      const dest = nextPath || '/';
      try { sessionStorage.removeItem('pendingCheckout'); } catch (e) {}
      onClose();
      navigate(dest);
    } catch (error) {
      console.error(error);
      alert(t.authFailed || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm">
      <div className="relative z-[1001] w-full max-w-xl rounded-4xl border border-white/10 bg-zinc-950 p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">{authMode === 'login' ? t.login : t.register}</h2>
            <p className="mt-2 text-sm text-zinc-400">{authMode === 'login' ? t.login : t.register} {t.account || ''}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:bg-white/5">×</button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {authMode === 'register' ? (
            <>
              <label className="block text-sm text-zinc-300">
                <span className="mb-2 block">{t.fullName || 'First name'}</span>
                <input
                  value={authValues.name}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none"
                />
              </label>
              <label className="block text-sm text-zinc-300">
                <span className="mb-2 block">{t.lastName || 'Last name'}</span>
                <input
                  value={authValues.lastName}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, lastName: e.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none"
                />
              </label>
              <label className="block text-sm text-zinc-300 sm:col-span-2">
                <span className="mb-2 block">{t.phone || 'Phone'}</span>
                <input
                  value={authValues.phone}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none"
                />
              </label>
            </>
          ) : null}

          <label className="block text-sm text-zinc-300 sm:col-span-2">
            <span className="mb-2 block">Email</span>
            <input
              type="email"
              value={authValues.email}
              onChange={(e) => setAuthValues((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none"
            />
          </label>
          <label className="block text-sm text-zinc-300 sm:col-span-2">
            <span className="mb-2 block">Password</span>
            <input
              type="password"
              value={authValues.password}
              onChange={(e) => setAuthValues((prev) => ({ ...prev, password: e.target.value }))}
              className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={handleAuth}
            disabled={authLoading}
            className="rounded-full bg-[#FF3B30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff5343] disabled:opacity-60"
          >
            {authLoading ? t.placing || 'Loading…' : authMode === 'login' ? t.login : t.register}
          </button>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={authLoading}
            className="rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:border-[#FF3B30] hover:text-[#FF3B30] disabled:opacity-60"
          >
            {t.google || 'Continue with Google'}
          </button>
          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="rounded-full border border-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/5"
          >
            {authMode === 'login' ? t.needAccount || 'Need an account?' : t.haveAccount || 'Already have an account?'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
