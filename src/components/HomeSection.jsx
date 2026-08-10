import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Clock3, Truck, Flame } from 'lucide-react';

export default function HomeSection({ t, openCart, language, user }) {
  return (
    <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,59,48,0.16),_transparent_35%),linear-gradient(135deg,_rgba(255,255,255,0.08),_rgba(255,153,0,0.08))] px-6 py-16 shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:px-10 lg:px-16 lg:py-24">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute -left-24 top-8 h-64 w-64 rounded-full bg-[#FF3B30]/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-[#FFD60A]/15 blur-3xl" />
      </div>
      <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/30 bg-white/10 px-4 py-2 text-sm text-zinc-300 backdrop-blur">
            <Sparkles className="h-4 w-4 text-[#FFD60A]" />
            {t.heroBadge}
          </div>
          {user ? (
            <>
              <h1 className="max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">Hello, {user.name.split(' ')[0]} <span className="inline-block">👋</span></h1>
              <p className="mt-3 text-3xl font-semibold text-white">Welcome back!</p>
              <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-400">We saved your favorites and recent orders for a faster checkout.</p>
            </>
          ) : (
            <>
              <h1 className="max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                {t.heroTitle}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
                {t.heroText}
              </p>
            </>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/menu" className="rounded-full bg-[#FF3B30] px-6 py-3 font-semibold text-white shadow-[0_20px_45px_rgba(255,59,48,0.35)] transition hover:-translate-y-1">
              {t.orderNow}
            </a>
            <button onClick={openCart} className="rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
              {t.viewCart}
            </button>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-2"><Star className="h-4 w-4 text-[#FFD60A]" />{t.rating}</div>
            <div className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#FF9500]" />{t.fast}</div>
            <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-[#FF3B30]" />{t.free}</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative mx-auto h-[420px] w-full max-w-[500px]">
          <div className="absolute inset-0 rounded-[36px] border border-white/10 bg-zinc-950/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-[#FF3B30]/30 blur-3xl" />
            <div className="absolute bottom-6 right-7 h-28 w-28 rounded-full bg-[#FFD60A]/25 blur-3xl" />
            <motion.div animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute inset-6 rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_rgba(255,59,48,0.25))] p-6">
              <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-[#FF9500]/20 blur-2xl" />
              <div className="absolute bottom-8 right-8 h-20 w-20 rounded-full bg-[#FFD60A]/20 blur-2xl" />
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80" alt="Premium pizza" className="h-full w-full rounded-[24px] object-cover" />
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0], x: [0, 4, 0] }} transition={{ duration: 4.5, repeat: Infinity }} className="absolute left-0 top-0 rounded-full bg-white/90 p-3 text-[#111111] shadow-lg">
              <Flame className="h-5 w-5" />
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute bottom-4 left-4 rounded-full bg-[#111111]/80 px-4 py-2 text-sm text-white backdrop-blur">
              Slow-fermented dough
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
