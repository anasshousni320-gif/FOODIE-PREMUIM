import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryNav } from './components/CategoryNav';
import { PromoBanner } from './components/PromoBanner';
import { MostOrderedDishes } from './components/MostOrderedDishes';
import { CartDrawer } from './components/CartDrawer';
import { CustomizerModal } from './components/CustomizerModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { FavoritesModal } from './components/FavoritesModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { CATEGORIES, DISHES } from './data/mockData';
import { CartItem, Dish, DishOption, OrderDetails } from './types/food';
import { Currency } from './utils/currency';
import { Check, X, Sparkles } from 'lucide-react';

export default function App() {
  // Currency state (toggleable between ₹ INR and $ USD)
  const [currency, setCurrency] = useState<Currency>('INR');

  const handleToggleCurrency = () => {
    setCurrency((prev) => {
      const next = prev === 'INR' ? 'USD' : 'INR';
      showToast(`Switched currency to ${next === 'INR' ? 'Indian Rupee (₹)' : 'US Dollar ($)'}`);
      return next;
    });
  };

  // Cart state with localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('foodie_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Favorites state with localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('foodie_favorites');
      return saved ? JSON.parse(saved) : ['creamy-alfredo-pasta', 'chocolate-lava-cake'];
    } catch {
      return ['creamy-alfredo-pasta', 'chocolate-lava-cake'];
    }
  });

  // User state
  const [currentUser, setCurrentUser] = useState<string | undefined>(() => {
    try {
      return localStorage.getItem('foodie_user') || 'Anass Housni';
    } catch {
      return 'Anass Housni';
    }
  });

  // Active section & Category filter
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAllDishes, setShowAllDishes] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals / Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingDish, setCustomizingDish] = useState<Dish | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<OrderDetails | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Promo code & discount
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodie_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodie_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // Trigger toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Recalculate promo discount whenever cart or promo changes
  useEffect(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.itemTotal, 0);
    if (promoCode === 'WELCOME50' || promoCode === 'FLAT50') {
      // 50% discount capped at ₹150 for realistic unit economics
      const discount = Math.min(150, Math.round(subtotal * 0.5));
      setDiscountAmount(discount);
    } else {
      setDiscountAmount(0);
    }
  }, [cartItems, promoCode]);

  // Quick Add Dish directly to Cart
  const handleQuickAdd = (dish: Dish) => {
    const existingIndex = cartItems.findIndex(
      (item) =>
        item.dish.id === dish.id &&
        !item.selectedSize &&
        item.selectedExtras.length === 0
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      updated[existingIndex].itemTotal =
        updated[existingIndex].dish.price * updated[existingIndex].quantity;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        cartId: `${dish.id}-${Date.now()}`,
        dish,
        quantity: 1,
        selectedExtras: [],
        itemTotal: dish.price,
      };
      setCartItems([...cartItems, newItem]);
    }

    showToast(`Added "${dish.name}" to your cart!`);
  };

  // Add customized dish from modal
  const handleAddCustomizedDish = (
    dish: Dish,
    quantity: number,
    selectedSize?: DishOption,
    selectedExtras?: DishOption[],
    spiceLevel?: string,
    specialInstructions?: string,
    totalPrice?: number
  ) => {
    const finalExtras = selectedExtras || [];
    const basePrice = dish.price + (selectedSize ? selectedSize.price : 0);
    const extrasTotal = finalExtras.reduce((s, e) => s + e.price, 0);
    const calcUnit = basePrice + extrasTotal;
    const computedTotal = totalPrice || calcUnit * quantity;

    const newItem: CartItem = {
      cartId: `${dish.id}-${Date.now()}`,
      dish,
      quantity,
      selectedSize,
      selectedExtras: finalExtras,
      spiceLevel,
      specialInstructions,
      itemTotal: computedTotal,
    };

    setCartItems([...cartItems, newItem]);
    showToast(`Added ${quantity}x "${dish.name}" to cart!`);
  };

  // Quantity updates in Cart
  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const unitCost = item.itemTotal / item.quantity;
            return {
              ...item,
              quantity: newQty,
              itemTotal: unitCost * newQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
    showToast('Item removed from cart.');
  };

  // Favorite toggles
  const handleToggleFavorite = (dishId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(dishId);
      if (exists) {
        showToast('Removed from favorites.');
        return prev.filter((id) => id !== dishId);
      } else {
        showToast('Saved to your favorites!');
        return [...prev, dishId];
      }
    });
  };

  // Category filter
  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchQuery('');
    // Smooth scroll to menu section
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Navigation click
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'menu') {
      const el = document.getElementById('menu');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'offers') {
      const el = document.getElementById('offers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'restaurants') {
      const el = document.getElementById('menu');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      showToast('Showing curated partner restaurants.');
    }
  };

  // Location search in Hero
  const handleFindFood = (location: string) => {
    showToast(`Exploring gourmet menus delivering to ${location}!`);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Promo application from Banner
  const handleApplyPromoCode = (code: string) => {
    setPromoCode(code);
    showToast(`Code "${code}" applied! 50% discount unlocked.`);
  };

  // Search input in navbar
  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('all');
    setShowAllDishes(true);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    showToast(`Searching for "${query}"...`);
  };

  // Filter dishes based on Category, Search query, and ShowAll toggle
  const filteredDishes = DISHES.filter((dish) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        dish.name.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        dish.restaurant.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (selectedCategory !== 'all') {
      // Map category ID to dish properties
      const catLower = selectedCategory.toLowerCase();
      const matchesCategory =
        dish.category.toLowerCase().includes(catLower) ||
        dish.name.toLowerCase().includes(catLower);
      if (!matchesCategory) return false;
    }

    // If no search and category is 'all', only show popular 4 unless showAllDishes is true
    if (!searchQuery && selectedCategory === 'all' && !showAllDishes) {
      return dish.isPopular;
    }

    return true;
  });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.itemTotal, 0);
  const deliveryFee = subtotal >= 499 || cartItems.length === 0 ? 0 : 40;
  const taxes = Math.round(subtotal * 0.05);
  const total = Math.max(0, subtotal - discountAmount + deliveryFee + taxes);

  const favoriteDishes = DISHES.filter((d) => favorites.includes(d.id));
  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F8F8EF] text-[#171A16] font-['Plus_Jakarta_Sans',sans-serif] flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#102B18] text-white text-xs sm:text-sm font-semibold shadow-2xl border border-[#C6F45B]/30 animate-in slide-in-from-bottom-5 duration-200">
          <div className="w-5 h-5 rounded-full bg-[#C6F45B] text-[#102B18] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 stroke-3" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-white/50 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* SECTION A — Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onSearchSubmit={handleSearchSubmit}
        userName={currentUser}
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
      />

      <main className="flex-1">
        {/* SECTION B — Main Hero */}
        <Hero
          onFindFood={handleFindFood}
          onExploreDishes={() => handleNavigate('menu')}
        />

        {/* SECTION C — Food Category Navigation */}
        <CategoryNav
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* SECTION D — Promotional Banner */}
        <div id="offers">
          <PromoBanner
            onOrderNow={() => handleNavigate('menu')}
            onApplyPromoCode={handleApplyPromoCode}
          />
        </div>

        {/* SECTION E — Most Ordered Dishes */}
        <MostOrderedDishes
          dishes={filteredDishes}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onQuickAdd={handleQuickAdd}
          onOpenCustomizer={(dish) => setCustomizingDish(dish)}
          showAll={showAllDishes}
          onToggleShowAll={() => setShowAllDishes(!showAllDishes)}
          selectedCategoryName={activeCategoryObj ? activeCategoryObj.name : undefined}
          onClearCategoryFilter={() => {
            setSelectedCategory('all');
            setSearchQuery('');
          }}
          currency={currency}
        />
      </main>

      {/* SECTION F — Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Slide-over Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        promoCode={promoCode}
        onApplyPromoCode={handleApplyPromoCode}
        discountAmount={discountAmount}
        currency={currency}
      />

      <CustomizerModal
        dish={customizingDish}
        onClose={() => setCustomizingDish(null)}
        onAddToCart={handleAddCustomizedDish}
        currency={currency}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        discount={discountAmount}
        deliveryFee={deliveryFee}
        tax={taxes}
        total={total}
        onOrderPlaced={(order) => {
          setCurrentOrder(order);
          setCartItems([]);
          showToast(`Order #${order.orderId} placed successfully!`);
        }}
        currency={currency}
      />

      <OrderTrackingModal
        order={currentOrder}
        onClose={() => setCurrentOrder(null)}
        onOrderAgain={() => {
          setCurrentOrder(null);
          handleNavigate('menu');
        }}
        currency={currency}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favoriteDishes={favoriteDishes}
        onRemoveFavorite={handleToggleFavorite}
        onAddToCart={(dish) => {
          handleQuickAdd(dish);
          setIsFavoritesOpen(false);
        }}
        currency={currency}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(name) => {
          setCurrentUser(name);
          try {
            localStorage.setItem('foodie_user', name);
          } catch (e) {
            console.error(e);
          }
          showToast(`Signed in as ${name}!`);
        }}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(undefined);
          try {
            localStorage.removeItem('foodie_user');
          } catch (e) {
            console.error(e);
          }
          showToast('Signed out of FOODIE.');
        }}
      />
    </div>
  );
}
