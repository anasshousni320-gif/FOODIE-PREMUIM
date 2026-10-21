import React, { useState } from 'react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';

interface PromoBannerProps {
  onOrderNow: () => void;
  onApplyPromoCode: (code: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  onOrderNow,
  onApplyPromoCode,
}) => {
  const [applied, setApplied] = useState(false);

  const handleClick = () => {
    onApplyPromoCode('WELCOME50');
    setApplied(true);
    setTimeout(() => {
      onOrderNow();
    }, 400);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden bg-[#102B18] text-white shadow-xl min-h-[280px] sm:min-h-[320px] flex items-center">
          {/* Background Pizza Photography */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=85"
              alt="Artisan pizza with molten stretchy mozzarella cheese and fresh basil"
              className="w-full h-full object-cover object-center sm:object-right transform hover:scale-102 transition-transform duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1600&q=85';
              }}
            />
            {/* Dark gradient overlay matching screenshot */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C1E14] via-[#0C1E14]/85 to-transparent sm:w-[65%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1E14]/80 via-transparent to-transparent sm:hidden" />
          </div>

          {/* Promotional Content */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-3 sm:space-y-4">
            {/* Small uppercase label */}
            <div className="flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#C6F45B]" />
              <span className="text-[11px] sm:text-xs font-black tracking-widest text-white/90 uppercase">
                SPECIAL OFFER
              </span>
            </div>

            {/* Large headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none font-['Outfit',sans-serif] text-white">
              Flat <span className="text-[#C6F45B]">50% OFF</span>
            </h2>

            {/* Supporting text */}
            <p className="text-base sm:text-lg font-medium text-white/85">
              On Your First Order
            </p>

            {/* White rounded button */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={handleClick}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-gray-100 text-[#102B18] text-sm font-extrabold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                {applied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>50% OFF Applied!</span>
                  </>
                ) : (
                  <>
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <span className="text-xs text-white/70 font-mono tracking-wider hidden sm:inline-block">
                Code: <span className="text-[#C6F45B] font-bold">WELCOME50</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
