import React from 'react';
import { X, Heart, Plus, Trash2 } from 'lucide-react';
import { Dish } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favoriteDishes: Dish[];
  onRemoveFavorite: (dishId: string) => void;
  onAddToCart: (dish: Dish) => void;
  currency: Currency;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favoriteDishes,
  onRemoveFavorite,
  onAddToCart,
  currency,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#F8F8EF]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
              <Heart className="w-4 h-4 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#171A16] font-['Outfit',sans-serif]">
                Saved Favorites
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                {favoriteDishes.length} {favoriteDishes.length === 1 ? 'dish' : 'dishes'} saved
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {favoriteDishes.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-300 flex items-center justify-center mx-auto">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-bold text-gray-800">No favorites saved yet</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Tap the heart icon on any dish card to save it here for fast ordering.
              </p>
            </div>
          ) : (
            favoriteDishes.map((dish) => (
              <div
                key={dish.id}
                className="p-3 rounded-2xl border border-gray-100 bg-[#F9F9F8] flex items-center justify-between gap-3 hover:border-gray-200 transition-colors"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 pr-2">
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {dish.name}
                  </h4>
                  <p className="text-[11px] text-gray-500">{dish.restaurant}</p>
                  <p className="text-xs font-black text-[#171A16] font-mono mt-0.5">
                    {formatPrice(dish.price, currency)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onRemoveFavorite(dish.id)}
                    className="p-2 text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
                    aria-label="Remove favorite"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onAddToCart(dish);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
