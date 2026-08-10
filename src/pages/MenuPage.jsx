import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Star, Clock3 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { translations, localizedCategoryLabel } from '../i18n';
import useStore from '../store/useStore';
import { getLocalizedMenuValue } from '../data/menu';

const currency = (value) => `$${value.toFixed(2)}`;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);
  const language = useStore((state) => state.language);
  const products = useStore((state) => state.products);
  const t = translations[language] || translations.en;
  const categories = useMemo(() => ['All', ...new Set(products.map((item) => item.category))], [products]);
  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <div className="space-y-10 pb-20">
      <section className="rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,_rgba(255,59,48,0.16),_rgba(255,153,0,0.08))] p-8 shadow-[0_25px_70px_rgba(0,0,0,0.24)]">
        <SectionHeading eyebrow={t.menu} title={language === 'uz' ? 'Har bir istak uchun yuqori darajadagi pitsa' : language === 'ru' ? 'Премиальная пицца на любой вкус' : 'Elevated pizza for every craving'} description={language === 'uz' ? 'Oshpazlar tomonidan yaratilgan, premium toppinglar va imzo finishes bilan tanishing.' : language === 'ru' ? 'Откройте пиццы, созданные шефом с премиальными начинками и фирменной подачей.' : 'Discover chef-crafted pies with premium toppings and signature finishes.'} align="center" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-4 py-2 text-sm transition ${activeCategory === category ? 'bg-[#FF3B30] text-white' : 'bg-white/10 text-zinc-300 hover:bg-white/20'}`}>
              {localizedCategoryLabel(category, language)}
            </button>
          ))}
        </div>
      </section>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <motion.article key={item.id} whileHover={{ y: -8, scale: 1.01 }} className="overflow-hidden rounded-[30px] border border-white/10 bg-zinc-900/80 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
            <div className="relative">
              <img src={item.image} alt={getLocalizedMenuValue(item, 'name', language)} className="h-60 w-full object-cover" />
              <button onClick={() => toggleFavorite(item.id)} className={`absolute right-4 top-4 rounded-full p-2 backdrop-blur ${favorites.includes(item.id) ? 'bg-[#FF3B30]/90 text-white' : 'bg-white/15 text-white'}`}>
                <Heart className="h-4 w-4" />
              </button>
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
                <p className="text-lg font-semibold text-[#FFD60A]">{currency(item.price)}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{getLocalizedMenuValue(item, 'description', language)}</p>
              <div className="mt-6 flex gap-3">
                <button onClick={() => addToCart(item)} className="flex-1 rounded-full bg-[#FF3B30] px-4 py-3 text-sm font-semibold text-white">{t.addToCart}</button>
                <Link to={`/product/${item.id}`} className="rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white">{t.view}</Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
