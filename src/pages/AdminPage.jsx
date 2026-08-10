import React, { useState } from 'react';
import useStore from '../store/useStore';
import { translations } from '../i18n';

const ADMIN_PASSWORD = 'azizbek';

export default function AdminPage() {
  const addProduct = useStore((state) => state.addProduct);
  const orders = useStore((state) => state.orders);
  const products = useStore((state) => state.products);
  const language = useStore((state) => state.language);
  const t = translations[language] || translations.en;

  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => localStorage.getItem('adminAuth') === 'true');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Special');
  const [image, setImage] = useState('');
  const [gallery, setGallery] = useState('');
  const [description, setDescription] = useState('');

  const handleAdd = () => {
    if (!name || !price) return;
    const galleryItems = gallery.split(',').map((url) => url.trim()).filter(Boolean);
    addProduct({
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      image,
      gallery: galleryItems.length > 0 ? galleryItems : image ? [image] : [],
      category,
      description,
    });
    setName('');
    setPrice('');
    setCategory('Special');
    setImage('');
    setGallery('');
    setDescription('');
  };

  const handleAdminLogin = () => {
    if (adminPassword.trim() === ADMIN_PASSWORD) {
      localStorage.setItem('adminAuth', 'true');
      setIsAdminAuthenticated(true);
      setAdminPassword('');
    } else {
      alert(t.adminAccessDenied || 'Admin password is incorrect.');
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAdminAuthenticated(false);
  };

  return (
    <div className="pb-20">
      {!isAdminAuthenticated ? (
        <div className="mx-auto mt-20 max-w-md rounded-3xl border border-white/10 bg-zinc-950/90 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <h1 className="text-3xl font-semibold text-white">Admin kirish</h1>
          <p className="mt-3 text-zinc-400">Faqat Azizbek kirishi mumkin. Iltimos parolni kiriting.</p>
          <label className="mt-8 block text-sm font-medium text-zinc-300">
            Parol
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
            />
          </label>
          <button
            type="button"
            onClick={handleAdminLogin}
            className="mt-6 w-full rounded-full bg-[#FF3B30] px-5 py-3 text-white transition hover:bg-[#ff5343]"
          >
            Kirish
          </button>
        </div>
      ) : (
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b0b0f] via-[#0f172a] to-[#111827] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#FF7353]">Admin Panel</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">{t.adminTitle || t.admin}</h1>
              <p className="mt-3 max-w-2xl text-zinc-400">{t.adminDescription}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAdminLogout}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
              >
                Chiqish
              </button>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">Live menu manager</div>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-[30px] border border-white/10 bg-zinc-950/80 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">{t.addPizza || 'Add pizza'}</h2>
                <p className="mt-2 text-sm text-zinc-400">{t.addProductDescription || 'Add a new signature pizza to the menu.'}</p>
              </div>
              <span className="inline-flex rounded-full bg-[#111827] px-3 py-1 text-xs uppercase tracking-[0.24em] text-zinc-400">New item</span>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-zinc-300">{t.addPizza || 'Product name'}</label>
                <input
                  placeholder="Enter pizza name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-zinc-300">Price</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="$00.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-zinc-300">Category</label>
                  <input
                    placeholder="e.g. Special"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-300">Image URL</label>
                <input
                  placeholder="https://"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-300">Gallery URLs</label>
                <textarea
                  placeholder="Paste comma-separated image URLs"
                  value={gallery}
                  onChange={(e) => setGallery(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20 min-h-[120px] resize-none"
                />
                <p className="mt-2 text-xs text-zinc-500">You can add multiple images separated by commas.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-300">Description</label>
                <textarea
                  placeholder="Describe the pizza"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20 min-h-[140px] resize-none"
                />
              </div>

              <button
                onClick={handleAdd}
                className="w-full rounded-full bg-[#FF3B30] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#ff5343]"
              >
                {t.addPizza || 'Add pizza'}
              </button>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-zinc-950/70 p-6 shadow-[0_16px_60px_rgba(0,0,0,0.18)] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold text-white">{t.currentMenu || 'Current menu'}</h2>
                <p className="mt-2 text-sm text-zinc-400">{t.productListDescription || 'Quick preview of the menu items you can sell.'}</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-zinc-400">{products.length} items</span>
            </div>
            <div className="mt-6 space-y-3 max-h-[520px], overflow-y-auto pr-2">
              {products.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/10 bg-zinc-950 p-6 text-zinc-400">{t.noProducts || 'No products available yet.'}</div>
              ) : (
                products.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-zinc-900/80 p-3 transition hover:-translate-y-0.5 hover:border-[#FF3B30]/40 hover:bg-white/5"
                  >
                    <div className="h-16 w-16 overflow-hidden rounded-2xl bg-zinc-800">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=240&q=80'}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white truncate">{item.name}</p>
                      <p className="text-sm text-zinc-400 truncate">{item.category}</p>
                    </div>
                    <p className="font-semibold text-[#FFD60A]">${item.price.toFixed(2)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <section className="mt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">{t.recentOrders || 'Recent orders'}</h2>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-zinc-400">{orders.length} orders</span>
          </div>
          <div className="mt-4 space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-zinc-950 p-6 text-zinc-400">{t.noOrders}</div>
            ) : orders.map((o) => (
              <div key={o.id} className="rounded-3xl border border-white/10 bg-zinc-950 p-4 transition hover:bg-white/5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-white">{o.userName || `${o.name || t.guest || 'Guest'} ${o.lastName || ''}`}</p>
                    <p className="text-sm text-zinc-400">{o.phone || ''}</p>
                    <p className="text-sm text-zinc-400">{o.address || ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-400">{t.total}</p>
                    <p className="font-semibold text-white">${o.total?.toFixed(2) || '0.00'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      )}
    </div>
  );
}
