import React, { useEffect } from 'react';
import { Heart, Plus, Star, X } from 'lucide-react';
import { Product, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const saved = isWishlisted(product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-[#360a18]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-[860px] max-h-[90vh] overflow-y-auto bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm grid grid-cols-1 md:grid-cols-12 animate-slide-up shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#f5e9d0]/90 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[1.75]" />
        </button>

        {/* Image side */}
        <div className="md:col-span-6 bg-[#faf2e2]">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            title={product.name}
            containerClassName="w-full h-full aspect-[4/3] md:aspect-auto md:min-h-[420px]"
            className={product.imageClassName}
          />
        </div>

        {/* Details side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
          <div className="flex items-center gap-2 text-[12px] tracking-[0.06em] uppercase text-[#5d2638]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.size}</span>
            {product.label && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#bf2b54]">{product.label}</span>
              </>
            )}
          </div>

          <h2 className="mt-2 font-serif text-[30px] sm:text-[32px] font-medium leading-[1.12] text-[#360a18]">
            {product.name}
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1.5 tabular-nums">
              <span className="text-[20px] font-semibold text-[#360a18]">
                {formatINR(product.price)}
              </span>
              {product.previousPrice && (
                <span className="text-[15px] text-[#5d2638]/80 line-through">
                  {formatINR(product.previousPrice)}
                </span>
              )}
            </div>
            <span className="text-[#e2d1b2]" aria-hidden="true">|</span>
            <div className="flex items-center gap-1 text-[13px] text-[#5d2638] tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#bf2b54] stroke-[#bf2b54]" aria-hidden="true" />
              <span className="font-medium text-[#360a18]">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          <p className="mt-5 text-[14.5px] leading-[1.7] text-[#5d2638]">
            {product.description}
          </p>

          <div className="mt-5 pt-4 border-t border-[#e2d1b2]">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#360a18] mb-1.5">
              Key Botanicals &amp; Actives
            </p>
            <p className="text-[13.5px] text-[#5d2638] leading-relaxed">
              {product.keyIngredients.join(' · ')}
            </p>
          </div>

          <div className="mt-4">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#360a18] mb-1">
              How to Use
            </p>
            <p className="text-[13.5px] text-[#5d2638] leading-relaxed">
              {product.howToUse}
            </p>
          </div>

          <div className="mt-auto pt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                addToCart(product.id, true);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 bg-[#bf2b54] text-[#f5e9d0] text-[13.5px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-12 h-12 border border-[#e2d1b2] flex items-center justify-center text-[#360a18] hover:border-[#bf2b54] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-[18px] h-[18px] stroke-[1.6] ${
                  saved ? 'fill-[#bf2b54] stroke-[#bf2b54]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
