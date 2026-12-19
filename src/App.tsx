import React, { useState } from 'react';
import { AIDiagnosticsSection } from './components/AIDiagnosticsSection';
import { BookingModal } from './components/BookingModal';
import { BoxClubSection } from './components/BoxClubSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { OfflineBanner } from './components/OfflineBanner';
import { Preloader } from './components/Preloader';
import { ProductsSection } from './components/ProductsSection';
import { PromotionsSection } from './components/PromotionsSection';
import { ServicesAndTeaSection } from './components/ServicesAndTeaSection';
import { SmartChatbot } from './components/SmartChatbot';
import { TeamSection } from './components/TeamSection';
import { LanguageProvider } from './i18n/LanguageContext';
import type { BookingPrefill } from './types';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(
    null
  );

  const openBooking = (prefill: BookingPrefill | null = null) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F0]">
      <Preloader />
      <Header onOpenBooking={() => openBooking(null)} />

      <main>
        <HeroCarousel onOpenBooking={() => openBooking(null)} />
        <ServicesAndTeaSection onSelectService={openBooking} />
        <AIDiagnosticsSection />
        <ProductsSection />
        <PromotionsSection onBookPromo={openBooking} />
        <TeamSection onSelectBarber={openBooking} />
        <BoxClubSection />
        <ContactAndFooter />
      </main>

      <BookingModal
        isOpen={bookingOpen}
        prefill={bookingPrefill}
        onClose={() => setBookingOpen(false)}
      />

        <SmartChatbot />
        <OfflineBanner />
      </div>
    </LanguageProvider>
  );
}

export default App;
