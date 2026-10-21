import React, { useState } from 'react';
import { MapPin, Search, ShoppingBag, Heart, Menu as MenuIcon, X, User } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenAuth: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onSearchSubmit: (query: string) => void;
  userName?: string;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  favoritesCount,
  onOpenFavorites,
  onOpenAuth,
  activeSection,
  onNavigate,
  onSearchSubmit,
  userName,
  currency,
  onToggleCurrency,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'restaurants', label: 'Restaurants' },
    { id: 'offers', label: 'Offers' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery);
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8EF]/95 backdrop-blur-md border-b border-[#171A16]/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo matching screenshot */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            aria-label="FOODIE Home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white shadow-sm shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 fill-white stroke-[#D97706]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-[#171A16] font-['Outfit',sans-serif]">
                FOODIE
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#171A16]/80">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative py-1 transition-colors hover:text-[#171A16] ${
                  isActive ? 'text-[#102B18] font-bold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#C6F45B] rounded-full shadow-[0_0_8px_rgba(198,244,91,0.6)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons & Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Switcher */}
          <button
            onClick={onToggleCurrency}
            className="px-2.5 py-1 rounded-full bg-white hover:bg-gray-100 border border-[#171A16]/10 text-[11px] font-bold text-[#102B18] shadow-2xs transition-colors flex items-center gap-1 cursor-pointer"
            title="Toggle Currency (₹ INR / $ USD)"
          >
            <span className={currency === 'INR' ? 'text-[#102B18] font-black' : 'text-gray-400'}>₹</span>
            <span className="text-gray-300">/</span>
            <span className={currency === 'USD' ? 'text-[#102B18] font-black' : 'text-gray-400'}>$</span>
          </button>

          {/* Quick Search Toggle */}
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  placeholder="Search dishes, cuisine..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-48 sm:w-64 pl-9 pr-8 py-2 text-xs rounded-full bg-white border border-[#171A16]/15 focus:outline-none focus:border-[#102B18] shadow-sm text-[#171A16]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#171A16]/80 hover:text-[#171A16] hover:bg-black/5 transition-colors"
                aria-label="Search dishes"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Favorites Button */}
          <button
            onClick={onOpenFavorites}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#171A16]/80 hover:text-[#171A16] hover:bg-black/5 transition-colors"
            aria-label="Saved favorites"
          >
            <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#171A16]/80 hover:text-[#171A16] hover:bg-black/5 transition-colors"
            aria-label={`Cart with ${cartCount} items`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 bg-[#102B18] text-[#C6F45B] rounded-full text-[10px] font-extrabold flex items-center justify-center border-2 border-[#F8F8EF]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Sign In / Profile button */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-black/5 border border-[#171A16]/10 text-xs font-bold text-[#171A16] shadow-xs hover:shadow transition-all whitespace-nowrap"
          >
            <User className="w-3.5 h-3.5 text-gray-600" />
            <span>{userName ? userName : 'Sign In'}</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#171A16] hover:bg-black/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 py-5 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#102B18] text-[#C6F45B]'
                    : 'text-gray-800 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
