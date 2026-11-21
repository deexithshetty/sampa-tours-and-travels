/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { VehiclesSection } from './components/VehiclesSection';
import type {
  DestinationItem,
  ServiceItem,
  VehicleCategory,
} from './config/businessConfig';

export default function App() {
  const [prefillDropLocation, setPrefillDropLocation] = useState('');
  const [prefillVehicle, setPrefillVehicle] = useState('Sedan');
  const [prefillRequirement, setPrefillRequirement] = useState('');

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setPrefillRequirement(service.bookingNote);
    if (service.id === 'group-travel') {
      setPrefillVehicle('Tempo Traveller');
    } else if (service.id === 'airport-transfers') {
      setPrefillDropLocation('Mangalore International Airport');
    }
    scrollToBooking();
  };

  const handleSelectVehicle = (vehicle: VehicleCategory) => {
    setPrefillVehicle(vehicle.name);
    scrollToBooking();
  };

  const handleSelectDestination = (destination: DestinationItem) => {
    setPrefillDropLocation(`${destination.name}, Karnataka`);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesSection onSelectService={handleSelectService} />
        <VehiclesSection
          selectedVehicle={prefillVehicle}
          onSelectVehicle={handleSelectVehicle}
        />
        <DestinationsSection onSelectDestination={handleSelectDestination} />
        <BookingSection
          prefillDropLocation={prefillDropLocation}
          prefillVehicle={prefillVehicle}
          prefillRequirement={prefillRequirement}
        />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
