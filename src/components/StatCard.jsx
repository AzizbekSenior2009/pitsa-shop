import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ icon, label, value, accent }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="relative flex flex-col gap-1 rounded-2xl border border-white/6 bg-gradient-to-b from-zinc-900/70 to-zinc-900/50 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 flex items-center justify-center rounded-xl ${accent || 'bg-gradient-to-br from-[#FFB86B] to-[#FF3B30]'} text-white shadow-md`}>
            {icon}
          </div>
          <div>
            <p className="text-sm text-zinc-400">{label}</p>
            <p className="mt-1 text-xl font-semibold text-white">{value}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
