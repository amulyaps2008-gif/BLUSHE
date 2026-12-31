import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  title = 'BLUSHE',
  className = '',
  containerClassName = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#f5e9d0] text-[#5d2638] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-7 h-7 stroke-[1.25] text-[#bf2b54] mb-2" aria-hidden="true" />
        <span className="font-serif text-lg text-[#360a18] leading-snug">{title}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#faf2e2] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      />
    </div>
  );
};
