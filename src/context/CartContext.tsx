import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface CartContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  toast: ToastMessage | null;
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  cartItemsWithProduct: Array<{ product: Product; quantity: number }>;
  wishlistProducts: Product[];
  addToCart: (productId: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  showToast: (text: string) => void;
}

const CART_STORAGE_KEY = 'blushe_cart_v1';
const WISHLIST_STORAGE_KEY = 'blushe_wishlist_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = readStorage<CartItem[]>(CART_STORAGE_KEY, []);
    // Validate against current catalog ids so stale entries never break subtotal
    return Array.isArray(stored)
      ? stored.filter(
          (item) =>
            item &&
            typeof item.productId === 'string' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0 &&
            PRODUCTS.some((p) => p.id === item.productId)
        )
      : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = readStorage<string[]>(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(stored)
      ? stored.filter((id) => PRODUCTS.some((p) => p.id === id))
      : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const addToCart = useCallback(
    (productId: string, openDrawer = false) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { productId, quantity: 1 }];
      });

      if (openDrawer) {
        setIsWishlistOpen(false);
        setIsCartOpen(true);
      } else {
        showToast(`Added ${product.name} to your bag`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed ${product.name} from bag`);
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartItemsWithProduct = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((entry): entry is { product: Product; quantity: number } => entry !== null);
  }, [cart]);

  const wishlistProducts = useMemo(() => {
    return wishlist
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [wishlist]);

  const cartCount = useMemo(
    () => cartItemsWithProduct.reduce((sum, item) => sum + item.quantity, 0),
    [cartItemsWithProduct]
  );

  const cartSubtotal = useMemo(
    () => cartItemsWithProduct.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItemsWithProduct]
  );

  const openCart = useCallback(() => {
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openWishlist = useCallback(() => {
    setIsCartOpen(false);
    setIsWishlistOpen(true);
  }, []);

  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      wishlist,
      isCartOpen,
      isWishlistOpen,
      toast,
      cartCount,
      cartSubtotal,
      wishlistCount: wishlistProducts.length,
      cartItemsWithProduct,
      wishlistProducts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      openCart,
      closeCart,
      openWishlist,
      closeWishlist,
      showToast,
    }),
    [
      cart,
      wishlist,
      isCartOpen,
      isWishlistOpen,
      toast,
      cartCount,
      cartSubtotal,
      wishlistProducts,
      cartItemsWithProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      openCart,
      closeCart,
      openWishlist,
      closeWishlist,
      showToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
