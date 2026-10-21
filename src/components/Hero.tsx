import React, { useState } from 'react';
import { MapPin, ArrowRight, Sparkles, Clock, Utensils, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onFindFood: (location: string) => void;
  onExploreDishes: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onFindFood, onExploreDishes }) => {
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [locationSaved, setLocationSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryLocation.trim()) {
      setDeliveryLocation('Indiranagar 100ft Rd, Bangalore');
      onFindFood('Indiranagar 100ft Rd, Bangalore');
    } else {
      onFindFood(deliveryLocation);
    }
    setLocationSaved(true);
    setTimeout(() => setLocationSaved(false), 3000);
  };

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-4 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Hero Container */}
        <div className="relative min-h-[560px] lg:min-h-[620px] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden bg-[#102B18] text-white shadow-2xl">
          {/* Background Food Photography */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1800&q=85"
              alt="Fresh grilled chicken salad with avocado and vegetables"
              className="w-full h-full object-cover object-right lg:object-center transform scale-105 transition-transform duration-1000"
              onError={(e) => {
                // High-fidelity fallback if primary link encounters network issues
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1800&q=85';
              }}
            />
            {/* Dark Scrim Gradients matching screenshot */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D2314] via-[#0D2314]/90 to-transparent lg:w-[65%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D2314] via-[#0D2314]/50 to-transparent" />
          </div>

          {/* Floating Food Highlight Badges over Photography */}
          {/* Badge 1: Health Food Circular Emblem */}
          <div className="absolute top-8 right-8 sm:top-12 sm:right-14 hidden sm:flex flex-col items-center justify-center w-28 h-28 rounded-full border border-white/20 bg-black/40 backdrop-blur-md shadow-xl transform rotate-[-8deg] hover:rotate-0 transition-transform">
            <span className="text-[10px] font-semibold tracking-wider text-[#C6F45B] uppercase">★ 100% Organic</span>
            <span className="text-xl font-black font-serif italic text-white tracking-wide">Health</span>
            <span className="text-sm font-bold text-[#C6F45B] -mt-1 font-serif">Food</span>
            <span className="text-[9px] text-white/70">Tasty • Fresh</span>
          </div>

          {/* Badge 2: 500+ Delicious Dishes Floating Card */}
          <div className="absolute top-44 right-6 sm:right-16 hidden md:flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 shadow-xl hover:scale-105 transition-all">
            <div className="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=100&q=80"
                alt="Burger avatar"
                className="w-8 h-8 rounded-full border-2 border-[#102B18] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=100&q=80"
                alt="Pizza avatar"
                className="w-8 h-8 rounded-full border-2 border-[#102B18] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=100&q=80"
                alt="Biryani avatar"
                className="w-8 h-8 rounded-full border-2 border-[#102B18] object-cover"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-extrabold text-white leading-tight">500+</span>
              <span className="text-[11px] font-medium text-white/70 leading-tight">Delicious Dishes</span>
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-16 max-w-2xl flex flex-col justify-between min-h-[560px] lg:min-h-[620px]">
            <div className="space-y-4 sm:space-y-6 pt-4">
              {/* Eyebrow Label */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 text-[11px] font-bold tracking-widest text-[#C6F45B] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C6F45B] animate-pulse" />
                GOOD FOOD • BRIGHTER DAYS
              </div>

              {/* Supporting Headline Above/Beside */}
              <p className="text-sm sm:text-base font-semibold text-white/80 tracking-wide">
                Delivered to Your Doorstep
              </p>

              {/* Massive Headline: GOOD FOOD */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] font-['Outfit',sans-serif] uppercase">
                <span className="text-white block">GOOD</span>
                <span className="text-[#C6F45B] inline-flex items-center gap-3">
                  FOOD
                  {/* Fresh botanical leaf icon */}
                  <span className="inline-block transform rotate-12 text-[#C6F45B] text-3xl sm:text-5xl">
                    🌿
                  </span>
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="text-sm sm:text-base text-white/80 max-w-lg leading-relaxed">
                Fresh ingredients, delicious meals and your favorite restaurants — all delivered fresh to your door.
              </p>

              {/* Delivery Search Bar */}
              <form onSubmit={handleSubmit} className="pt-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white p-1.5 sm:p-2 rounded-2xl sm:rounded-full shadow-2xl border border-white/20 max-w-xl transition-all focus-within:ring-2 focus-within:ring-[#C6F45B]">
                  <div className="flex items-center gap-3 px-3 py-2 sm:py-0 flex-1">
                    <MapPin className="w-5 h-5 text-[#193D25] shrink-0" />
                    <input
                      type="text"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="Enter your delivery location"
                      className="w-full text-xs sm:text-sm font-medium text-[#171A16] placeholder:text-gray-400 focus:outline-none bg-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl sm:rounded-full bg-[#193D25] hover:bg-[#102B18] text-[#C6F45B] text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Find Food</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {locationSaved && (
                  <p className="flex items-center gap-1.5 text-xs text-[#C6F45B] mt-2 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Showing fastest delivering kitchens near you!
                  </p>
                )}
              </form>
            </div>

            {/* Hero Feature Indicators (3 Benefits at bottom) */}
            <div className="pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#C6F45B] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">Fast Delivery</p>
                  <p className="text-[11px] text-white/60 leading-tight">Delivered to your door</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#C6F45B] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">Fresh Ingredients</p>
                  <p className="text-[11px] text-white/60 leading-tight">Quality in every bite</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#C6F45B] shrink-0">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">Wide Variety</p>
                  <p className="text-[11px] text-white/60 leading-tight">Something for every taste</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
