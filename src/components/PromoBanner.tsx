import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROMO_IMAGE } from '../data/products';
import { ProductImage } from './ProductImage';

interface PromoBannerProps {
  onExplore: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onExplore }) => {
  return (
    <section
      aria-labelledby="promo-heading"
      className="py-14 sm:py-18 lg:py-20 bg-[#da6c81] border-b border-[#c6586e]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#bf2b54] border border-[#f5e9d0]/30 rounded-sm overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-[12.5px] font-medium tracking-[0.12em] uppercase text-[#f5e9d0]/85 mb-3">
              Curated Daily Edit
            </p>
            <h2
              id="promo-heading"
              className="font-serif text-[clamp(2.1rem,3.4vw,3.1rem)] font-medium leading-[1.1] text-[#f5e9d0]"
            >
              Your Beauty Ritual Starts Here.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#f5e9d0]/90 max-w-[42ch]">
              Explore our thoughtfully curated beauty collection.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#f5e9d0] text-[#bf2b54] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#faf2e2] transition-colors duration-200 cursor-pointer"
              >
                Explore Now
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[260px]">
            <ProductImage
              src={PROMO_IMAGE.src}
              alt={PROMO_IMAGE.alt}
              title="BLUSHE Ritual"
              containerClassName="w-full h-full aspect-[4/3] lg:aspect-auto"
              className="object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
