import React, { useState } from 'react';
import { X, Plus, Minus, Check, Star, Clock } from 'lucide-react';
import { Dish, DishOption } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface CustomizerModalProps {
  dish: Dish | null;
  onClose: () => void;
  onAddToCart: (
    dish: Dish,
    quantity: number,
    selectedSize?: DishOption,
    selectedExtras?: DishOption[],
    spiceLevel?: string,
    specialInstructions?: string,
    totalPrice?: number
  ) => void;
  currency: Currency;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  dish,
  onClose,
  onAddToCart,
  currency,
}) => {
  if (!dish) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<DishOption | undefined>(
    dish.options?.sizes?.[0]
  );
  const [selectedExtras, setSelectedExtras] = useState<DishOption[]>([]);
  const [selectedSpice, setSelectedSpice] = useState<string | undefined>(
    dish.options?.spiceLevels?.[0]
  );
  const [notes, setNotes] = useState('');

  // Calculate live item price
  const basePrice = dish.price;
  const sizeCost = selectedSize ? selectedSize.price : 0;
  const extrasCost = selectedExtras.reduce((sum, item) => sum + item.price, 0);
  const unitPrice = basePrice + sizeCost + extrasCost;
  const grandTotal = unitPrice * quantity;

  const toggleExtra = (extra: DishOption) => {
    if (selectedExtras.some((item) => item.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter((item) => item.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const handleConfirm = () => {
    onAddToCart(
      dish,
      quantity,
      selectedSize,
      selectedExtras,
      selectedSpice,
      notes,
      grandTotal
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header Photo */}
        <div className="relative h-48 sm:h-56 w-full bg-gray-100 shrink-0">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
            <div>
              <span className="text-xs font-semibold text-[#C6F45B] uppercase tracking-wider">
                {dish.restaurant}
              </span>
              <h2 className="text-2xl font-black text-white">{dish.name}</h2>
            </div>
          </div>
        </div>

        {/* Scrollable Content Options */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Description & Rating */}
          <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-1.5 font-semibold text-amber-500">
              <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
              <span>{dish.rating}</span>
              <span className="text-gray-400 font-normal">({dish.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{dish.prepTime} prep time</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {dish.description}
          </p>

          {/* Size Choice */}
          {dish.options?.sizes && dish.options.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-800">
                Choose Size / Portion
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {dish.options.sizes.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      selectedSize?.id === size.id
                        ? 'border-[#102B18] bg-[#102B18]/5 text-[#102B18] font-bold'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <span>{size.name}</span>
                    <span className="font-mono tabular-nums">
                      {size.price === 0 ? 'Included' : `+${formatPrice(size.price, currency)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spice Level */}
          {dish.options?.spiceLevels && dish.options.spiceLevels.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-800">
                Spice Level Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {dish.options.spiceLevels.map((spice) => (
                  <button
                    key={spice}
                    type="button"
                    onClick={() => setSelectedSpice(spice)}
                    className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                      selectedSpice === spice
                        ? 'bg-[#102B18] text-[#C6F45B] border-[#102B18]'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {spice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons / Extras */}
          {dish.options?.extras && dish.options.extras.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-800">
                Add-ons & Extras
              </label>
              <div className="space-y-2">
                {dish.options.extras.map((extra) => {
                  const isChecked = selectedExtras.some((item) => item.id === extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                        isChecked
                          ? 'border-[#102B18] bg-[#102B18]/5 text-[#102B18]'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded-md flex items-center justify-center border ${
                            isChecked
                              ? 'bg-[#102B18] border-[#102B18] text-[#C6F45B]'
                              : 'border-gray-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-3" />}
                        </div>
                        <span className="font-medium">{extra.name}</span>
                      </div>
                      <span className="font-mono font-semibold">+{formatPrice(extra.price, currency)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Cooking Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-800">
              Special Cooking Instructions (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Less oil, extra napkins, contact-free packaging"
              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#102B18]"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-4 shrink-0">
          {/* Quantity Stepper */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-xs font-extrabold text-gray-900 font-mono">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleConfirm}
            className="flex-1 flex items-center justify-between px-6 py-3 rounded-full bg-[#193D25] hover:bg-[#102B18] text-white text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <span>Add to Cart</span>
            <span className="text-[#C6F45B] font-mono tabular-nums">
              {formatPrice(grandTotal, currency)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
