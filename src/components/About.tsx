import React from 'react';
import { ABOUT_IMAGE } from '../data/products';
import { ProductImage } from './ProductImage';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#da6c81] border-b border-[#c6586e]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm overflow-hidden">
          <div className="lg:col-span-5">
            <div className="w-full h-full overflow-hidden bg-[#faf2e2]">
              <ProductImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                title="BLUSHE Craftsmanship"
                containerClassName="w-full aspect-[4/3] lg:h-full"
                className="object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#bf2b54] mb-3">
              About BLUSHE
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.1rem,3.4vw,3.1rem)] font-medium leading-[1.1] text-[#360a18]"
            >
              Beauty Beyond Expectations.
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.75] text-[#5d2638] max-w-[60ch]">
              BLUSHE was born from a simple belief: self-care should feel calm, unhurried, and genuinely yours. We create modern beauty and skincare essentials that honour real skin textures, celebrate individuality, and turn everyday routines into quiet moments of restoration.
            </p>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5d2638] max-w-[60ch]">
              Every formula pairs gentle botanical extracts with proven dermatological actives — purposefully kept accessible, cruelty-free, and free from unnecessary noise.
            </p>

            <div className="mt-9 pt-7 border-t border-[#e2d1b2] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-[26px] font-medium text-[#bf2b54] leading-tight">
                  100% Vegan
                </p>
                <p className="mt-1 text-[13.5px] text-[#5d2638] leading-relaxed">
                  Ethically sourced ingredients with zero animal testing.
                </p>
              </div>
              <div>
                <p className="font-serif text-[26px] font-medium text-[#bf2b54] leading-tight">
                  Skin-First
                </p>
                <p className="mt-1 text-[13.5px] text-[#5d2638] leading-relaxed">
                  Balanced pH formulas crafted for humid and dry climates.
                </p>
              </div>
              <div>
                <p className="font-serif text-[26px] font-medium text-[#bf2b54] leading-tight">
                  Accessible Luxury
                </p>
                <p className="mt-1 text-[13.5px] text-[#5d2638] leading-relaxed">
                  Refined ceramic and glass essentials priced thoughtfully.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
