import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, CategorySlug } from '../data/products';
import { ProductImage } from './ProductImage';

interface CategoriesProps {
  onSelectCategory: (cat: CategorySlug) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onSelectCategory }) => {
  const handleExplore = (cat: CategorySlug) => {
    onSelectCategory(cat);
    const el = document.querySelector('#shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#da6c81] border-b border-[#c6586e]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#360a18] mb-2">
              Explore by Ritual
            </p>
            <h2
              id="categories-heading"
              className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium leading-[1.12] text-[#360a18]"
            >
              Featured Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => handleExplore('All')}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#360a18] border-b border-[#360a18]/60 pb-0.5 hover:text-[#f5e9d0] hover:border-[#f5e9d0] transition-colors w-fit cursor-pointer"
          >
            View all essentials
            <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleExplore(category.id)}
              className="group text-left flex flex-col bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2"
            >
              <div className="w-full overflow-hidden bg-[#faf2e2]">
                <ProductImage
                  src={category.image}
                  alt={category.imageAlt}
                  title={category.title}
                  containerClassName="aspect-[4/3] w-full"
                  className="group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[23px] font-medium text-[#360a18] group-hover:text-[#bf2b54] transition-colors">
                    {category.title}
                  </h3>
                  <span className="text-[12.5px] font-semibold text-[#bf2b54] whitespace-nowrap shrink-0 flex items-center gap-1 group-hover:text-[#971d3f] transition-colors">
                    Explore
                    <ArrowUpRight
                      className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-[#5d2638] leading-relaxed">
                  {category.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
