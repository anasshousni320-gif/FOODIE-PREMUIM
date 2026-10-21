import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 260;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-[#F8F8EF]">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex items-center">
          {/* Scroll Left Button */}
          <button
            onClick={() => scroll('left')}
            className="hidden sm:flex absolute -left-3 z-10 w-9 h-9 rounded-full bg-white border border-[#171A16]/10 shadow-sm items-center justify-center text-[#171A16] hover:bg-gray-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          {/* Categories Strip */}
          <div
            ref={scrollRef}
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 overflow-x-auto scrollbar-none py-2 px-2 w-full justify-start md:justify-center scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* "All" button or Category items */}
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
                  className="flex flex-col items-center gap-2 group shrink-0 focus:outline-none cursor-pointer"
                >
                  <div
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden transition-all duration-300 p-0.5 ${
                      isSelected
                        ? 'ring-3 ring-[#102B18] ring-offset-2 ring-offset-[#F8F8EF] scale-105 shadow-md'
                        : 'group-hover:scale-105 group-hover:shadow-sm ring-1 ring-black/5'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80';
                      }}
                    />
                    {isSelected && (
                      <div className="absolute inset-0 bg-[#102B18]/15 rounded-full" />
                    )}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'text-[#102B18] font-bold'
                        : 'text-[#171A16]/80 group-hover:text-[#171A16]'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => scroll('right')}
            className="hidden sm:flex absolute -right-3 z-10 w-9 h-9 rounded-full bg-white border border-[#171A16]/10 shadow-sm items-center justify-center text-[#171A16] hover:bg-gray-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
};
