# FOODIE — Gourmet Food Delivery Web Application

An artisanal, high-fidelity food ordering experience built from the provided design mockups. Features a rich hero showcase, cuisine category carousel, special 50% discount promotional banner, dynamic dishes grid, customizable item options modal, slide-over cart drawer, streamlined checkout, and animated live order tracking timeline formatted in US Dollars ($).

## User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural and UX choices have been confirmed and incorporated into this blueprint:

- **Confirmed Decision 1 (Scope)**: Full end-to-end ordering workflow with active cart drawer, dish customization modal (spice levels, crusts/bases, add-ons), address input, frictionless checkout, and simulated order lifecycle.
- **Confirmed Decision 2 (Pricing & Currency)**: Pricing formatted in US Dollar (`$`) with realistic artisanal restaurant pricing (e.g. `$12.99`, `$14.50`, `$18.00`, `$8.50`).
- **Confirmed Decision 3 (Order Tracking)**: Interactive, animated post-checkout order status timeline tracking 4 clear stages: *Order Confirmed*, *Kitchen Preparing*, *Driver Out for Delivery*, and *Delivered*.
- **Visual Accuracy**: Faithful replication of the design mockup’s organic dark-green ambiance, high-impact `"GOOD FOOD"` typography, floating feature badges, and clean card hierarchy.

---

## 1. Overview & Core Concept

- **What It Does**: A digital storefront and ordering hub for gourmet local dining. Customers can discover popular dishes, filter by cuisine category, search menu items or delivery locations, configure dishes with custom toppings and sides, manage a persistent shopping cart with live subtotal/tax/delivery math, and follow real-time order delivery progress.
- **Target Audience / Persona**: Food lovers, busy professionals, and home diners looking for swift, premium culinary delivery with transparent ratings, preparation times, and appetizing photography.
- **Key Value**: Delivers the visual charm of the provided design mockup paired with tangible, working e-commerce functionality—zero mock dead ends or broken links.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Discovery & Exploration**:
   - Header provides quick brand presence (`FOODIE`), navigation links, dynamic search bar trigger, and cart badge with live item count.
   - Hero banner delivers strong visual impact with bold `"GOOD FOOD"` typography, location search input (`"Enter your delivery location"`), and value badges (*Fast Delivery*, *Fresh Ingredients*, *Wide Variety*).
   - Cuisine carousel lets users seamlessly filter the menu by category (*Biryani*, *Pizza*, *Burgers*, *Indian*, *Chinese*, *Desserts*, *Salads*, *Beverages*) or browse all.

2. **Dish Customization & Cart Addition**:
   - Users browse the "Most Ordered Dishes" grid featuring dish photo, restaurant name, prep time, star rating, review count, and price.
   - Clicking quick-add `(+)` or the card opens an interactive **Dish Customizer Modal**:
     - Portion size / base selection
     - Add-on toppings & special dietary instructions
     - Quantity counter
     - Instant price adjustment
   - Items added fly smoothly into the **Slide-Over Cart Drawer** with clear feedback.

3. **Cart Management & Checkout**:
   - Slide-over cart drawer with quantity adjustments, item removal, promo code application (e.g. `WELCOME50` auto-applied from the 50% OFF banner), delivery fee breakdown, and total computation.
   - One-click checkout modal capturing delivery details (Full Name, Phone, Street Address, Delivery Notes) and simulated payment selection (Card, Apple Pay, Cash on Delivery).

4. **Live Order Tracking**:
   - Animated visual timeline displaying order code (e.g. `#FD-8421`), estimated arrival countdown (e.g. `24 mins`), interactive stage progression bar, delivery driver details, and contact button.

### Visual Identity & Theme

- **Aesthetic Direction**: Fresh, artisanal culinary editorial. Deep forest greens paired with clean stone neutrals, warm wooden undertones, and vibrant food accents.
- **Color Palette & Tokens**:
  - `Neutral Canvas (60%)`: Pure clean whites `#FFFFFF` and crisp warm stone `#F9F9F8` for readable, spacious card backgrounds.
  - `Structural Surfaces & Hero (30%)`: Deep organic slate-green `#0C1E14` and `#142B1E` for hero banner, promotional callouts, and dark footer.
  - `Accent Budget (10%)`: Lush botanical emerald `#22C55E` / `#16A34A` for primary CTA buttons, badges, and quick-add indicators, plus warm golden amber `#F59E0B` for star ratings.
- **Typography & Scale**:
  - Display Font: `Plus Jakarta Sans` / `Outfit` bold and heavy for hero titles (`GOOD FOOD`) and section headlines.
  - Body Font: `DM Sans` / `Plus Jakarta Sans` regular and medium for crisp, readable UI labels, descriptions, and restaurant tags.
  - Numeric Font: Tabular numerals (`tabular-nums font-mono`) for prices, delivery times, and ratings.
