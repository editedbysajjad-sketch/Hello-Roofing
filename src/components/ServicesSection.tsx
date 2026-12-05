import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/business';
import { RoofImage } from './RoofImage';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-gold-700">Roofing Services</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Craftsmanship Built for Upper Midwest Weather
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Whether you need a complete roof replacement, reliable leak diagnostics before winter,
            or a straightforward insurance inspection, our crew handles every stage with care.
          </p>
        </div>

        {/* 4 Clean Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-md overflow-hidden hover:border-navy-900/35 hover:shadow-md transition-all duration-200"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <RoofImage
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-bold text-gold-700 tabular-nums">
                    {service.number}.
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-navy-900">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-3 text-base text-slate-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formServiceValue)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors cursor-pointer min-h-10"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
