/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { EditorialMarqueeStrip } from './components/EditorialMarqueeStrip';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroEnquiryBand } from './components/HeroEnquiryBand';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesSection } from './components/ServicesSection';
import { TripEnquirySection } from './components/TripEnquirySection';
import { VehiclesSection } from './components/VehiclesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { ServiceOffering, VehicleOption } from './config/businessConfig';

export default function App() {
  const [prefillRequirement, setPrefillRequirement] = useState('');

  const scrollToEnquiry = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceOffering) => {
    setPrefillRequirement(`Enquiring about ${service.title}`);
    scrollToEnquiry();
  };

  const handleSelectVehicle = (vehicle: VehicleOption) => {
    setPrefillRequirement(`Vehicle preference: ${vehicle.name}`);
    scrollToEnquiry();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFCFF] text-[#21172F] overflow-x-clip">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Warm Gold Hero Overlap & Quick Trip Enquiry Band */}
        <HeroEnquiryBand />

        {/* Section 2: Moving Travel Text */}
        <EditorialMarqueeStrip />

        {/* Section 3: About Sampa Tours and Travels */}
        <AboutSection />

        {/* Section 4: Our Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Section 5: Our Vehicles */}
        <VehiclesSection onSelectVehicle={handleSelectVehicle} />

        {/* Section 6: Why Choose Sampa Tours and Travels? */}
        <WhyChooseSection />

        {/* Section 7: Customer Google Reviews */}
        <ReviewsSection />

        {/* Section 8: Vehicle Gallery */}
        <GallerySection />

        {/* Section 9: Instagram */}
        <InstagramSection />

        {/* Section 10: Final Contact & Enquiry Section */}
        <TripEnquirySection prefillRequirement={prefillRequirement} />
      </main>

      {/* Section 11: Footer */}
      <Footer />
      <FloatingWhatsApp />
    </div>
    </MotionConfig>
  );
}
