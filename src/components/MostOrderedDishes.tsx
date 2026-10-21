import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Dish } from '../types/food';
import { DishCard } from './DishCard';
import { Currency } from '../utils/currency';

interface MostOrderedDishesProps {
  dishes: Dish[];
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
  onQuickAdd: (dish: Dish) => void;
  onOpenCustomizer: (dish: Dish) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  selectedCategoryName?: string;
  onClearCategoryFilter?: () => void;
  currency: Currency;
}

export const MostOrderedDishes: React.FC<MostOrderedDishesProps> = ({
  dishes,
  favorites,
  onToggleFavorite,
  onQuickAdd,
  onOpenCustomizer,
  showAll,
  onToggleShowAll,
  selectedCategoryName,
  onClearCategoryFilter,
  currency,
}) => {
  return (
    <section id="menu" className="px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header matching screenshot */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-widest text-[#193D25] uppercase">
                POPULAR
              </span>
              {selectedCategoryName && selectedCategoryName !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#102B18]/10 text-xs font-semibold text-[#102B18]">
                  Filtered: {selectedCategoryName}
                  {onClearCategoryFilter && (
                    <button
                      onClick={onClearCategoryFilter}
                      className="ml-1 text-gray-500 hover:text-black font-bold"
                    >
                      ×
                    </button>
                  )}
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#171A16] font-['Outfit',sans-serif]">
              Most Ordered Dishes
            </h2>
          </div>

          {/* View All link with arrow */}
          <button
            onClick={onToggleShowAll}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#102B18] hover:text-[#193D25] group transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>{showAll ? 'Show Popular Only' : 'View All'}</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4-Column Grid on Desktop, 2 on Tablet, 1 on Mobile */}
        {dishes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No dishes found in this category.</p>
            {onClearCategoryFilter && (
              <button
                onClick={onClearCategoryFilter}
                className="mt-3 text-sm font-bold text-[#102B18] underline cursor-pointer"
              >
                View all dishes
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {dishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isFavorite={favorites.includes(dish.id)}
                onToggleFavorite={onToggleFavorite}
                onQuickAdd={onQuickAdd}
                onOpenCustomizer={onOpenCustomizer}
                currency={currency}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
