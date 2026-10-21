import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Clock, ChefHat, Bike, Home, Phone, MessageSquare, RotateCcw } from 'lucide-react';
import { OrderDetails } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface OrderTrackingModalProps {
  order: OrderDetails | null;
  onClose: () => void;
  onOrderAgain: () => void;
  currency: Currency;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  order,
  onClose,
  onOrderAgain,
  currency,
}) => {
  if (!order) return null;

  // Simulate stage progress: 0 = confirmed, 1 = preparing, 2 = on the way, 3 = delivered
  const [stageIndex, setStageIndex] = useState(1);
  const [eta, setEta] = useState(order.estimatedDeliveryMinutes);

  useEffect(() => {
    // Automatically progress stages for a delightful interactive live demo
    const timer1 = setTimeout(() => {
      setStageIndex(2);
      setEta(14);
    }, 6000);

    const timer2 = setTimeout(() => {
      setStageIndex(3);
      setEta(0);
    }, 14000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const stages = [
    {
      title: 'Order Confirmed',
      desc: 'Restaurant accepted your order',
      icon: CheckCircle2,
    },
    {
      title: 'Kitchen Preparing',
      desc: 'Chef is crafting your fresh meal',
      icon: ChefHat,
    },
    {
      title: 'Out for Delivery',
      desc: 'Delivery hero is heading your way',
      icon: Bike,
    },
    {
      title: 'Delivered',
      desc: 'Handed over at your doorstep',
      icon: Home,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Header Card */}
        <div className="bg-[#102B18] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Close tracking"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C6F45B]">
              LIVE TRACKING • ORDER {order.orderId}
            </span>
            <h2 className="text-2xl font-black font-['Outfit',sans-serif]">
              {stageIndex === 3 ? 'Delivered!' : `Arriving in ~${eta} mins`}
            </h2>
            <p className="text-xs text-white/70">
              {stageIndex === 3
                ? 'Your meal has been safely delivered. Bon Appétit!'
                : 'Your fresh meal is being prepared with top culinary standards.'}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Animated Stepper */}
          <div className="relative pl-6 space-y-7 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
            {stages.map((stg, idx) => {
              const isCompleted = idx < stageIndex;
              const isCurrent = idx === stageIndex;
              const isPending = idx > stageIndex;
              const Icon = stg.icon;

              return (
                <div key={stg.title} className="relative flex items-start gap-4">
                  {/* Step Dot / Icon */}
                  <div
                    className={`absolute -left-6 w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors ${
                      isCompleted
                        ? 'bg-[#193D25] text-[#C6F45B] ring-4 ring-emerald-50'
                        : isCurrent
                        ? 'bg-[#102B18] text-[#C6F45B] ring-4 ring-[#C6F45B]/30 animate-pulse'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  {/* Step Text */}
                  <div className="flex-1">
                    <h4
                      className={`text-sm font-bold leading-tight ${
                        isCurrent
                          ? 'text-[#102B18]'
                          : isCompleted
                          ? 'text-gray-900'
                          : 'text-gray-400'
                      }`}
                    >
                      {stg.title}
                      {isCurrent && (
                        <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#102B18] text-[#C6F45B]">
                          In Progress
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">{stg.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Delivery Hero Card */}
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Delivery partner"
                className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <div>
                <p className="text-xs font-bold text-gray-900">Rajesh Kumar</p>
                <p className="text-[11px] text-gray-500">Delivery Hero • ★ 4.9 (1.2K)</p>
                <span className="inline-block mt-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                  Vaccinated & Masked
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Calling delivery partner Rajesh Kumar at +91 98765-43210...')}
                className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-xs cursor-pointer"
                aria-label="Call driver"
              >
                <Phone className="w-4 h-4 text-[#102B18]" />
              </button>
              <button
                onClick={() => alert('Opening live chat with delivery partner...')}
                className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-xs cursor-pointer"
                aria-label="Message driver"
              >
                <MessageSquare className="w-4 h-4 text-[#102B18]" />
              </button>
            </div>
          </div>

          {/* Ordered Items Preview */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Items Ordered
            </h4>
            <div className="space-y-1.5 text-xs text-gray-600">
              {order.items.map((it) => (
                <div key={it.cartId} className="flex justify-between py-1 border-b border-gray-100">
                  <span className="font-medium">
                    {it.quantity}x {it.dish.name}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-gray-800">
                    {formatPrice(it.itemTotal, currency)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-1 font-bold text-gray-900">
                <span>Total Paid ({order.paymentMethod.toUpperCase()})</span>
                <span className="font-mono text-[#102B18]">{formatPrice(order.total, currency)}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl">
            <p className="font-bold text-gray-700 mb-0.5">Delivering to:</p>
            <p>{order.address}</p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
          <button
            onClick={onOrderAgain}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-xs font-extrabold shadow-md transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Order Something Else</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-full bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
