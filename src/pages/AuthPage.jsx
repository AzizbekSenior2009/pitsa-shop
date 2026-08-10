import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { Mail, Lock } from 'lucide-react';
import { loginWithEmail, loginWithGoogle } from '../lib/firebase';

export default function AuthPage() {
  const language = useStore((state) => state.language);
  const setUser = useStore((state) => state.setUser);
  const setToast = useStore((state) => state.setToast);
  const t = translations[language] || translations.en;
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const nextPath = params.get('next') || '/';
  const prefillEmail = params.get('email') || '';
  const [authValues, setAuthValues] = useState({ email: prefillEmail, password: '' });
  const [authLoading, setAuthLoading] = useState(false);

  const handleAuth = async () => {
    if (!authValues.email || !authValues.password) return;

    setAuthLoading(true);
    try {
      const result = await loginWithEmail(authValues.email, authValues.password);
      const authUser = result.user || result;
      setUser({
        id: authUser.uid || authValues.email,
        name: authUser.displayName || authValues.email.split('@')[0],
        lastName: authUser.lastName || '',
        email: authUser.email || authValues.email,
        phone: authUser.phoneNumber || '',
        provider: authUser.providerData?.[0]?.providerId || 'email',
      });
      setToast('Signed in successfully.');
      navigate(nextPath, { replace: true });
    } catch (error) {
      console.error(error);
      setToast(t.authFailed || 'Authentication failed.');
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
      setToast('Signed in successfully.');
      navigate(nextPath, { replace: true });
    } catch (error) {
      console.error(error);
      setToast(t.authFailed || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-10rem)] overflow-hidden bg-[#09090f] px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,156,0,0.14),_transparent_52%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative mx-auto flex w-full max-w-[420px] flex-col rounded-[24px] border border-white/10 bg-white/5 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <div className="space-y-3 text-center">
          <span className="inline-flex rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-orange-200">
            Welcome back
          </span>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white">Welcome Back 👋</h1>
          <p className="mx-auto max-w-sm text-sm leading-6 text-zinc-400">Sign in to continue ordering your favorite pizzas.</p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="rounded-[16px] border border-white/10 bg-zinc-950/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
            <div className="flex items-center gap-3 text-zinc-400">
              <Mail className="h-5 w-5 text-orange-300" />
              <input
                type="email"
                value={authValues.email}
                onChange={(e) => setAuthValues((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Email"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="rounded-[16px] border border-white/10 bg-zinc-950/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
            <div className="flex items-center gap-3 text-zinc-400">
              <Lock className="h-5 w-5 text-orange-300" />
              <input
                type="password"
                value={authValues.password}
                onChange={(e) => setAuthValues((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Password"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAuth}
            disabled={authLoading}
            className="inline-flex h-14 w-full items-center justify-center rounded-[16px] bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 text-sm font-semibold text-zinc-950 shadow-[0_18px_40px_rgba(255,132,34,0.25)] transition duration-300 hover:shadow-[0_24px_50px_rgba(255,132,34,0.30)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {authLoading ? 'Loading...' : 'Sign In'}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleLogin}
            disabled={authLoading}
            className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-[16px] border border-white/20 bg-transparent text-sm font-semibold text-white shadow-sm transition duration-300 hover:border-orange-300 hover:bg-white/10 hover:text-orange-200 disabled:opacity-60"
          >
            <svg viewBox="0 0 18 18" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.27-.17-1.87H9v3.54h4.84c-.21 1.15-.86 2.13-1.84 2.79v2.33h2.98c1.74-1.6 2.74-3.96 2.74-6.79z" />
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.17l-2.98-2.33c-.83.56-1.9.9-2.98.9-2.29 0-4.23-1.55-4.92-3.64H1.1v2.29C2.6 15.97 5.56 18 9 18z" />
              <path fill="#FBBC05" d="M4.08 10.76a5.41 5.41 0 0 1 0-3.33V5.14H1.1a8.93 8.93 0 0 0 0 7.72l2.98-2.1z" />
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.43 1.34l2.55-2.55C13.46.9 11.43 0 9 0 5.56 0 2.6 2.03 1.1 5.14l2.98 2.29C4.77 5.13 6.71 3.58 9 3.58z" />
            </svg>
            Sign in with Google
          </motion.button>
        </div>

        <div className="mt-6 text-center text-sm text-zinc-400">
          <p>Don't have an account?</p>
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="mt-3 font-semibold text-orange-300 transition hover:text-orange-200"
          >
            Create Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}
