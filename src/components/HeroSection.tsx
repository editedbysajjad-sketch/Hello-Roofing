import React from 'react';
import { ArrowRight, Award, CalendarCheck, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_RATING, HERO_IMAGE } from '../data/business';
import { RoofImage } from './RoofImage';

interface HeroSectionProps {
  onNavigateEstimate: () => void;
}

const TRUST_INDICATORS = [
  {
    id: 'google-rating',
    label: GOOGLE_RATING.headlineLabel,
    detail: 'Top-rated St. Croix Valley roofer',
    icon: Star,
    highlightStar: true,
  },
  {
    id: 'experience',
    label: '26+ Years of Experience',
    detail: 'Serving St. Croix Valley properties',
    icon: CalendarCheck,
    highlightStar: false,
  },
  {
    id: 'gaf-certified',
    label: 'GAF Certified Contractor',
    detail: 'Factory-certified installation standards',
    icon: Award,
    highlightStar: false,
  },
  {
    id: 'locally-owned',
    label: 'Locally Owned & Family Operated',
    detail: 'Based in River Falls, Wisconsin',
    icon: MapPin,
    highlightStar: false,
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateEstimate }) => {
  const handleEstimateClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigateEstimate();
  };

  return (
    <section id="home" className="relative bg-navy-950 overflow-hidden">
      {/* Full-bleed Real Just Roofs LLC Project Photography */}
      <div className="absolute inset-0">
        <RoofImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          fallbackTitle="Just Roofs LLC — River Falls, WI"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured high-contrast dark navy directional scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E1E36]/92 via-[#1B365D]/76 to-[#112440]/26"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1E36]/80 via-transparent to-[#0E1E36]/25"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-2xl">
          {/* Location & Prominent 5.0-Star Google Rating Highlight */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
            <a
              href="#reviews"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-navy-950/75 border border-gold-500/55 rounded-sm text-sm font-semibold text-white hover:border-gold-400 transition-colors tabular-nums"
            >
              <span className="inline-flex items-center gap-0.5 text-gold-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                ))}
              </span>
              <span>{GOOGLE_RATING.headlineLabel}</span>
            </a>
            <span className="text-sm font-medium text-slate-200">
              River Falls, WI &amp; the St. Croix Valley
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.15rem,4.5vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-white">
            Protecting Your Home Starts With a Roof You Can Trust.
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-100/95 max-w-xl">
            Quality roofing solutions for homes and businesses across the St. Croix Valley.
            Backed by over 26 years of experience and a commitment to exceptional workmanship.
          </p>

          {/* Primary & Secondary Action Row */}
          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#contact"
              onClick={handleEstimateClick}
              className="inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3.5 text-base font-semibold text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-md transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2.5 min-h-12 px-6 py-3.5 text-base font-semibold text-white bg-navy-950/65 hover:bg-white hover:text-navy-950 border border-white/60 rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Anchored 4-Pillar Trust Indicator Bar */}
      <div className="relative bg-navy-900/95 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="py-4 lg:py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-md bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
                    <Icon
                      className={`w-5 h-5 text-gold-400 ${
                        item.highlightStar ? 'fill-gold-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-[15px] font-semibold text-white leading-snug tabular-nums">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
