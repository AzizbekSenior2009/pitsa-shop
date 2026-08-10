import React from 'react';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function WishlistPage() {
  const favorites = useStore((state) => state.favorites);
  const products = useStore((state) => state.products);
  const language = useStore((state) => state.language);
  const t = translations[language] || translations.en;
  const items = products.filter((product) => favorites.includes(product.id));

  return (
    <div className="pb-20">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-white">{t.favorites || 'Wishlist'}</h1>
        <p className="text-zinc-400">{t.wishlistDescription || 'Your saved favorites are stored here.'}</p>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-zinc-400">{t.emptyWishlist || 'No favorites yet. Add pizzas to your wishlist.'}</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <div className="relative overflow-hidden rounded-3xl bg-zinc-900 pb-[72%]">
                <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="mt-5 space-y-2">
                <p className="text-lg font-semibold text-white">{item.name}</p>
                <p className="text-sm text-zinc-400">{item.category}</p>
                <p className="text-sm font-semibold text-white">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
