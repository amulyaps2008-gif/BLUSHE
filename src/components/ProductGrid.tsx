import React from 'react';
import { X } from 'lucide-react';
import { CategorySlug, Product } from '../data/products';
import { ProductCard } from './ProductCard';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ProductGridProps {
  id?: string;
  eyebrow: string;
  heading: string;
  subheading?: string;
  products: Product[];
  onQuickView: (product: Product) => void;
  showFilters?: boolean;
  activeCategory?: CategorySlug;
  onSelectCategory?: (category: CategorySlug) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
  sortBy?: SortOption;
  onSortChange?: (sort: SortOption) => void;
  horizontalOnMobile?: boolean;
}

const FILTER_CATEGORIES: CategorySlug[] = ['All', 'Skincare', 'Makeup', 'Haircare', 'Bodycare'];

export const ProductGrid: React.FC<ProductGridProps> = ({
  id,
  eyebrow,
  heading,
  subheading,
  products,
  onQuickView,
  showFilters = false,
  activeCategory = 'All',
  onSelectCategory,
  searchQuery = '',
  onClearSearch,
  sortBy = 'featured',
  onSortChange,
  horizontalOnMobile = false,
}) => {
  return (
    <section
      id={id}
      className="py-16 sm:py-20 lg:py-24 border-b border-[#c6586e] bg-[#da6c81]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div>
            <p className="text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#360a18] mb-2">
              {eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium leading-[1.12] text-[#360a18]">
              {heading}
            </h2>
            {subheading && (
              <p className="mt-2.5 text-[15px] text-[#360a18]/90 max-w-[54ch]">
                {subheading}
              </p>
            )}
          </div>

          {/* Sort dropdown & result count when filters enabled */}
          {showFilters && (
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-[13px] font-medium text-[#360a18] tabular-nums whitespace-nowrap">
                {products.length} {products.length === 1 ? 'essential' : 'essentials'}
              </span>
              {onSortChange && (
                <label className="flex items-center gap-2 text-[13px] text-[#360a18]">
                  <span className="sr-only">Sort products</span>
                  <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value as SortOption)}
                    className="bg-[#f5e9d0] border border-[#e2d1b2] px-3.5 py-2 text-[13px] font-medium text-[#360a18] focus:border-[#bf2b54] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </label>
              )}
            </div>
          )}
        </div>

        {/* Category Filter Tabs & Active Search Chip */}
        {showFilters && onSelectCategory && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#360a18]/20">
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`px-4 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#bf2b54] text-[#f5e9d0]'
                        : 'bg-[#f5e9d0] text-[#360a18] hover:bg-[#faf2e2] hover:text-[#bf2b54]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {searchQuery.trim().length > 0 && onClearSearch && (
              <div className="flex items-center gap-2 text-[13px] text-[#360a18]">
                <span>Showing results for “{searchQuery.trim()}”</span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear search query"
                  className="inline-flex items-center gap-1 text-[#360a18] hover:text-[#f5e9d0] font-semibold underline underline-offset-4 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
            )}
          </div>
        )}

        {/* Product Listing */}
        {products.length === 0 ? (
          <div className="py-16 text-center border border-[#e2d1b2] bg-[#f5e9d0] rounded-sm px-6">
            <h3 className="font-serif text-[26px] text-[#360a18]">
              No essentials found
            </h3>
            <p className="mt-2 text-[14.5px] text-[#5d2638] max-w-[44ch] mx-auto">
              Try adjusting your search phrase or selecting another beauty category to explore our full collection.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              {onClearSearch && searchQuery && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="px-5 py-2.5 bg-[#bf2b54] text-[#f5e9d0] text-[13px] font-medium hover:bg-[#971d3f] transition-colors cursor-pointer"
                >
                  Clear Search
                </button>
              )}
              {onSelectCategory && activeCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  className="px-5 py-2.5 border border-[#bf2b54]/50 text-[#360a18] text-[13px] font-medium hover:border-[#bf2b54] transition-colors cursor-pointer"
                >
                  Show All Categories
                </button>
              )}
            </div>
          </div>
        ) : horizontalOnMobile ? (
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
            {products.map((product) => (
              <div
                key={product.id}
                className="w-[78vw] max-w-[300px] sm:w-[46vw] md:w-auto shrink-0 snap-start"
              >
                <ProductCard product={product} onQuickView={onQuickView} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
