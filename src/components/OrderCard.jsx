import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, MapPin, Clock3, Truck, ShoppingBag } from 'lucide-react';

const statusColors = {
  Pending: 'bg-yellow-500/15 text-yellow-200 border-yellow-500/20',
  Preparing: 'bg-orange-500/15 text-orange-200 border-orange-500/20',
  Cooking: 'bg-amber-500/15 text-amber-200 border-amber-500/20',
  'On The Way': 'bg-sky-500/15 text-sky-200 border-sky-500/20',
  Delivered: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/20',
  Cancelled: 'bg-red-500/15 text-red-200 border-red-500/20',
};

export default function OrderCard({ order, onTrack, onReorder }) {
  const status = order.status || 'Pending';
  const colorClass = statusColors[status] || 'bg-zinc-700/15 text-zinc-200 border-white/10';

  const createdAt = new Date(order.createdAt || Date.now());
  const estDelivery = new Date(createdAt.getTime() + 45 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const items = order.items || [];
  const itemCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const pizzaImage = items[0]?.image || items[0]?.imageUrl || 'https://via.placeholder.com/140';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34 }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-[24px] border border-white/10 bg-zinc-950/80 p-6 shadow-[0_35px_90px_rgba(0,0,0,0.35)]"
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_0.55fr]">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Order #{order.id}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{items[0]?.name || 'Custom Pizza Order'}</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">{order.address || 'Delivery address not available'}</p>
            </div>
            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${colorClass}`}>
              <Truck className="h-4 w-4" />
              {status}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Quantity</p>
              <p className="mt-3 text-xl font-semibold text-white">{itemCount}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Total</p>
              <p className="mt-3 text-xl font-semibold text-white">${(Number(order.total) || 0).toFixed(2)}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Payment</p>
              <p className="mt-3 text-xl font-semibold text-white">{order.paymentMethod || 'Cash'}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Ordered</p>
              <p className="mt-3 text-sm font-semibold text-white">{createdAt.toLocaleDateString()}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">ETA</p>
              <p className="mt-3 text-sm font-semibold text-white">{estDelivery}</p>
            </div>
          </div>
        </div>

        <aside className="space-y-5 rounded-[24px] border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl">
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-zinc-900/80">
            <img src={pizzaImage} alt={items[0]?.name || 'Pizza'} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{items[0]?.name || 'Signature Pizza'}</p>
            </div>
          </div>
          <div className="grid gap-3">
            <button
              type="button"
              onClick={() => onTrack?.(order)}
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition duration-300 ease-in-out hover:-translate-y-0.5"
            >
              <Clock3 className="h-4 w-4" /> Track Order
            </button>
            <button
              type="button"
              onClick={() => onReorder?.(order)}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition duration-300 ease-in-out hover:bg-white/10 hover:text-orange-300"
            >
              <RefreshCw className="h-4 w-4" /> Reorder
            </button>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-4 text-sm text-zinc-400">
            <div className="flex items-center gap-2 text-white">
              <MapPin className="h-4 w-4 text-orange-300" /> Delivery address
            </div>
            <p className="mt-2 leading-6">{order.address || 'Address unavailable'}</p>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
