import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { getLocalizedMenuValue } from '../data/menu';

const currency = (value) => `$${value.toFixed(2)}`;

export default function CartDrawer() {
  const cart = useStore((state) => state.cart);
  const language = useStore((state) => state.language);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const closeCart = useStore((state) => state.closeCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const deliveryFee = subtotal > 0 ? 4.5 : 0;
  const total = subtotal + deliveryFee;
  const t = translations[language] || translations.en;

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[950] bg-black/70 backdrop-blur-sm">
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 180, damping: 22 }} className="relative z-[960] ml-auto flex h-full w-full max-w-md flex-col bg-zinc-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#FF9500]">{t.cart}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{t.yourOrder}</h2>
              </div>
              <button onClick={closeCart} className="rounded-full border border-white/10 p-2 text-zinc-300"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-8 flex-1 space-y-4 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="rounded-lg border border-dashed border-white/10 p-6 text-center text-zinc-400">{t.empty}</div>
              ) : cart.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-zinc-900 p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-zinc-800">
                      <img src={entry.image || (entry.gallery && entry.gallery[0])} alt={getLocalizedMenuValue(entry, 'name', language)} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{getLocalizedMenuValue(entry, 'name', language)}</p>
                      <p className="mt-1 text-sm text-zinc-400">{currency(entry.price)} {language === 'uz' ? 'har biri' : language === 'ru' ? 'каждый' : 'each'}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <button onClick={() => removeFromCart(entry.id)} className="text-sm text-[#FF3B30]">{language === 'uz' ? 'O\'chirish' : language === 'ru' ? 'Удалить' : 'Remove'}</button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(entry.id, entry.quantity - 1)} className="h-8 w-8 rounded-md border border-white/10 text-white">−</button>
                      <span className="min-w-8 text-center text-sm font-semibold text-white">{entry.quantity}</span>
                      <button onClick={() => updateQuantity(entry.id, entry.quantity + 1)} className="h-8 w-8 rounded-md border border-white/10 text-white">+</button>
                    </div>
                    <p className="font-semibold text-[#FFD60A]">{currency(entry.price * entry.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm text-zinc-400">
              <div className="flex justify-between"><span>{t.subtotal}</span><span className="text-white">{currency(subtotal)}</span></div>
              <div className="flex justify-between"><span>{t.delivery}</span><span className="text-white">{currency(deliveryFee)}</span></div>
              <div className="flex justify-between text-lg font-semibold text-white"><span>{t.total}</span><span>{currency(total)}</span></div>
            </div>
            <Link to="/checkout" onClick={closeCart} className="mt-5 rounded-full bg-[#FF3B30] px-4 py-3 text-center font-semibold text-white">{t.continue}</Link>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
