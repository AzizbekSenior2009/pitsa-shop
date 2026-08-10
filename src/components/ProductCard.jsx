import React from 'react';
import { motion } from 'framer-motion';

export default function ProductCard({ item }) {
  const price = Number(item.price) || 0;
  const qty = item.quantity || 1;
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="group rounded-lg bg-zinc-900/60 p-3 shadow-sm hover:shadow-lg transition-transform">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-800">
          <img src={item.image || item.imageUrl || 'https://via.placeholder.com/160'} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{item.name}</p>
          <p className="mt-1 text-xs text-zinc-400">Qty: {qty}{item.size ? ` • ${item.size}` : ''}</p>
          {item.extras ? <p className="mt-1 text-xs text-zinc-500 truncate">{Array.isArray(item.extras) ? item.extras.join(', ') : item.extras}</p> : null}
        </div>
        <div className="text-right">
          <p className="text-sm text-zinc-400">${price.toFixed(2)}</p>
          <p className="mt-1 text-sm font-semibold text-white">${(price * qty).toFixed(2)}</p>
        </div>
      </div>
    </motion.div>
  );
}
