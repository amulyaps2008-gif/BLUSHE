import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
    >
      <div
        className="fixed inset-0 bg-[#360a18]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[540px] bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm p-6 sm:p-8 animate-slide-up shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e2d1b2]">
          <h2 className="font-serif text-[28px] font-medium text-[#360a18] leading-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Shipping Notes'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 -mr-1 -mt-1 flex items-center justify-center text-[#360a18] hover:text-[#bf2b54] cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.75]" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-[#5d2638]">
          {isPrivacy ? (
            <>
              <p>
                This static BLUSHE storefront does not collect, transmit, or store personal information on external servers. Your shopping bag and wishlist preferences are saved locally in your browser via <span className="font-medium text-[#360a18]">localStorage</span>.
              </p>
              <p>
                Newsletter submissions are validated purely on the frontend to demonstrate interaction quality; no external email messages are dispatched.
              </p>
              <p>
                All formulations showcased in this storefront are presented as cruelty-free, paraben-free botanical blends inspired by modern skincare rituals.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the BLUSHE static e-commerce showcase. Prices are displayed in Indian Rupees (INR) for realistic retail presentation.
              </p>
              <p>
                No real orders, billing, or payment information are processed through this demo website. Complimentary shipping thresholds shown inside the bag drawer are part of the interactive frontend preview.
              </p>
              <p>
                For any questions about this storefront experience, reach out to care@blushebeauty.in.
              </p>
            </>
          )}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#bf2b54] text-[#f5e9d0] text-[13px] font-medium hover:bg-[#971d3f] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
