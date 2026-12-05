import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { RoofLogo } from './RoofLogo';

interface NavbarProps {
  onNavigateEstimate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateEstimate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleEstimateClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateEstimate();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          aria-label="Just Roofs LLC — Back to top"
          className="inline-flex items-center focus-visible:rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <RoofLogo variant="dark" />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-navy-900 py-1 border-b-2 border-transparent hover:border-gold-500 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct Phone + Free Estimate CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <a
            href={BUSINESS_INFO.primaryPhoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-navy-700 transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 text-gold-600 shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
          </a>
          <a
            href="#contact"
            onClick={handleEstimateClick}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-950 rounded-md transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            Free Estimate
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.primaryPhoneHref}
            aria-label={`Call ${BUSINESS_INFO.primaryPhoneDisplay}`}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-navy-900 hover:bg-surface transition-colors"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-navy-900 hover:bg-surface transition-colors"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Tablet Menu Toggle (md..lg where nav links collapse) */}
        <div className="hidden md:flex lg:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-navy-900 hover:bg-surface transition-colors"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-t border-slate-200 shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-11 px-3 rounded-md text-base font-medium text-slate-800 hover:bg-surface hover:text-navy-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.primaryPhoneHref}
                className="flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 text-sm font-semibold text-navy-900 border border-navy-900/20 rounded-md hover:bg-surface transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-gold-600" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
              </a>
              <a
                href="#contact"
                onClick={handleEstimateClick}
                className="flex items-center justify-center min-h-11 px-4 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-950 rounded-md transition-colors"
              >
                Get a Free Estimate
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
