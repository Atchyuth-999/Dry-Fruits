import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CustomerReview,
  OrderRecord,
  Product,
  SavedAddress,
  SubscriptionItem,
  UserProfile,
} from '../types/store';
import { storeApi } from '../services/storeApi';
import { PRODUCTS } from '../data/products';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  orders: OrderRecord[];
  reviews: CustomerReview[];
  user: UserProfile;
  addresses: SavedAddress[];
  subscriptions: SubscriptionItem[];
  isCartDrawerOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: Omit<CartItem, 'key'>) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  recordProductView: (productId: string) => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  placeOrder: (order: OrderRecord) => Promise<OrderRecord>;
  addReview: (review: CustomerReview) => Promise<void>;
  signInUser: (name: string, email: string, phone?: string) => void;
  signOutUser: () => void;
  addAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  updateSubscriptionStatus: (id: string, status: SubscriptionItem['status']) => void;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const KEYS = {
  cart: 'golden_orchard_cart_v1',
  wishlist: 'golden_orchard_wishlist_v1',
  recent: 'golden_orchard_recent_v1',
  user: 'golden_orchard_user_v1',
  addresses: 'golden_orchard_addresses_v1',
  subscriptions: 'golden_orchard_subscriptions_v1',
};

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Aarav Mehta',
    phone: '9820000000',
    line1: '14 Lotus Residency, 100 Feet Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
  },
];

const DEFAULT_SUBSCRIPTIONS: SubscriptionItem[] = [
  {
    id: 'sub-101',
    productName: 'Kashmiri Mamra Royal Almonds',
    weight: '500g',
    price: 1188,
    frequency: 'Monthly',
    nextDispatch: '05 January 2027',
    status: 'Active',
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(() => readJson<CartItem[]>(KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readJson<string[]>(KEYS.wishlist, []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => readJson<string[]>(KEYS.recent, []));
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [user, setUser] = useState<UserProfile>(() =>
    readJson<UserProfile>(KEYS.user, {
      name: '',
      email: '',
      phone: '',
      isSignedIn: false,
    })
  );
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    readJson<SavedAddress[]>(KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>(() =>
    readJson<SubscriptionItem[]>(KEYS.subscriptions, DEFAULT_SUBSCRIPTIONS)
  );

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    storeApi.fetchOrders().then(setOrders);
    storeApi.fetchReviews().then(setReviews);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.recent, JSON.stringify(recentlyViewed));
    } catch {
      // ignore
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.user, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.addresses, JSON.stringify(addresses));
    } catch {
      // ignore
    }
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.subscriptions, JSON.stringify(subscriptions));
    } catch {
      // ignore
    }
  }, [subscriptions]);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (item: Omit<CartItem, 'key'>) => {
    const key = `${item.productId}::${item.weight}::${item.isSubscription ? 'sub' : 'once'}::${
      item.customContents ? item.customContents.join(',') : ''
    }`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, quantity: c.quantity + item.quantity } : c));
      }
      return [...prev, { ...item, key }];
    });
    setIsCartDrawerOpen(true);
    showToast(`Added ${item.name} (${item.weight}) to your bag`);
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.key !== key));
      return;
    }
    setCart((prev) => prev.map((c) => (c.key === key ? { ...c, quantity } : c)));
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
    showToast('Removed item from your bag', 'info');
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from your wishlist', 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast('Saved to your wishlist');
      return [productId, ...prev];
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const recordProductView = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const placeOrder = async (order: OrderRecord) => {
    const saved = await storeApi.createOrder(order);
    setOrders((prev) => [saved, ...prev]);
    clearCart();
    showToast(`Order ${saved.id} confirmed`);
    return saved;
  };

  const addReview = async (review: CustomerReview) => {
    const saved = await storeApi.submitReview(review);
    setReviews((prev) => [saved, ...prev]);
    showToast('Thank you! Your review has been published.');
  };

  const signInUser = (name: string, email: string, phone = '') => {
    setUser({ name, email, phone, isSignedIn: true });
    showToast(`Welcome back, ${name}`);
  };

  const signOutUser = () => {
    setUser({ name: '', email: '', phone: '', isSignedIn: false });
    showToast('Signed out of your account', 'info');
  };

  const addAddress = (addr: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) =>
      addr.isDefault ? [newAddr, ...prev.map((a) => ({ ...a, isDefault: false }))] : [...prev, newAddr]
    );
    showToast('Address saved');
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const updateSubscriptionStatus = (id: string, status: SubscriptionItem['status']) => {
    setSubscriptions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    showToast(`Subscription marked as ${status.toLowerCase()}`, 'info');
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), [cart]);

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        recentlyViewed,
        orders,
        reviews,
        user,
        addresses,
        subscriptions,
        isCartDrawerOpen,
        quickViewProduct,
        toasts,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        recordProductView,
        openCartDrawer: () => setIsCartDrawerOpen(true),
        closeCartDrawer: () => setIsCartDrawerOpen(false),
        openQuickView: (p) => setQuickViewProduct(p),
        closeQuickView: () => setQuickViewProduct(null),
        placeOrder,
        addReview,
        signInUser,
        signOutUser,
        addAddress,
        removeAddress,
        setDefaultAddress,
        updateSubscriptionStatus,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
