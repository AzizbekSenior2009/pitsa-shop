import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function InfoSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      {[
        ['Premium ingredients', 'Only the best local cheeses, house sauces, and slow-fermented dough.'],
        ['Express delivery', 'Fresh out of the oven, packed in luxe heat-safe boxes.'],
        ['Loyalty rewards', 'Free slices, surprise offers, and secret deals each week.'],
      ].map(([title, text]) => (
        <motion.div key={title} whileHover={{ y: -6 }} className="rounded-[28px] border border-white/10 bg-zinc-900/80 p-7">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF3B30]/15 text-[#FF3B30]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{text}</p>
        </motion.div>
      ))}
    </section>
  );
}
