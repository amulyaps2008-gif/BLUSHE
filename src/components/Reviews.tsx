import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/products';

export const Reviews: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#da6c81] border-b border-[#c6586e]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[560px] mb-10 sm:mb-12">
          <p className="text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#360a18] mb-2">
            Community Notes
          </p>
          <h2
            id="reviews-heading"
            className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium leading-[1.12] text-[#360a18]"
          >
            Loved by Our Community
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col bg-[#f5e9d0] border border-[#e2d1b2] rounded-sm p-7 sm:p-8"
            >
              <div
                className="flex items-center gap-1 text-[#bf2b54] mb-5"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'fill-[#bf2b54] stroke-[#bf2b54]'
                        : 'stroke-[#e2d1b2]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="font-serif text-[20px] leading-[1.48] text-[#360a18] flex-1">
                “{review.comment}”
              </blockquote>

              <div className="mt-7 pt-5 border-t border-[#e2d1b2]">
                <p className="text-[14px] font-semibold text-[#360a18]">
                  {review.name}
                  <span className="font-normal text-[#5d2638]"> · {review.location}</span>
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5d2638]">
                  {review.product} · {review.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
