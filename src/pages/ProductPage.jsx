import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock3, Flame, Heart, Star } from 'lucide-react';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import defaultMenuItems from '../data/menu';
import { getLocalizedMenuValue } from '../data/menu';

const currency = (value) => `$${value.toFixed(2)}`;

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = useStore((state) => state.products);
  const language = useStore((state) => state.language);
  const item = products.find((entry) => entry.id === id) || products[0] || defaultMenuItems[0];
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);
  const t = translations[language] || translations.en;
  const [activeImage, setActiveImage] = useState(item.gallery?.[0] || item.image);

  useEffect(() => {
    setActiveImage(item.gallery?.[0] || item.image);
  }, [item]);

  return (
    <div className="space-y-10 pb-20">
      <button onClick={() => navigate('/menu')} className="text-sm text-zinc-400 transition hover:text-white">← {language === 'uz' ? 'Menyuga qaytish' : language === 'ru' ? 'Назад в меню' : 'Back to menu'}</button>
      <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <img src={activeImage} alt={item.name} className="h-[420px] w-full rounded-[32px] object-cover" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {(item.gallery || [item.image]).map((image) => (
              <button key={image} onClick={() => setActiveImage(image)} className={`overflow-hidden rounded-2xl border ${activeImage === image ? 'border-[#FF3B30]' : 'border-white/10'}`}>
                <img src={image} alt="Pizza gallery" className="h-24 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[32px] border border-white/10 bg-zinc-900/80 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.25)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#FF9500]">{item.category}</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{getLocalizedMenuValue(item, 'name', language)}</h2>
            </div>
            <button onClick={() => toggleFavorite(item.id)} className={`rounded-full p-2 ${favorites.includes(item.id) ? 'bg-[#FF3B30]/20 text-[#FF3B30]' : 'bg-white/10 text-zinc-300'}`}>
              <Heart className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-[#FFD60A] text-[#FFD60A]" />{item.rating}</span>
            <span className="flex items-center gap-2"><Clock3 className="h-4 w-4" />{item.time}</span>
            <span className="flex items-center gap-2"><Flame className="h-4 w-4" />{item.calories} kcal</span>
          </div>
          <p className="mt-6 text-base leading-8 text-zinc-400">{getLocalizedMenuValue(item, 'description', language)}</p>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">Ingredients</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.ingredients.map((ingredient) => <span key={ingredient} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">{ingredient}</span>)}
              </div>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">{language === 'uz' ? 'Asosiy narx' : language === 'ru' ? 'Базовая цена' : 'Base price'}</p>
                  <p className="mt-1 text-2xl font-semibold text-white">{currency(item.price)}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => addToCart(item)} className="rounded-full bg-[#FF3B30] px-4 py-3 text-sm font-semibold text-white">{t.addToCart}</button>
                  <button className="rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white">{language === 'uz' ? 'Hozir sotib oling' : language === 'ru' ? 'Купить сейчас' : 'Buy now'}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
