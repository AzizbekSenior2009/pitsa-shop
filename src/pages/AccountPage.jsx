import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { logout } from '../lib/firebase';
import OrderCard from '../components/OrderCard';
import { CalendarDays, ShoppingBag, DollarSign, Sparkles, ShieldCheck } from 'lucide-react';

export default function AccountPage() {
  const allOrders = useStore((state) => state.orders);
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const language = useStore((state) => state.language);
  const navigate = useNavigate();
  const t = translations[language] || translations.en;

  const orders = useMemo(() => {
    if (!user) return [];
    const filtered = allOrders.filter((order) => order.userId === user.id);
    const map = new Map();
    filtered.forEach((o) => { if (!map.has(o.id)) map.set(o.id, o); });
    return Array.from(map.values()).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [allOrders, user]);

  const profileMetrics = useMemo(() => {
    if (!user) return { totalOrders: 0, totalSpent: 0, memberSince: null, favorite: '—', loyaltyLevel: 'Bronze', loyaltyPoints: 0 };
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const dates = orders.map((o) => new Date(o.createdAt || 0)).filter(Boolean).sort((a, b) => a - b);
    const memberSince = dates.length ? dates[0] : null;
    const favorite = (() => {
      const counts = {};
      orders.forEach((o) => (o.items || []).forEach((it) => { counts[it.name] = (counts[it.name] || 0) + (it.quantity || 1); }));
      return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Margherita';
    })();
    const loyaltyPoints = Math.max(0, Math.floor(totalSpent * 3));
    const loyaltyLevel = totalSpent >= 450 ? 'Platinum' : totalSpent >= 220 ? 'Gold' : totalSpent >= 100 ? 'Silver' : 'Bronze';
    return { totalOrders, totalSpent, memberSince, favorite, loyaltyPoints, loyaltyLevel };
  }, [orders, user]);



  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error('Logout failed', e);
    }
    setUser(null);
    navigate('/menu');
  };

  const profileCity = user?.address?.split(',').slice(-1)[0]?.trim() || 'Tashkent';
  const profilePhone = user?.phone || '+998 90 123 45 67';
  const profileEmail = user?.email || 'hello@pitsa.com';
  const profileName = `${user?.name || 'Guest'}${user?.lastName ? ` ${user.lastName}` : ''}`.trim();

  const orderCount = orders.length;
  const hasOrders = orderCount > 0;

  const profileStats = [
    { label: 'Member Since', value: profileMetrics.memberSince ? profileMetrics.memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'New', icon: <CalendarDays className="h-4 w-4 text-orange-300" /> },
    { label: 'Total Orders', value: profileMetrics.totalOrders, icon: <ShoppingBag className="h-4 w-4 text-orange-300" /> },
    { label: 'Total Spent', value: `$${profileMetrics.totalSpent.toFixed(2)}`, icon: <DollarSign className="h-4 w-4 text-orange-300" /> },
    { label: 'Loyalty Level', value: profileMetrics.loyaltyLevel, icon: <Sparkles className="h-4 w-4 text-orange-300" /> },
  ];

  const onReorder = (order) => {
    navigate('/menu');
  };

  return (
    <div className="pb-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-8">
        <section className="rounded-[20px] border border-white/10 bg-zinc-950/90 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="relative h-[72px] w-[72px] rounded-full bg-gradient-to-br from-orange-400 via-yellow-300 to-amber-500 p-1 shadow-[0_20px_40px_rgba(255,159,10,0.2)]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-zinc-950 text-3xl font-semibold text-white shadow-inner">
                  {profileName.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-semibold text-white">{profileName}</h1>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                    <ShieldCheck className="h-4 w-4 text-amber-300" /> Verified
                  </span>
                </div>
                <div className="grid gap-2 text-sm text-zinc-400 sm:grid-cols-3">
                  <p className="truncate">{profileEmail}</p>
                  <p className="truncate">{profilePhone}</p>
                  <p className="truncate">{profileCity}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-zinc-950 px-5 text-sm font-semibold text-white transition duration-300 ease-in-out hover:-translate-y-0.5 hover:border-orange-300 hover:bg-zinc-900 hover:text-orange-300"
            >
              Log out
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {profileStats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-zinc-900/80 p-4 shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-500/10 text-orange-300">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">{stat.label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Recent orders</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Your order history</h2>
            </div>
            {hasOrders ? <p className="text-sm text-zinc-400">Showing {orderCount} recent orders</p> : null}
          </div>

          {hasOrders ? (
            <div className="grid gap-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} onTrack={() => navigate(`/track/${order.id}`)} onReorder={onReorder} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-[20px] border border-white/10 bg-zinc-950/80 p-10 text-center shadow-[0_35px_90px_rgba(0,0,0,0.35)]"
            >
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-yellow-300 to-orange-500 text-[2.5rem] shadow-[0_25px_70px_rgba(255,159,10,0.25)]">
                🍕
              </div>
              <p className="mt-6 text-2xl font-semibold text-white">No orders yet</p>
              <p className="mt-3 max-w-xl mx-auto text-sm leading-7 text-zinc-400">Your premium pizza experience starts here. Browse the menu and place your first order.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/menu')}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-8 py-3 text-sm font-semibold text-zinc-950 shadow-[0_25px_60px_rgba(255,159,10,0.25)] transition duration-300 ease-in-out"
              >
                Browse menu
              </motion.button>
            </motion.div>
          )}
        </section>
      </motion.div>
    </div>
  );
}
