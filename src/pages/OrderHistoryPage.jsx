import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function OrderHistoryPage() {
  const language = useStore((state) => state.language);
  const user = useStore((state) => state.user);
  const allOrders = useStore((state) => state.orders);
  const t = translations[language] || translations.en;
  const navigate = useNavigate();

  const orders = useMemo(() => {
    if (!user) return [];
    return allOrders.filter((order) => order.userId === user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [allOrders, user]);

  return (
    <div className="pb-20">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-white">{t.orderHistory || 'Order History'}</h1>
        <p className="text-zinc-400">{t.orderHistoryDescription || 'Review your past pizza orders and re-order your favorites.'}</p>
      </div>
      {orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-zinc-400">{t.noOrders || 'You have no past orders yet.'}</div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                  <div>
                    <p className="text-lg font-semibold text-white">{order.userName || `${order.name} ${order.lastName}`}</p>
                    <p className="text-sm text-zinc-400">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-400">{t.total || 'Total'}</p>
                    <p className="text-xl font-semibold text-white">${order.total?.toFixed(2) || '0.00'}</p>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => navigate(`/track/${order.id}`)}
                    className="flex-1 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                  >
                    ⏱ {t.trackOrder || 'Track Order'}
                  </button>
                  <button
                    onClick={() => navigate('/menu')}
                    className="flex-1 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                  >
                    ↻ {t.reorder || 'Reorder'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
