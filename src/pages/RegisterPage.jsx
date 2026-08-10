import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { Mail, Lock, User, Phone } from 'lucide-react';
import { registerWithEmail } from '../lib/firebase';

export default function RegisterPage() {
  const language = useStore((state) => state.language);
  const setUser = useStore((state) => state.setUser);
  const setToast = useStore((state) => state.setToast);
  const t = translations[language] || translations.en;
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const nextPath = params.get('next') || '/';

  const [authValues, setAuthValues] = useState({ email: '', password: '', confirmPassword: '', name: '', lastName: '', phone: '' });
  const [authLoading, setAuthLoading] = useState(false);

  const handleAuth = async () => {
    if (!authValues.email || !authValues.password || !authValues.confirmPassword || !authValues.name || !authValues.lastName || !authValues.phone) return;
    if (authValues.password !== authValues.confirmPassword) {
      setToast('Passwords must match.');
      return;
    }

    setAuthLoading(true);
    try {
      const result = await registerWithEmail(authValues.email, authValues.password);
      const authUser = result.user || result;
      setUser({
        id: authUser.uid || authValues.email,
        name: authValues.name,
        lastName: authValues.lastName,
        email: authValues.email,
        phone: authValues.phone,
        provider: 'email',
      });
      setToast('Account created successfully. Please sign in.');
      navigate(`/auth?email=${encodeURIComponent(authValues.email)}${nextPath ? `&next=${encodeURIComponent(nextPath)}` : ''}`, { replace: true });
    } catch (error) {
      if (error?.code === 'auth/email-already-in-use') {
        setToast('An account already exists with that email. Please sign in.');
        navigate(`/auth?email=${encodeURIComponent(authValues.email)}${nextPath ? `&next=${encodeURIComponent(nextPath)}` : ''}`, { replace: true });
      } else {
        console.error(error);
        setToast(t.authFailed || 'Registration failed.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-12rem)] overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,147,33,0.12),_transparent_55%)]" />
      <div className="pointer-events-none absolute -left-20 top-28 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="relative mx-auto flex min-h-[560px] w-full max-w-[520px] items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="w-full rounded-[24px] border border-white/10 bg-zinc-950/95 p-8 shadow-[0_32px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <div className="space-y-3">
            <span className="inline-flex rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-orange-200">
              Premium
            </span>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Create your account</h1>
            <p className="max-w-xl text-sm leading-6 text-zinc-400">Join thousands of pizza lovers and access your rewards, orders, and premium offers.</p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
              <div className="flex items-center gap-3 text-zinc-400">
                <User className="h-5 w-5 text-orange-300" />
                <input
                  value={authValues.name}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="First name"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
              <div className="flex items-center gap-3 text-zinc-400">
                <User className="h-5 w-5 text-orange-300" />
                <input
                  value={authValues.lastName}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Last name"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
              <div className="flex items-center gap-3 text-zinc-400">
                <Phone className="h-5 w-5 text-orange-300" />
                <input
                  value={authValues.phone}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="Phone number"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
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

            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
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

            <div className="rounded-[16px] border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
              <div className="flex items-center gap-3 text-zinc-400">
                <Lock className="h-5 w-5 text-orange-300" />
                <input
                  type="password"
                  value={authValues.confirmPassword}
                  onChange={(e) => setAuthValues((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Confirm password"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={handleAuth}
              disabled={authLoading}
              className="inline-flex h-14 w-full items-center justify-center rounded-[16px] bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 text-sm font-semibold text-zinc-950 shadow-[0_18px_45px_rgba(255,134,41,0.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_70px_rgba(255,134,41,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {authLoading ? 'Loading...' : 'Create account'}
            </motion.button>
          </div>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate(`/auth${nextPath ? `?next=${encodeURIComponent(nextPath)}` : ''}`)}
              className="font-semibold text-white underline underline-offset-4 decoration-orange-400 decoration-2 transition hover:text-orange-200"
            >
              Sign in
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
