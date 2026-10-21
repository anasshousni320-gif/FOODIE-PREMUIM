import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Tag, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onProceedToCheckout: () => void;
  promoCode: string;
  onApplyPromoCode: (code: string) => void;
  discountAmount: number;
  currency: Currency;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  promoCode,
  onApplyPromoCode,
  discountAmount,
  currency,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);
  const freeDeliveryThreshold = 499;
  const deliveryFee = subtotal >= freeDeliveryThreshold || items.length === 0 ? 0 : 40;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee + taxes);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const clean = promoInput.trim().toUpperCase();
    if (clean === 'WELCOME50' || clean === 'FLAT50') {
      onApplyPromoCode(clean);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon. Try "WELCOME50" for 50% OFF!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#F8F8EF]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#102B18] text-[#C6F45B] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#171A16] font-['Outfit',sans-serif]">
                  Your Cart
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  {items.length} {items.length === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="p-5 overflow-y-auto space-y-4 flex-1">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto text-gray-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-800">Your basket is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Explore our most ordered dishes and treat yourself to a delicious meal today!
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102B18] text-[#C6F45B] text-xs font-bold hover:bg-[#193D25] transition-colors cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                {/* Free Delivery Bar */}
                <div className="bg-[#102B18]/5 border border-[#102B18]/15 rounded-2xl p-3 text-xs">
                  {subtotal >= freeDeliveryThreshold ? (
                    <p className="font-bold text-[#102B18] flex items-center gap-1.5">
                      🎉 Congratulations! You unlocked <span className="underline">FREE Delivery</span>!
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex justify-between font-semibold text-gray-700">
                        <span>Free Delivery Progress</span>
                        <span>{formatPrice(freeDeliveryThreshold - subtotal, currency)} more needed</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#102B18] h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="p-3.5 rounded-2xl border border-gray-100 bg-[#F9F9F8] flex gap-3 items-center justify-between hover:border-gray-200 transition-colors"
                    >
                      <img
                        src={item.dish.image}
                        alt={item.dish.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                          {item.dish.name}
                        </h4>
                        <div className="text-[11px] text-gray-500 space-y-0.5">
                          {item.selectedSize && <div>Size: {item.selectedSize.name}</div>}
                          {item.spiceLevel && <div>Spice: {item.spiceLevel}</div>}
                          {item.selectedExtras.length > 0 && (
                            <div className="truncate">
                              Extras: {item.selectedExtras.map((e) => e.name).join(', ')}
                            </div>
                          )}
                        </div>
                        <div className="text-xs font-black text-[#171A16] font-mono mt-1">
                          {formatPrice(item.itemTotal, currency)}
                        </div>
                      </div>

                      {/* Stepper + Remove */}
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          onClick={() => onRemoveItem(item.cartId)}
                          className="text-gray-400 hover:text-rose-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-1.5 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, -1)}
                            className="w-5 h-5 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-4 text-center text-xs font-bold font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, 1)}
                            className="w-5 h-5 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon Code Section */}
                <form onSubmit={handleApplyPromo} className="pt-2">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError('');
                        }}
                        placeholder="Promo code (e.g. WELCOME50)"
                        className="w-full pl-8 pr-3 py-2 text-xs uppercase font-mono border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoCode && (
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                      ✓ Promo code &apos;{promoCode}&apos; applied (-{formatPrice(discountAmount, currency)})
                    </p>
                  )}
                  {promoError && (
                    <p className="text-[11px] text-rose-500 font-medium mt-1">
                      {promoError}
                    </p>
                  )}
                </form>

                {/* Bill Details */}
                <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Item Subtotal</span>
                    <span className="font-mono tabular-nums font-semibold text-gray-800">
                      {formatPrice(subtotal, currency)}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Discount (WELCOME50)</span>
                      <span className="font-mono tabular-nums">-{formatPrice(discountAmount, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Partner Fee</span>
                    <span className="font-mono tabular-nums">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-bold uppercase">Free</span>
                      ) : (
                        formatPrice(deliveryFee, currency)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST & Restaurant Charges</span>
                    <span className="font-mono tabular-nums">{formatPrice(taxes, currency)}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout CTA */}
          {items.length > 0 && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 font-medium">To Pay</span>
                  <div className="text-2xl font-black text-[#171A16] font-mono tabular-nums">
                    {formatPrice(grandTotal, currency)}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium bg-gray-50 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Safe & Contactless</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-sm font-extrabold shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
