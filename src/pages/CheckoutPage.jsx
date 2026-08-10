import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { saveOrderToFirebase, sendTelegramAlert } from '../lib/firebase';

export default function CheckoutPage() {
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);
  const addOrder = useStore((state) => state.addOrder);
  const setUser = useStore((state) => state.setUser);
  const user = useStore((state) => state.user);
  const language = useStore((state) => state.language);
  // Initialize form fields from the exact values stored on the logged-in user profile.
  // Use nullish coalescing to avoid introducing generated or hardcoded defaults.
  const [name, setName] = useState(user?.name ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [address, setAddress] = useState(user?.address ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const t = translations[language] || translations.en;
  const setToast = useStore((state) => state.setToast);

  const subtotal = cart.reduce((sum, e) => sum + e.price * e.quantity, 0);
  const deliveryFee = subtotal > 0 ? 4.5 : 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) {
      alert(t.empty || 'Your cart is empty.');
      return;
    }


    // Require form fields to be filled before placing order.
    if (!name || !lastName || !phone || !address) {
      alert(t.registerError || 'Please complete registration first.');
      return;
    }

    // If user is not signed in, save pending checkout and redirect to account (registration/login)
    if (!user) {
      try {
        sessionStorage.setItem('pendingCheckout', JSON.stringify({ name, lastName, address, phone, notes, paymentMethod }));
      } catch (e) {
        console.warn('Could not save pending checkout', e);
      }
      navigate('/account?next=checkout');
      return;
    }

    setIsSubmitting(true);
    // show transient placing toast
    try {
      setToast(t.placing || 'Placing order…');
    } catch (e) {
      // ignore if toast not available for some reason
    }

    // Build order using the exact values from the form (which were prefilled from user profile).
    const order = {
      id: Date.now().toString(),
      userId: user?.id ?? user?.uid ?? null,
      userName: `${(user?.name ?? name)}${(user?.lastName ?? lastName) ? ` ${(user?.lastName ?? lastName)}` : ''}`.trim(),
      name,
      lastName,
      address,
      phone,
      notes,
      paymentMethod,
      items: cart,
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toISOString(),
    };

    try {
      const result = await saveOrderToFirebase(order);
      if (!result.ok && result.mode !== 'demo') {
        console.warn('Order save failed:', result);
      }
      addOrder(order);
      await sendTelegramAlert(`New order from ${name || 'guest'} ${lastName || ''}: ${cart.map((i) => `${i.name} x${i.quantity}`).join(', ')} — Total: $${total.toFixed(2)}`);
      clearCart();
      // success toast
      setToast(t.toastOrder || 'Order placed successfully.');
      navigate('/account');
    } catch (err) {
      console.error(err);
      setToast(t.orderError || 'Error placing order');
      alert(t.orderError || 'Error placing order');
    } finally {
      setIsSubmitting(false);
    }
  };

  // preload pending checkout if present after coming from registration
  React.useEffect(() => {
    try {
      const raw = sessionStorage.getItem('pendingCheckout');
      if (raw) {
        const data = JSON.parse(raw);
        if (data.name) setName(data.name);
        if (data.lastName) setLastName(data.lastName);
        if (data.address) setAddress(data.address);
        if (data.phone) setPhone(data.phone);
        if (data.notes) setNotes(data.notes || '');
        if (data.paymentMethod) setPaymentMethod(data.paymentMethod);
        // optionally clear pendingCheckout here if you prefer
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div className="pb-20">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-white">{t.checkoutTitle || t.checkout}</h1>
        <p className="max-w-2xl text-zinc-400">{t.checkoutDescription}</p>
      </div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-zinc-400">
          {t.empty || 'Your cart is empty. Add a pizza to checkout.'}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 xl:grid-cols-[1.7fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">{t.checkout || 'Checkout'}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{t.deliveryInfo || 'Delivery information'}</h2>
              <p className="mt-2 text-zinc-400">{t.checkoutDescription}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-zinc-300">
                <span className="mb-2 block">{t.fullName || 'Full name'}</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder={t.fullName || 'Full name'}
                  className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                />
              </label>
              <label className="block text-sm font-medium text-zinc-300">
                <span className="mb-2 block">{t.lastName || 'Last name'}</span>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  placeholder={t.lastName || 'Last name'}
                  className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-zinc-300">
              <span className="mb-2 block">{t.address || 'Address'}</span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder={t.address || 'Address'}
                className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-300">
              <span className="mb-2 block">{t.phone || 'Phone'}</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder={t.phone || 'Phone'}
                className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-300">
              <span className="mb-2 block">{t.notes || 'Notes'}</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.notes || 'Notes'}
                className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20 min-h-36 resize-none"
              />
            </label>

            <label className="mt-6 block text-sm font-medium text-zinc-300">
              <span className="mb-2 block">{t.payment || 'Payment method'}</span>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-white outline-none transition focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
              >
                <option value="Cash">naqt</option>
                <option value="Card">cartadan</option>
                <option value="Online">Online</option>
              </select>
            </label>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">{t.orderSummary || 'Order summary'}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{cart.length} {t.items || 'items'}</p>
                </div>
                <span className="rounded-full bg-[#FF3B30]/10 px-3 py-1 text-sm font-semibold text-[#FF3B30]">{paymentMethod}</span>
              </div>

              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 rounded-3xl bg-zinc-950/80 p-4">
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-sm text-zinc-400">x{item.quantity}</p>
                    </div>
                    <p className="font-semibold text-white">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 text-white">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm text-zinc-400">
                  <span>{t.subtotal}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-zinc-400">
                  <span>{t.delivery}</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-4 text-lg font-semibold text-white">
                  <div className="flex items-center justify-between">
                    <span>{t.total}</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-[#FF3B30] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#ff5343] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? t.placing || 'Placing order…'
                : user
                ? t.placeOrder
                : t.registerButton || 'Register'}
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
