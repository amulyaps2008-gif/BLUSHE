import React, { useState } from 'react';
import { Check, Heart, Plus } from 'lucide-react';
import { Product, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const saved = isWishlisted(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col h-full bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#bf2b54]/70 hover:shadow-[0_12px_30px_-14px_rgba(54,10,24,0.28)]">
      {/* Media frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#faf2e2]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="w-full h-full block cursor-pointer focus-visible:outline-none"
        >
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            title={product.name}
            containerClassName="w-full h-full"
            className={`${product.imageClassName ?? 'object-center'} group-hover:scale-[1.05]`}
          />
        </button>

        {/* Quiet single unboxed label */}
        {product.label && (
          <span className="absolute top-3 left-3 bg-[#bf2b54] text-[#f5e9d0] text-[11px] font-medium tracking-[0.06em] uppercase px-2.5 py-1 pointer-events-none">
            {product.label}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
            saved
              ? 'bg-[#f5e9d0] text-[#bf2b54]'
              : 'bg-[#f5e9d0]/90 text-[#360a18] hover:bg-[#f5e9d0] hover:text-[#bf2b54]'
          }`}
        >
          <Heart
            className={`w-[17px] h-[17px] stroke-[1.7] transition-transform duration-200 ${
              saved ? 'fill-[#bf2b54] stroke-[#bf2b54] scale-105' : ''
            }`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[11.5px] text-[#5d2638] tracking-[0.04em] uppercase">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.size}</span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left mt-1.5 cursor-pointer"
        >
          <h3 className="font-serif text-[21px] font-medium leading-[1.22] text-[#360a18] group-hover:text-[#bf2b54] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-[13px] text-[#5d2638] leading-snug">
          {product.shortNote}
        </p>

        {/* Bottom Price + Add to Cart aligned across row */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#e2d1b2]">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#360a18]">
              {formatINR(product.price)}
            </span>
            {product.previousPrice && (
              <span className="text-[13px] text-[#5d2638]/75 line-through">
                {formatINR(product.previousPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-[12.5px] font-medium tracking-[0.02em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#360a18] text-[#f5e9d0]'
                : 'bg-[#bf2b54] text-[#f5e9d0] hover:bg-[#971d3f]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
