/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBand } from './components/MarqueeBand';
import { StoryAndWhySection } from './components/StoryAndWhySection';
import { LevelsSection } from './components/LevelsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { EventsSection } from './components/EventsSection';
import { GalleryCarouselSection } from './components/GalleryCarouselSection';
import { TestimonialsAndFaqSection } from './components/TestimonialsAndFaqSection';
import { CtaMarqueeSection } from './components/CtaMarqueeSection';
import { ContactFooter } from './components/ContactFooter';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BOOKING_OPTIONS } from './data/academyData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetBooking, setPresetBooking] = useState<string>(BOOKING_OPTIONS[0]);

  const handleOpenBooking = (presetOption?: string) => {
    setPresetBooking(presetOption || BOOKING_OPTIONS[0]);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B10] text-zinc-100">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main>
          <HeroSection onOpenBooking={handleOpenBooking} />
          <MarqueeBand />
          <StoryAndWhySection onOpenBooking={handleOpenBooking} />
          <LevelsSection onSelectLevel={handleOpenBooking} />
          <ScheduleSection onReserveClass={handleOpenBooking} />
          <EventsSection onBookEvent={handleOpenBooking} />
          <GalleryCarouselSection />
          <TestimonialsAndFaqSection />
          <CtaMarqueeSection onOpenBooking={handleOpenBooking} />
        </main>

        <ContactFooter onOpenBooking={handleOpenBooking} />

        <FloatingWhatsApp onClick={() => handleOpenBooking()} />

        <BookingModal
          isOpen={modalOpen}
          initialOption={presetBooking}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
