export interface DishOption {
  id: string;
  name: string;
  price: number;
}

export interface Dish {
  id: string;
  name: string;
  category: string;
  restaurant: string;
  prepTime: string;
  rating: number;
  reviewCount: string;
  price: number;
  image: string;
  description: string;
  isPopular?: boolean;
  badge?: string;
  options?: {
    sizes?: DishOption[];
    extras?: DishOption[];
    spiceLevels?: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export interface CartItem {
  cartId: string;
  dish: Dish;
  quantity: number;
  selectedSize?: DishOption;
  selectedExtras: DishOption[];
  spiceLevel?: string;
  specialInstructions?: string;
  itemTotal: number;
}

export interface OrderDetails {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  promoCode?: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryNotes?: string;
  paymentMethod: 'cod' | 'card' | 'upi';
  status: 'confirmed' | 'preparing' | 'on_the_way' | 'delivered';
  placedAt: string;
  estimatedDeliveryMinutes: number;
}
