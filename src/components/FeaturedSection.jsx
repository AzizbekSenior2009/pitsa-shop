import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Heart, Star, Clock3 } from 'lucide-react';
import useStore from '../store/useStore';
import { translations, localizedCategoryLabel } from '../i18n';
import { getLocalizedMenuValue } from '../data/menu';

export default function FeaturedSection() {
  const language = useStore((s) => s.language);
  const products = useStore((s) => s.products);
  const addToCart = useStore((s) => s.addToCart);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const favorites = useStore((s) => s.favorites);
  const t = translations[language] || translations.en;

  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[32px], border border-white/10 bg-zinc-900/80 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.28)]">
        <SectionHeading eyebrow={t.bestSellers} title={t.bestSellers} description="Handcrafted for the bold, the curious, and the indulgent." />
        <div className="mt-8 space-y-4">
          {products.slice(0, 3).map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="text-lg font-semibold text-white">{getLocalizedMenuValue(item, 'name', language)}</p>
                <p className="mt-1 text-sm text-zinc-400">{localizedCategoryLabel(item.category, language)}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-[#FFD60A]">${item.price.toFixed(2)}</p>
                <button onClick={() => addToCart(item)} className="mt-2 text-sm text-[#FF9500]">{t.quickAdd}</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="rounded-[32px], border border-white/10 bg-[linear-gradient(135deg,_rgba(255,59,48,0.16),_rgba(255,153,0,0.09))], p-8 shadow-[0_25px_70px_rgba(0,0,0,0.28)]">
        <SectionHeading eyebrow={t.specials} title={t.signaturePies} description="A rotating selection of chef-led rare flavor pairings." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {products.slice(2, 4).map((item) => (
            <motion.div key={item.id} whileHover={{ y: -6, scale: 1.01 }} className="rounded-[24px], border border-white/10 bg-zinc-950/70 p-4">
              <img src={item.image} alt={getLocalizedMenuValue(item, 'name', language)} className="h-36 w-full rounded-2xl object-cover" />
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{getLocalizedMenuValue(item, 'name', language)}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{getLocalizedMenuValue(item, 'description', language)}</p>
                </div>
                <button onClick={() => toggleFavorite(item.id)} className={`rounded-full p-2 ${favorites.includes(item.id) ? 'bg-[#FF3B30]/20 text-[#FF3B30]' : 'bg-white/10 text-zinc-300'}`}>
                  <Heart className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
