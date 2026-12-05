import React, { useEffect, useState } from 'react';
import {
  Award,
  ClipboardCheck,
  Clock,
  Expand,
  FileCheck2,
  Home,
  Magnet,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ABOUT_MEDIA,
  BUSINESS_INFO,
  WHY_CHOOSE_US,
  type WhyChooseUsItem,
} from '../data/business';
import { RoofImage } from './RoofImage';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], React.ComponentType<{ className?: string }>> = {
  clock: Clock,
  award: Award,
  home: Home,
  clipboard: ClipboardCheck,
  magnet: Magnet,
  fileCheck: FileCheck2,
};

export const WhyChooseUsSection: React.FC = () => {
  const [certModalOpen, setCertModalOpen] = useState(false);

  useEffect(() => {
    if (!certModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCertModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certModalOpen]);

  return (
    <section id="about" className="py-20 sm:py-24 bg-surface border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Column + Real Team Craftsmanship Photo */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
                <span className="text-sm font-semibold text-gold-700">
                  Why Choose Just Roofs LLC
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                The Difference Is in the Details.
              </h2>

              <p className="mt-5 text-base text-slate-700 leading-relaxed">
                A dependable roof is only as strong as the crew standing behind it. Owned and
                operated by {BUSINESS_INFO.owner} in River Falls, Wisconsin, {BUSINESS_INFO.name}{' '}
                pairs over 26 years of field experience with disciplined job-site supervision and
                honest, straightforward estimates.
              </p>

              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                From protecting landscaping during tear-off to walking your yard three separate
                times with heavy-duty magnets afterward, we treat your property the way we would
                treat our own.
              </p>
            </div>

            {/* Real On-Site Crew & Cleanup Photo */}
            <figure className="bg-white border border-slate-200 rounded-md overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <RoofImage
                  src={ABOUT_MEDIA.teamPhotoSrc}
                  alt={ABOUT_MEDIA.teamPhotoAlt}
                  fallbackTitle="Just Roofs LLC On-Site Cleanup"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100">
                Dedicated crew finish and spotless property cleanup on every Just Roofs LLC roof.
              </figcaption>
            </figure>

            {/* Clean Quantitative Proof Strip */}
            <div className="pt-5 border-t border-slate-300/80 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-3xl font-bold text-navy-900 tabular-nums">26+</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-navy-900 tabular-nums">3×</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">Magnetic Nail Sweeps</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-navy-900 tabular-nums">5.0★</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">57 Google Reviews</p>
              </div>
            </div>
          </div>

          {/* Right 6-Point Standards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-md p-6 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official GAF Certified Roofing Contractor Showcase */}
        <div className="mt-14 bg-white border border-slate-200 rounded-md p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gold-700">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Verified Manufacturer Credential</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Official GAF Certified™ Roofing Contractor
              </h3>

              <p className="text-base text-slate-600 leading-relaxed">
                Certified™ status is offered to only about 5% of roofing contractors in North
                America. As an authorized GAF Certified™ contractor, {BUSINESS_INFO.name} adheres
                to manufacturer installation standards and can offer the{' '}
                <strong className="font-semibold text-navy-900">
                  {ABOUT_MEDIA.warrantyName}
                </strong>
                .
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-700 tabular-nums">
                <span>
                  <strong className="font-semibold text-navy-900">GAF ID:</strong>{' '}
                  {ABOUT_MEDIA.gafId}
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-navy-900">Certified Member Since:</strong>{' '}
                  {ABOUT_MEDIA.memberSince}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setCertModalOpen(true)}
                aria-label="Inspect full-size GAF Certified Roofing Contractor certificate for Just Roofs LLC"
                className="group relative block w-full overflow-hidden rounded-md border border-slate-200 bg-surface hover:border-navy-900/40 transition-colors cursor-pointer text-left"
              >
                <RoofImage
                  src={ABOUT_MEDIA.gafCertificateSrc}
                  alt={ABOUT_MEDIA.gafCertificateAlt}
                  fallbackTitle="GAF Certified Contractor Certificate"
                  className="w-full h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy-950/85 text-white text-xs font-medium rounded-sm"
                >
                  <Expand className="w-3.5 h-3.5 text-gold-400" />
                  <span>View Certificate</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Size GAF Certificate Modal */}
      {certModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gaf-certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/75 backdrop-blur-xs"
          onClick={() => setCertModalOpen(false)}
        >
          <div
            className="bg-white rounded-md border border-slate-200 max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-gold-700 tabular-nums">
                  GAF ID: {ABOUT_MEDIA.gafId} · Member Since {ABOUT_MEDIA.memberSince}
                </p>
                <h3
                  id="gaf-certificate-modal-title"
                  className="font-display text-xl font-bold text-navy-900 mt-0.5"
                >
                  GAF Certified™ Roofing Contractor — {BUSINESS_INFO.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCertModalOpen(false)}
                aria-label="Close GAF certificate preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-600 hover:bg-surface hover:text-navy-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-surface overflow-y-auto">
              <RoofImage
                src={ABOUT_MEDIA.gafCertificateSrc}
                alt={ABOUT_MEDIA.gafCertificateAlt}
                fallbackTitle="GAF Certified Contractor Certificate"
                className="w-full h-auto rounded-sm border border-slate-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
