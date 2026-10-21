import React, { useState } from 'react';
import { MapPin, Instagram, Twitter, Facebook, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 1000);
  };

  return (
    <footer className="bg-[#102B18] text-white rounded-t-[2.5rem] lg:rounded-t-[3rem] mt-16 pt-16 pb-12 px-6 sm:px-10 lg:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Bio (Spans 2 on desktop) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white shadow-sm">
                <MapPin className="w-5 h-5 fill-white stroke-[#D97706]" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-['Outfit',sans-serif]">
                FOODIE
              </span>
            </div>

            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Delivering mouth-watering goodness straight from your favorite local kitchens right to your door with love and speed.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#social"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Opening FOODIE Instagram profile @foodie.eats');
                }}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C6F45B] hover:text-[#102B18] text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#social"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Opening FOODIE Twitter @FoodieDelivery');
                }}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C6F45B] hover:text-[#102B18] text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#social"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Opening FOODIE Facebook Page');
                }}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C6F45B] hover:text-[#102B18] text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: COMPANY */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">
              COMPANY
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60 font-medium">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Careers at FOODIE: We are hiring frontend & mobile engineers in Bangalore!')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Partner With Us: Register your restaurant on FOODIE to reach 100,000+ hungry eaters!')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Partner with Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('FOODIE Culinary Blog: Fresh stories from master chefs & local street eats.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: SUPPORT */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">
              SUPPORT
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60 font-medium">
              <li>
                <button
                  onClick={() => alert('FOODIE Help Center: 24/7 Live chat support available on support@foodie.com')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Safety Guidelines: 100% contactless delivery and strict kitchen hygiene audits.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Safety Guidelines
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Terms of Service: Standard consumer e-commerce terms apply.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Privacy Policy: We protect your location data and payment details.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: STAY HUNGRY (Newsletter) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">
              STAY HUNGRY
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Get weekly coupons and curated meal suggestions directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center bg-black/40 border border-white/15 rounded-xl p-1 focus-within:border-[#C6F45B] transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent px-3 py-1.5 text-xs text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#193D25] hover:bg-[#C6F45B] hover:text-[#102B18] text-white text-xs font-bold transition-all shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </div>

              {subscribed && (
                <p className="flex items-center gap-1.5 text-[11px] text-[#C6F45B] font-medium animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Welcome aboard! Check your inbox for ₹100 off.
                </p>
              )}
              {error && (
                <p className="text-[11px] text-rose-400 font-medium">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 FOODIE Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Crafted with passion for good food</span>
            <span>·</span>
            <span>Fast & Contactless Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
