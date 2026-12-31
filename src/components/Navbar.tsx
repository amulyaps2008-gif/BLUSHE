import React, { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CategorySlug, Product, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductImage } from './ProductImage';

interface NavbarProps {
  activeCategory: CategorySlug;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategorySlug) => void;
  onSelectProduct: (product: Product) => void;
  matchingProducts: Product[];
}

const NAV_LINKS: Array<{ label: string; href: string; category?: CategorySlug }> = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop', category: 'All' },
  { label: 'Skincare', href: '#shop', category: 'Skincare' },
  { label: 'Makeup', href: '#shop', category: 'Makeup' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectProduct,
  matchingProducts,
}) => {
  const { cartCount, wishlistCount, openCart, openWishlist } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    category?: CategorySlug
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchOpen(false);
    const shopEl = document.querySelector('#shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#f5e9d0]/95 backdrop-blur-md border-[#e2d1b2]'
          : 'bg-[#f5e9d0] border-[#e2d1b2]/70'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Mobile menu trigger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors focus-visible:outline-2"
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-serif text-[26px] sm:text-[28px] font-medium tracking-[0.14em] text-[#bf2b54] whitespace-nowrap shrink-0 leading-none"
        >
          BLUSHE
        </a>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium tracking-[0.02em] text-[#5d2638]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.category)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#bf2b54] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#bf2b54] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Search, Wishlist, Shopping Bag */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label={isSearchOpen ? 'Close search' : 'Search products'}
            aria-expanded={isSearchOpen}
            className="w-10 h-10 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
          >
            {isSearchOpen ? (
              <X className="w-[19px] h-[19px] stroke-[1.5]" />
            ) : (
              <Search className="w-[19px] h-[19px] stroke-[1.5]" />
            )}
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
          >
            <Heart className="w-[19px] h-[19px] stroke-[1.5]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#bf2b54] text-[#f5e9d0] text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative h-10 px-2 sm:pl-2.5 sm:pr-3 flex items-center gap-1.5 text-[#360a18] hover:text-[#bf2b54] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[19px] h-[19px] stroke-[1.5]" />
            <span className="text-[13px] font-medium tabular-nums leading-none" aria-hidden="true">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Panel */}
      {isSearchOpen && (
        <div className="border-t border-[#e2d1b2] bg-[#f5e9d0] animate-fade-in">
          <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-5">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#5d2638] stroke-[1.5] absolute left-0 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search serums, blush, hair oil, body butter…"
                aria-label="Search BLUSHE products"
                className="w-full bg-transparent pl-7 pr-20 py-2.5 text-[15px] text-[#360a18] placeholder:text-[#5d2638]/70 border-b border-[#bf2b54] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-0 text-[12px] font-medium text-[#5d2638] hover:text-[#bf2b54] px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </form>

            {searchQuery.trim().length > 0 && (
              <div className="mt-4">
                {matchingProducts.length === 0 ? (
                  <p className="text-[14px] text-[#5d2638] py-3">
                    No essentials matched “{searchQuery}”. Try searching for serum, blush, or oil.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {matchingProducts.slice(0, 5).map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setIsSearchOpen(false);
                          onSelectProduct(product);
                        }}
                        className="w-full flex items-center gap-4 p-2 rounded hover:bg-[#faf2e2] transition-colors text-left cursor-pointer"
                      >
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          title={product.name}
                          containerClassName="w-12 h-12 rounded-sm shrink-0"
                          className={product.imageClassName}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-[17px] text-[#360a18] leading-tight truncate">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-[#5d2638] mt-0.5">
                            {product.category} · {product.size}
                          </p>
                        </div>
                        <span className="text-[14px] font-medium text-[#360a18] tabular-nums shrink-0">
                          {formatINR(product.price)}
                        </span>
                      </button>
                    ))}
                    {matchingProducts.length > 5 && (
                      <button
                        type="submit"
                        onClick={handleSearchSubmit}
                        className="w-full text-center text-[13px] font-medium text-[#bf2b54] hover:text-[#bf2b54] pt-2 pb-1 cursor-pointer"
                      >
                        View all {matchingProducts.length} results in Shop
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#360a18]/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[82vw] max-w-[320px] h-full bg-[#f5e9d0] border-r border-[#e2d1b2] flex flex-col justify-between p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#e2d1b2]">
                <span className="font-serif text-[24px] tracking-[0.14em] text-[#360a18]">
                  BLUSHE
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 -mr-2 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54]"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#e2d1b2]/60">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.category)}
                    className="py-3.5 font-serif text-[22px] text-[#360a18] hover:text-[#bf2b54] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#e2d1b2]">
              <p className="font-serif italic text-[17px] text-[#5d2638]">
                Your Beauty, Your Ritual.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openCart();
                }}
                className="mt-4 w-full py-3 bg-[#bf2b54] text-[#f5e9d0] text-[13.5px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors cursor-pointer"
              >
                View Bag ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
