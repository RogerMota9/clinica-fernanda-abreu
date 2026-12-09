import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ResultsSection } from './components/ResultsSection';
import { TreatmentsSection } from './components/TreatmentsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FBF8F6] text-[#2B2321]">
        <Header />

        <main>
          <HeroSection />
          <AboutSection />
          <TreatmentsSection />
          <ResultsSection />
          <BookingSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
