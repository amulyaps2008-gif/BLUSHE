import React, { useMemo, useState } from 'react';
import { CategorySlug, PRODUCTS, Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { ProductGrid, SortOption } from '../components/ProductGrid';
import { PromoBanner } from '../components/PromoBanner';
import { About } from '../components/About';
import { Reviews } from '../components/Reviews';
import { Newsletter } from '../components/Newsletter';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { WishlistDrawer } from '../components/WishlistDrawer';
import { ProductModal } from '../components/ProductModal';
import { LegalModal } from '../components/LegalModal';

export const Home: React.FC = () => {
  const { toast } = useCart();
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Live search matches across full catalog for navbar search dropdown
  const matchingProducts = useMemo(() => {
    if (!normalizedQuery) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.shortNote.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  // Main Shop / Best Sellers listing
  const shopProducts = useMemo(() => {
    const base =
      activeCategory === 'All' && !normalizedQuery
        ? PRODUCTS.filter((p) => p.isBestSeller)
        : matchingProducts.filter((p) =>
            activeCategory === 'All' ? true : p.category === activeCategory
          );

    const copy = [...base];
    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.price - a.price);
    }
    return copy;
  }, [activeCategory, normalizedQuery, matchingProducts, sortBy]);

  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.isNewArrival), []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#da6c81] text-[#360a18]">
      <Navbar
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setActiveCategory}
        onSelectProduct={setSelectedProduct}
        matchingProducts={matchingProducts}
      />

      <main className="flex-1">
        <Hero
          onShopCollection={() => {
            setActiveCategory('All');
            scrollTo('#shop');
          }}
          onDiscoverBlushe={() => scrollTo('#about')}
        />

        <Categories onSelectCategory={setActiveCategory} />

        <ProductGrid
          id="shop"
          eyebrow={
            normalizedQuery
              ? 'Search Results'
              : activeCategory === 'All'
                ? 'Signature Icons'
                : activeCategory
          }
          heading={
            normalizedQuery
              ? 'Matching Essentials'
              : activeCategory === 'All'
                ? 'Best Sellers'
                : `${activeCategory} Collection`
          }
          subheading={
            activeCategory === 'All' && !normalizedQuery
              ? 'Eight daily favourites crafted for luminous skin, soft colour, and quiet indulgence.'
              : undefined
          }
          products={shopProducts}
          onQuickView={setSelectedProduct}
          showFilters
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <PromoBanner
          onExplore={() => {
            setActiveCategory('All');
            scrollTo('#new-arrivals');
          }}
        />

        <ProductGrid
          id="new-arrivals"
          eyebrow="Just Landed"
          heading="New Arrivals"
          subheading="Fresh seasonal formulations created to layer effortlessly into your everyday ritual."
          products={newArrivals}
          onQuickView={setSelectedProduct}
          horizontalOnMobile
        />

        <About />

        <Reviews />

        <Newsletter />
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onOpenLegalModal={setLegalModal}
      />

      {/* Slide-over Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#bf2b54] text-[#f5e9d0] px-5 py-3 text-[13px] font-medium tracking-[0.02em] shadow-lg animate-slide-up whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast.text}
        </div>
      )}
    </div>
  );
};
