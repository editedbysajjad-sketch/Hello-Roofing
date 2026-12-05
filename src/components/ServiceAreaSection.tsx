import React from 'react';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildGoogleMapsEmbedUrl } from '../utils/estimateForm';

interface ServiceAreaSectionProps {
  onNavigateEstimate: () => void;
}

export const ServiceAreaSection: React.FC<ServiceAreaSectionProps> = ({
  onNavigateEstimate,
}) => {
  const mapEmbedUrl = buildGoogleMapsEmbedUrl(BUSINESS_INFO.mapAddressQuery);

  const handleEstimateClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigateEstimate();
  };

  return (
    <section id="service-area" className="py-20 sm:py-24 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy & Regional Information */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-sm font-semibold text-gold-400">Service Area</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Proudly Serving the St. Croix Valley.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Headquartered in River Falls, Wisconsin, Just Roofs LLC serves residential and
              commercial properties across River Falls and the surrounding St. Croix Valley region
              in both Wisconsin and Minnesota.
            </p>

            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              We understand the snow loads, spring windstorms, and freeze-thaw cycles unique to the
              Wisconsin and Minnesota border communities — and we build every roof system to stand
              up to them season after season.
            </p>

            {/* Office & Hours Details */}
            <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">Office Location</p>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {BUSINESS_INFO.streetAddress}
                    <br />
                    {BUSINESS_INFO.cityStateZip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">Business Hours</p>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed tabular-nums">
                    {BUSINESS_INFO.hoursWeekdays}
                    <br />
                    {BUSINESS_INFO.hoursWeekend}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={handleEstimateClick}
                className="inline-flex items-center gap-2 min-h-12 px-6 py-3 text-sm sm:text-base font-semibold text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Schedule an Estimate</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 min-h-12 px-5 py-3 text-sm sm:text-base font-semibold text-white border border-white/35 hover:bg-white hover:text-navy-950 rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Embedded Responsive Google Map centered on 1407 Riverside Dr, River Falls, WI 54022 */}
          <div className="lg:col-span-6">
            <div className="bg-navy-950/75 border border-white/15 rounded-md p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 mb-4">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    Just Roofs LLC — River Falls, WI
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {BUSINESS_INFO.mapAddressQuery}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="w-full h-[340px] sm:h-[380px] min-h-[240px] rounded-sm overflow-hidden border border-white/10 bg-[#132949]">
                <iframe
                  title="Google Map centered on Just Roofs LLC at 1407 Riverside Dr, River Falls, WI 54022"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full"
                />
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15 text-sm">
                <div>
                  <p className="font-semibold text-white">Home Base</p>
                  <p className="text-slate-300 mt-0.5">River Falls, Wisconsin</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Wisconsin Side</p>
                  <p className="text-slate-300 mt-0.5">St. Croix Valley Region</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Minnesota Side</p>
                  <p className="text-slate-300 mt-0.5">St. Croix Valley Region</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
