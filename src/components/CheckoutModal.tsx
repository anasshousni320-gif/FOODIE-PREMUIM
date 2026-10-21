import React, { useState } from 'react';
import { X, MapPin, Phone, User, CreditCard, Banknote, Smartphone, CheckCircle, Shield } from 'lucide-react';
import { CartItem, OrderDetails } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  onOrderPlaced: (order: OrderDetails) => void;
  currency: Currency;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  deliveryFee,
  tax,
  total,
  onOrderPlaced,
  currency,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState('Anass Housni');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('Flat 402, Green Glen Layout, Bellandur, Bangalore');
  const [notes, setNotes] = useState('Ring bell and leave at doorstep please');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newOrder: OrderDetails = {
      orderId: `FD-${Math.floor(1000 + Math.random() * 9000)}`,
      items,
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      customerName: name,
      phone,
      address,
      deliveryNotes: notes,
      paymentMethod,
      status: 'confirmed',
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      estimatedDeliveryMinutes: 24,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onOrderPlaced(newOrder);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#F8F8EF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#102B18] text-[#C6F45B] flex items-center justify-center font-bold text-xs">
              FD
            </div>
            <div>
              <h2 className="text-lg font-black text-[#171A16] font-['Outfit',sans-serif]">
                Checkout & Delivery
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Confirm your address and payment
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Customer Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#102B18]" />
              <span>Contact Information</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                />
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#102B18]" />
              <span>Delivery Address</span>
            </h3>
            <div>
              <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                Street Address, Flat / House No.
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18] resize-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                Delivery Instructions (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Leave with security, call upon arrival"
                className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#102B18]" />
              <span>Select Payment Method</span>
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'upi'
                    ? 'border-[#102B18] bg-[#102B18]/5 text-[#102B18] font-bold shadow-xs'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <Smartphone className="w-5 h-5 text-purple-600" />
                <span className="text-xs">UPI / GPay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'card'
                    ? 'border-[#102B18] bg-[#102B18]/5 text-[#102B18] font-bold shadow-xs'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <CreditCard className="w-5 h-5 text-blue-600" />
                <span className="text-xs">Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  paymentMethod === 'cod'
                    ? 'border-[#102B18] bg-[#102B18]/5 text-[#102B18] font-bold shadow-xs'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <Banknote className="w-5 h-5 text-emerald-600" />
                <span className="text-xs">Cash on Delivery</span>
              </button>
            </div>
          </div>

          {/* Quick Summary */}
          <div className="bg-gray-50 rounded-2xl p-3.5 text-xs text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Items ({items.length})</span>
              <span className="font-mono">{formatPrice(subtotal, currency)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount</span>
                <span className="font-mono">-{formatPrice(discount, currency)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Partner Fee</span>
              <span className="font-mono">
                {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee, currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span className="font-mono">{formatPrice(tax, currency)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-gray-900 text-sm">
              <span>Total Payable</span>
              <span className="font-mono text-[#102B18]">{formatPrice(total, currency)}</span>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-sm font-extrabold shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Placing your order...</span>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Place Order • {formatPrice(total, currency)}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
