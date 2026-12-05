import React from 'react';
import { Star } from 'lucide-react';
import { GOOGLE_RATING, TESTIMONIALS } from '../data/business';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-24 bg-surface border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-sm font-semibold text-gold-700">Customer Reviews</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Trusted by St. Croix Valley Homeowners
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Hear directly from local customers about our workmanship, on-site supervision,
              insurance coordination, and spotless cleanup.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-navy-900 shrink-0 tabular-nums">
            <div className="flex items-center gap-0.5 text-gold-500" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-gold-500 text-gold-500"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span>{GOOGLE_RATING.headlineLabel}</span>
          </div>
        </div>

        {/* 4 Exact Verbatim Customer Testimonials */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-slate-200 rounded-md p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-gold-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-gold-500 text-gold-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-base text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-base font-bold text-navy-900">{review.author}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{review.highlight}</p>
                </div>
                <span className="text-xs font-medium text-gold-700 shrink-0">5-Star Review</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
