import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import { ProductImage } from './ProductImage';

const FREE_SHIPPING_THRESHOLD = 1999;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cartItemsWithProduct,
    cartSubtotal,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isCartOpen) {
      setDemoOrderPlaced(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleDemoCheckout = () => {
    setDemoOrderPlaced(true);
    clearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#360a18]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-[430px] h-full bg-[#f5e9d0] border-l border-[#e2d1b2] flex flex-col animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#e2d1b2] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-[26px] font-medium text-[#360a18] leading-none">
              Your Bag
            </h2>
            <p className="text-[12.5px] text-[#5d2638] mt-1 tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cartItemsWithProduct.length > 0 && !demoOrderPlaced && (
          <div className="px-6 py-3.5 bg-[#faf2e2] border-b border-[#e2d1b2]">
            <p className="text-[12.5px] text-[#360a18]">
              {remainingForFreeShipping === 0 ? (
                'Complimentary shipping unlocked for your order.'
              ) : (
                <>
                  Add <span className="font-semibold tabular-nums">{formatINR(remainingForFreeShipping)}</span> more for complimentary shipping.
                </>
              )}
            </p>
            <div className="mt-2 h-[3px] w-full bg-[#e2d1b2] overflow-hidden">
              <div
                className="h-full bg-[#bf2b54] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {demoOrderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <CheckCircle2 className="w-10 h-10 text-[#bf2b54] stroke-[1.5] mb-4" aria-hidden="true" />
              <h3 className="font-serif text-[28px] font-medium text-[#360a18]">
                Thank You for Exploring BLUSHE
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5d2638] max-w-[34ch]">
                This is a static frontend showcase — no real payment was processed and your demo bag has been cleared.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-8 px-7 py-3 bg-[#bf2b54] text-[#f5e9d0] text-[13px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : cartItemsWithProduct.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <ShoppingBag className="w-9 h-9 text-[#bf2b54] stroke-[1.25] mb-4" aria-hidden="true" />
              <h3 className="font-serif text-[26px] font-medium text-[#360a18]">
                Your bag is empty
              </h3>
              <p className="mt-2 text-[14px] text-[#5d2638] max-w-[30ch]">
                Discover gentle serums, velvet tints, and calming body rituals crafted for daily glow.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  const el = document.querySelector('#shop');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-7 px-7 py-3 bg-[#bf2b54] text-[#f5e9d0] text-[13px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#e2d1b2]">
              {cartItemsWithProduct.map(({ product, quantity }) => (
                <li key={product.id} className="py-5 first:pt-1 flex gap-4">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    title={product.name}
                    containerClassName="w-20 h-20 rounded-sm border border-[#e2d1b2] shrink-0"
                    className={product.imageClassName}
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-[19px] font-medium text-[#360a18] leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-[12px] text-[#5d2638] mt-0.5">
                          {product.category} · {product.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="p-1 text-[#5d2638] hover:text-[#bf2b54] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center border border-[#e2d1b2] bg-[#f5e9d0]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#360a18] hover:bg-[#faf2e2] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5 stroke-[1.5]" />
                        </button>
                        <span
                          className="w-8 text-center text-[13px] font-medium text-[#360a18] tabular-nums"
                          aria-live="polite"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#360a18] hover:bg-[#faf2e2] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
                        </button>
                      </div>

                      <span className="text-[14.5px] font-semibold text-[#360a18] tabular-nums">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {cartItemsWithProduct.length > 0 && !demoOrderPlaced && (
          <div className="px-6 py-5 border-t border-[#e2d1b2] bg-[#faf2e2]/40">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-[#5d2638]">Subtotal</span>
              <span className="font-semibold text-[18px] text-[#360a18] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] text-[#5d2638]">
              Demo storefront · No real payment is collected or processed.
            </p>
            <button
              type="button"
              onClick={handleDemoCheckout}
              className="mt-4 w-full py-3.5 bg-[#bf2b54] text-[#f5e9d0] text-[13.5px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors duration-200 cursor-pointer"
            >
              Complete Demo Order
            </button>
            <button
              type="button"
              onClick={closeCart}
              className="mt-2.5 w-full py-2 text-[12.5px] font-medium text-[#5d2638] hover:text-[#bf2b54] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
