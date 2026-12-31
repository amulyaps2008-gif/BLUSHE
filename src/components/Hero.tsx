import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ProductImage } from './ProductImage';

interface HeroProps {
  onShopCollection: () => void;
  onDiscoverBlushe: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopCollection, onDiscoverBlushe }) => {
  return (
    <section
      id="home"
      className="relative bg-[#da6c81] border-b border-[#c6586e] overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-8 py-10 sm:py-14 lg:py-16">
          {/* Editorial Copy Card in Vanilla */}
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm p-8 sm:p-10 lg:p-12">
            <p className="font-serif italic text-[19px] sm:text-[21px] text-[#bf2b54] mb-3">
              Your Beauty, Your Ritual.
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,4.2vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#360a18]">
              A Little More You. A Little More Glow.
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.68] text-[#5d2638] max-w-[44ch]">
              Discover beauty essentials designed to celebrate your natural radiance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopCollection}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#bf2b54] text-[#f5e9d0] text-[13.5px] font-medium tracking-[0.04em] hover:bg-[#971d3f] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDiscoverBlushe}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[#bf2b54]/45 text-[#360a18] text-[13.5px] font-medium tracking-[0.04em] hover:border-[#bf2b54] hover:bg-[#faf2e2] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discover BLUSHE
              </button>
            </div>

            <div className="mt-9 pt-5 border-t border-[#e2d1b2] flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#5d2638]">
              <span>Cruelty-free formulations</span>
              <span aria-hidden="true">·</span>
              <span>Botanical actives</span>
              <span aria-hidden="true">·</span>
              <span>Thoughtfully packaged</span>
            </div>
          </div>

          {/* Asymmetric Editorial Image Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex">
            <div className="w-full relative rounded-sm overflow-hidden border border-[#f5e9d0]/60 bg-[#f5e9d0]">
              <ProductImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title="BLUSHE Essentials"
                loading="eager"
                containerClassName="w-full aspect-[4/3] lg:h-full"
                className="object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
