import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { RoofLogo } from './RoofLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Short Description */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="Just Roofs LLC — Back to top" className="inline-block">
              <RoofLogo variant="light" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Locally owned and family operated roofing contractor led by {BUSINESS_INFO.owner},
              providing residential and commercial roofing across River Falls, WI and the St. Croix
              Valley with over 26 years of experience.
            </p>
            <div className="pt-1">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-white transition-colors"
              >
                <span>Follow Just Roofs LLC on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white tracking-wide">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white tracking-wide">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1 tabular-nums">
                  <a
                    href={BUSINESS_INFO.primaryPhoneHref}
                    className="text-white font-semibold hover:text-gold-400 transition-colors"
                  >
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryPhoneHref}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-slate-300 hover:text-white transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-300 leading-relaxed">{BUSINESS_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Office Hours & Service Area */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white tracking-wide">
              Hours &amp; Service Area
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  <p className="text-slate-200">{BUSINESS_INFO.hoursWeekdays}</p>
                  <p className="text-slate-400">{BUSINESS_INFO.hoursWeekend}</p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed pt-2 border-t border-white/10">
                Serving {BUSINESS_INFO.serviceAreaFull}.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>GAF Certified Roofing Contractor · River Falls, Wisconsin</p>
        </div>
      </div>
    </footer>
  );
};
