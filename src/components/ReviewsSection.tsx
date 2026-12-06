import React from 'react';
import { BadgeCheck, Quote, Star } from 'lucide-react';
import { GOOGLE_REVIEWS, type CustomerReview } from '../data/diagnosticsData';
import { Reveal } from './Reveal';

const GoogleGIcon: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.09Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.09c.95-2.84 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const ReviewCard: React.FC<{ review: CustomerReview }> = ({ review }) => (
  <article className="group relative flex w-[285px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border border-[#E2E8F0]/90 bg-white p-5 shadow-[0_14px_34px_-20px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0052CC]/35 hover:shadow-[0_24px_48px_-22px_rgba(0,82,204,0.22)] sm:w-[395px] sm:rounded-[26px] sm:p-7">
    {/* Subtle Top Blue Accent Reveal on Hover */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0052CC] via-[#3B82F6] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />

    {/* Soft Decorative Editorial Quote Watermark */}
    <Quote
      aria-hidden="true"
      className="pointer-events-none absolute right-5 top-14 h-12 w-12 text-[#EFF6FF] transition-colors duration-300 group-hover:text-[#DBEAFE]"
      strokeWidth={1.5}
    />

    <div className="relative z-10">
      {/* Top Row: Stars + Subtle Google Badge & Date */}
      <div className="flex items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-0.5 rounded-full bg-amber-50/90 px-2.5 py-1 text-[#F59E0B] ring-1 ring-amber-200/60"
          aria-label={`${review.rating} yıldız`}
        >
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
          <GoogleGIcon className="h-3.5 w-3.5" />
          <span>{review.date}</span>
        </div>
      </div>

      {/* Main Review Quote */}
      <p className="mt-3.5 text-[13.5px] font-medium leading-[1.62] text-[#1E293B] sm:mt-4 sm:text-[14.5px] sm:leading-[1.68]">
        “{review.comment}”
      </p>
    </div>

    {/* Bottom Author & Service Meta Band */}
    <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={review.avatar}
          alt={review.author}
          loading="lazy"
          className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#EFF6FF] shadow-xs"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <p className="truncate font-display text-sm font-extrabold text-[#0A0A0A]">
              {review.author}
            </p>
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" />
          </div>
          <p className="truncate text-xs font-medium text-[#64748B]">{review.district}</p>
        </div>
      </div>

      <span className="shrink-0 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0052CC]">
        {review.device}
      </span>
    </div>
  </article>
);

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="yorumlar"
      className="overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-11 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0052CC] sm:text-xs">
              Müşteri Yorumları
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:mt-2 sm:text-4xl">
              Samsun’da Bizi Tercih Edenler
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Continuous Flowing Infinite Review Cards Marquee (Auto-Pauses on Hover) */}
      <div className="marquee-wrapper relative mx-auto max-w-[1600px] overflow-hidden py-2 sm:py-3">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#F8FAFC] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:w-28"
        />

        <div className="animate-reviews-marquee">
          {/* Track Half 1 */}
          <div className="flex shrink-0 gap-5 pr-5">
            {GOOGLE_REVIEWS.map((review) => (
              <ReviewCard key={`a-${review.id}`} review={review} />
            ))}
          </div>

          {/* Track Half 2 (Seamless Loop Duplicate) */}
          <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
            {GOOGLE_REVIEWS.map((review) => (
              <ReviewCard key={`b-${review.id}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
