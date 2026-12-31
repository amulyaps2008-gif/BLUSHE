import React, { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import { ProductImage } from './ProductImage';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    closeWishlist,
    wishlistProducts,
    toggleWishlist,
    addToCart,
  } = useCart();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWishlist();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
    >
      <div
        className="fixed inset-0 bg-[#360a18]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={closeWishlist}
      />

      <div className="relative z-10 w-full max-w-[410px] h-full bg-[#f5e9d0] border-l border-[#e2d1b2] flex flex-col animate-slide-in-right shadow-2xl">
        <div className="px-6 py-5 border-b border-[#e2d1b2] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-[26px] font-medium text-[#360a18] leading-none">
              Saved Wishlist
            </h2>
            <p className="text-[12.5px] text-[#5d2638] mt-1 tabular-nums">
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'essential' : 'essentials'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <Heart className="w-9 h-9 text-[#bf2b54] stroke-[1.25] mb-4" aria-hidden="true" />
              <h3 className="font-serif text-[26px] font-medium text-[#360a18]">
                No saved items yet
              </h3>
              <p className="mt-2 text-[14px] text-[#5d2638] max-w-[30ch]">
                Tap the heart icon on any product to keep your favourite rituals close at hand.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeWishlist();
                  const el = document.querySelector('#shop');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-7 px-7 py-3 bg-[#bf2b54] text-[#f5e9d0] text-[13px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#e2d1b2]">
              {wishlistProducts.map((product) => (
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
                      <div>
                        <h3 className="font-serif text-[19px] font-medium text-[#360a18] leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-[12.5px] font-medium text-[#360a18] mt-0.5 tabular-nums">
                          {formatINR(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="p-1 text-[#5d2638] hover:text-[#bf2b54] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id, true)}
                      className="mt-3 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#bf2b54] text-[#f5e9d0] text-[12px] font-medium tracking-[0.03em] hover:bg-[#971d3f] transition-colors w-fit cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                      Move to Bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
