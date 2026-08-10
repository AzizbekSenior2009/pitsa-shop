import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function OrderTrackingPage() {
  const language = useStore((state) => state.language);
  const user = useStore((state) => state.user);
  const allOrders = useStore((state) => state.orders);
  const t = translations[language] || translations.en;
  const { id } = useParams();
  const navigate = useNavigate();

  const order = useMemo(() => {
    return allOrders.find((order) => order.id === id);
  }, [allOrders, id]);

  if (!order) {
    return (
      <div className="pb-20">
        <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-12 text-center">
          <p className="text-lg text-zinc-400 mb-4">{t.orderNotFound || 'Order not found'}</p>
          <button
            onClick={() => navigate('/orders')}
            className="inline-block rounded-full bg-orange-500 px-6 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
          >
            {t.backToOrders || 'Back to Orders'}
          </button>
        </div>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt);
  const orderStatus = order.status || 'pending';
  const statusSteps = [
    { key: 'pending', label: t.orderPending || 'Pending' },
    { key: 'confirmed', label: t.orderConfirmed || 'Confirmed' },
    { key: 'preparing', label: t.orderPreparing || 'Preparing' },
    { key: 'on_the_way', label: t.orderOnTheWay || 'On the way' },
    { key: 'delivered', label: t.orderDelivered || 'Delivered' },
  ];

  const currentStepIndex = statusSteps.findIndex((s) => s.key === orderStatus);

  return (
    <div className="pb-20">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <button
            onClick={() => navigate('/orders')}
            className="mb-4 text-orange-500 hover:text-orange-600 flex items-center gap-2 transition-colors"
          >
            ← {t.backToOrders || 'Back to Orders'}
          </button>
          <h1 className="text-3xl font-semibold text-white">{t.trackOrder || 'Track Order'}</h1>
          <p className="text-zinc-400 mt-2">{t.orderId || 'Order ID'}: {order.id}</p>
        </div>

        {/* Status Tracker */}
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-8">
          <h2 className="text-lg font-semibold text-white mb-6">{t.orderStatus || 'Order Status'}</h2>
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step.key} className="flex items-start gap-4">
                  <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                    isCompleted ? 'bg-orange-500 text-white' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {isCompleted ? '✓' : index + 1}
                  </div>
                  <div className="flex-grow">
                    <p className={`font-medium ${isCompleted ? 'text-white' : 'text-zinc-400'}`}>
                      {step.label}
                    </p>
                    {isCurrent && orderStatus !== 'delivered' && (
                      <p className="text-sm text-orange-500 mt-1">{t.currentStatus || 'Current status'}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-8">
          <h2 className="text-lg font-semibold text-white mb-6">{t.orderDetails || 'Order Details'}</h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-zinc-400">{t.orderedBy || 'Ordered by'}:</span>
              <span className="text-white">{order.userName || `${order.name} ${order.lastName}`}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-zinc-400">{t.orderDate || 'Order Date'}:</span>
              <span className="text-white">{orderDate.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-zinc-400">{t.deliveryAddress || 'Delivery Address'}:</span>
              <span className="text-white text-right max-w-sm">{order.address || 'Not specified'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-zinc-400">{t.phone || 'Phone'}:</span>
              <span className="text-white">{order.phone || 'Not specified'}</span>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-8">
          <h2 className="text-lg font-semibold text-white mb-6">{t.items || 'Items'}</h2>
          <div className="space-y-4">
            {order.items && order.items.length > 0 ? (
              <>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0">
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-sm text-zinc-400">x{item.quantity}</p>
                    </div>
                    <p className="text-white font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="mt-6 pt-4 border-t border-orange-500/30 flex justify-between">
                  <span className="text-white font-semibold">{t.total || 'Total'}:</span>
                  <span className="text-orange-500 font-bold text-lg">${order.total?.toFixed(2) || '0.00'}</span>
                </div>
              </>
            ) : (
              <p className="text-zinc-400">{t.noItems || 'No items'}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={() => navigate('/menu')}
            className="flex-1 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
          >
            {t.continueShopping || 'Continue Shopping'}
          </button>
          <button
            onClick={() => navigate('/orders')}
            className="flex-1 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
          >
            {t.backToOrders || 'Back to Orders'}
          </button>
        </div>
      </div>
    </div>
  );
}
