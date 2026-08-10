import React from 'react';
import SectionHeading from './SectionHeading';
import { Link } from 'react-router-dom';
import { Star, Clock3, Heart } from 'lucide-react';
import { getLocalizedMenuValue } from '../data/menu';
import { translations, localizedCategoryLabel } from '../i18n';
import useStore from '../store/useStore';
import { motion } from 'framer-motion';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const addToCart = useStore((s) => s.addToCart);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const favorites = useStore((s) => s.favorites);
  const language = useStore((s) => s.language);
  const products = useStore((s) => s.products);
  const t = translations[language] || translations.en;
  const categories = React.useMemo(() => ['All', ...new Set(products.map((item) => item.category))], [products]);
  const filtered = React.useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <section>
      <SectionHeading eyebrow={t.menu} title={t.choose} description={t.filter} align="center" />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-4 py-2 text-sm transition ${activeCategory === category ? 'bg-[#FF3B30] text-white' : 'bg-white/10 text-zinc-300 hover:bg-white/20'}`}>
            {localizedCategoryLabel(category, language)}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item, index) => (
          <motion.article key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} whileHover={{ y: -8, scale: 1.01 }} className="group overflow-hidden rounded-[30px] border border-white/10 bg-zinc-900/80 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
            <div className="relative">
              <img src={item.image} alt={getLocalizedMenuValue(item, 'name', language)} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              <button onClick={() => toggleFavorite(item.id)} className={`absolute right-4 top-4 rounded-full p-2 backdrop-blur ${favorites.includes(item.id) ? 'bg-[#FF3B30]/90 text-white' : 'bg-white/15 text-white'}`}>
                <Heart className="h-4 w-4" />
              </button>
              <div className="absolute left-4 top-4 rounded-full bg-zinc-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-200">
                {localizedCategoryLabel(item.category, language)}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{getLocalizedMenuValue(item, 'name', language)}</h3>
                  <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                    <Star className="h-4 w-4 fill-[#FFD60A] text-[#FFD60A]" /> {item.rating}
                    <span className="mx-1">•</span>
                    <Clock3 className="h-4 w-4" /> {item.time}
                  </div>
                </div>
                <p className="text-lg font-semibold text-[#FFD60A]">${item.price.toFixed(2)}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{getLocalizedMenuValue(item, 'description', language)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.ingredients.slice(0, 3).map((ingredient) => (
                  <span key={ingredient} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">{ingredient}</span>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3">
                <button onClick={() => addToCart(item)} className="flex-1 rounded-full bg-[#FF3B30] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110">
                  {t.addToCart}
                </button>
                <Link to={`/product/${item.id}`} className="rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  {t.view}
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