- **Component Styling & Layout**:
  - Desktop-optimized 1440px canvas baseline with responsive padding and graceful tablet/mobile adaptations.
  - Single-elevation card depth with smooth hover micro-lift (`translate-y-[-2px]`) and hairline borders.
  - Unboxed metadata with typographic separators (`Biryani Central · 30 mins`).

---

## 3. Key Product Decisions & Trade-Offs

- **Client-Side State with LocalStorage Sync**:
  - *Chosen Approach*: React custom state hook synchronized with `localStorage` for the cart, favorite items, and ongoing order status.
  - *Why*: Immediate instant responsiveness, zero latency, no external database latency, and user carts survive page reloads.
- **Curated High-Res Culinary Photography**:
  - *Chosen Approach*: Curate crisp, authentic food assets for each category and popular dish matching the design mockups (artisan wood-fired pizza, truffle pasta, gourmet brioche burger, saffron dum biryani, molten lava cake, salmon avocado bowl).
  - *Why*: Eliminates broken external links and ensures the visual appetite appeal shown in the mockups.
- **Modal vs Inline Customization**:
  - *Chosen Approach*: Clean slide-up/centered modal for dish customizations rather than crowding the dish cards.
  - *Why*: Keeps the product grid uncluttered while offering rich customization options (sauces, sides, spice level).

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                             │
│       (Global Cart Context, Favorites, Active Modal)        │
└──────┬──────────────────────┬────────────────────────┬──────┘
       │                      │                        │
┌──────▼────────┐     ┌───────▼────────┐      ┌────────▼────────┐
│    Navbar     │     │   HeroBanner   │      │ CategorySlider  │
│ - Brand Logo  │     │ - Bold Title   │      │ - 8 Categories  │
│ - Nav Links   │     │ - Location Bar │      │ - Active Filter │
│ - Cart Button │     │ - Value Badges │      │ - Carousel Nav  │
└───────────────┘     └────────────────┘      └─────────────────┘
       │                      │                        │
┌──────▼────────┐     ┌───────▼────────┐      ┌────────▼────────┐
│  PromoBanner  │     │ PopularDishes  │      │     Footer      │
│ - 50% Off CTA │     │ - 4+ Dish Grid │      │ - Brand & Bio   │
│ - Apply Promo │     │ - Add / Fav    │      │ - Newsletter    │
│ - Quick Order │     │ - Details      │      │ - Quick Links   │
└───────────────┘     └───────┬────────┘      └─────────────────┘
                              │
               ┌──────────────┴──────────────┐
               │                             │
       ┌───────▼────────┐            ┌───────▼────────┐
       │ CustomizerModal│            │   CartDrawer   │
       │ - Size / Spices│            │ - Item List    │
       │ - Add-on Items │            │ - Promo Code   │
       │ - Dynamic Sum  │            │ - Checkout CTA │
       └────────────────┘            └───────┬────────┘
                                             │
                                     ┌───────▼────────┐
                                     │ CheckoutModal  │
                                     │ - Address Form │
                                     │ - Payment Type │
                                     └───────┬────────┘
                                             │
                                     ┌───────▼────────┐
                                     │ OrderTracking  │
                                     │ - Live Stages  │
                                     │ - ETA Timer    │
                                     │ - Driver Info  │
                                     └────────────────┘
```

### Data Model & State

- **`DishItem`**:
  `{ id, name, category, restaurant, deliveryTime, rating, reviewCount, price, image, description, isPopular, options: { sizes, extras, spiceLevels } }`
- **`CartItem`**:
  `{ cartItemId, dishId, name, price, quantity, selectedSize, selectedExtras, specialNotes, image }`
- **`Order`**:
  `{ orderId, items, subtotal, discount, deliveryFee, tax, total, customer, address, status, createdAt, estimatedDeliveryMinutes }`
- **`ActiveView / ModalState`**:
  Controls drawer visibility (`isCartOpen`), modal popups (`customizingDish`, `isCheckingOut`), and active tracking state (`currentOrder`).

### Interactive Component & State Mapping

- **Quick Add & Customizer**: Clicking (+) checks if the item has options; either adds directly or opens the customizer modal.
- **Promo Code Engine**: Clicking "Order Now" on the 50% OFF banner copies/auto-applies `WELCOME50` with real price deduction.
- **Favorites Store**: Heart toggles toggle bookmark state with micro-animation.
- **Real-Time Order Stepper**: Simulates realistic dispatch timeline with auto-advancing statuses and interactive cancel/reorder controls.
