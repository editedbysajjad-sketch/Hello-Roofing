/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectGallerySection } from './components/ProjectGallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-navy-900 focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <Navbar onNavigateEstimate={scrollToContact} />

      <main id="main-content" className="flex-1">
        <HeroSection onNavigateEstimate={scrollToContact} />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseUsSection />
        <ProjectGallerySection onSelectService={handleSelectService} />
        <ReviewsSection />
        <ServiceAreaSection onNavigateEstimate={scrollToContact} />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
    </div>
  );
}
