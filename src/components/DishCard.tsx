import React from 'react';
import { Star, Clock, Plus, Heart } from 'lucide-react';
import { Dish } from '../types/food';
import { Currency, formatPrice } from '../utils/currency';

interface DishCardProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: (dishId: string) => void;
  onQuickAdd: (dish: Dish) => void;
  onOpenCustomizer: (dish: Dish) => void;
  currency: Currency;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  isFavorite,
  onToggleFavorite,
  onQuickAdd,
  onOpenCustomizer,
  currency,
}) => {
  return (
    <div className="group bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border border-[#171A16]/8 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-gray-100 mb-3.5">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dish.id);
          }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-xs flex items-center justify-center text-gray-700 shadow-sm transition-all hover:scale-110 active:scale-95 cursor-pointer z-10"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite
                ? 'fill-rose-500 text-rose-500'
                : 'text-gray-600 hover:text-rose-500'
            }`}
          />
        </button>

        {/* Category Pill / Tag if available */}
        {dish.badge && (
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
            {dish.badge}
          </div>
        )}
      </div>

      {/* Dish Details */}
      <div className="space-y-1.5 flex-1">
        {/* Dish Name */}
        <h3
          onClick={() => onOpenCustomizer(dish)}
          className="text-base sm:text-lg font-bold text-[#171A16] group-hover:text-[#102B18] transition-colors line-clamp-1 cursor-pointer"
        >
          {dish.name}
        </h3>

        {/* Restaurant & Prep Time */}
        <div className="flex items-center gap-1.5 text-xs text-[#777B72] font-medium">
          <span className="truncate">{dish.restaurant}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 shrink-0">
            <Clock className="w-3 h-3 text-gray-400" />
            {dish.prepTime}
          </span>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-amber-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            <span>{dish.rating}</span>
          </div>
          <span className="text-[#777B72]">({dish.reviewCount})</span>
        </div>
      </div>

      {/* Price & Add to Cart Row */}
      <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-baseline gap-1">
          <span className="text-xl sm:text-2xl font-black text-[#171A16] font-mono tabular-nums">
            {formatPrice(dish.price, currency)}
          </span>
        </div>

        <button
          onClick={() => {
            if (dish.options?.sizes || dish.options?.extras) {
              onOpenCustomizer(dish);
            } else {
              onQuickAdd(dish);
            }
          }}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#193D25] hover:bg-[#102B18] text-white flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-108 active:scale-95 cursor-pointer group-hover:bg-[#102B18]"
          aria-label={`Add ${dish.name} to cart`}
        >
          <Plus className="w-5 h-5 text-[#C6F45B]" />
        </button>
      </div>
    </div>
  );
};
