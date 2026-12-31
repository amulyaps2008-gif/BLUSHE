import React from 'react';
import { Instagram, Mail, MapPin, Phone, Youtube, Globe } from 'lucide-react';
import { CategorySlug } from '../data/products';

interface FooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenLegalModal }) => {
  const scrollToSection = (href: string, category?: CategorySlug) => {
    if (category) onSelectCategory(category);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contact" className="bg-[#bf2b54] text-[#f5e9d0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#f5e9d0]/25">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <span className="font-serif text-[28px] tracking-[0.14em] text-[#f5e9d0] block leading-none">
              BLUSHE
            </span>
            <p className="font-serif italic text-[17px] text-[#f5e9d0]/90 mt-2">
              Your Beauty, Your Ritual.
            </p>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#f5e9d0]/85 max-w-[34ch]">
              Minimalist skincare, soft-focus makeup, and calming botanical rituals designed to celebrate your natural glow every day.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#newsletter"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#newsletter');
                }}
                aria-label="Follow BLUSHE on Instagram"
                className="w-9 h-9 border border-[#f5e9d0]/45 flex items-center justify-center text-[#f5e9d0] hover:bg-[#f5e9d0] hover:text-[#bf2b54] hover:border-[#f5e9d0] transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.5]" />
              </a>
              <a
                href="#newsletter"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#newsletter');
                }}
                aria-label="Watch BLUSHE tutorials on YouTube"
                className="w-9 h-9 border border-[#f5e9d0]/45 flex items-center justify-center text-[#f5e9d0] hover:bg-[#f5e9d0] hover:text-[#bf2b54] hover:border-[#f5e9d0] transition-colors"
              >
                <Youtube className="w-4 h-4 stroke-[1.5]" />
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#about');
                }}
                aria-label="BLUSHE Journal"
                className="w-9 h-9 border border-[#f5e9d0]/45 flex items-center justify-center text-[#f5e9d0] hover:bg-[#f5e9d0] hover:text-[#bf2b54] hover:border-[#f5e9d0] transition-colors"
              >
                <Globe className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase text-[#f5e9d0] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#f5e9d0]/85">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#home')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#shop', 'All')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#shop', 'Skincare')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Skincare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#shop', 'Makeup')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Makeup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#about')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase text-[#f5e9d0] mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#f5e9d0]/85">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#new-arrivals')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('#reviews')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('terms')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Shipping &amp; Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('privacy')}
                  className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
                >
                  Ingredient Standards
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase text-[#f5e9d0] mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-[14px] text-[#f5e9d0]/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 stroke-[1.5] text-[#f5e9d0] mt-0.5 shrink-0" aria-hidden="true" />
                <span>care@blushebeauty.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 stroke-[1.5] text-[#f5e9d0] mt-0.5 shrink-0" aria-hidden="true" />
                <span>+91 22 4000 1890 (Mon–Sat)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 stroke-[1.5] text-[#f5e9d0] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Bandra West, Mumbai 400050</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#f5e9d0]/85">
          <p>© {new Date().getFullYear()} BLUSHE Beauty. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-[#f5e9d0] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
