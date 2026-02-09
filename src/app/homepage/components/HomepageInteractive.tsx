'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import HeroSection from './HeroSection';
import CrisisResourcesBar from './CrisisResourcesBar';
import ServicesOverview from './ServicesOverview';
import TrustSignals from './TrustSignals';
import TestimonialsSection from './TestimonialsSection';
import ResourcesPreview from './ResourcesPreview';
import AboutPreview from './AboutPreview';
import CTASection from './CTASection';
import Footer from './Footer';
import CrisisModal from './CrisisModal';
import Icon from '@/components/ui/AppIcon';

export default function HomepageInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHydrated]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCrisisClick = () => {
    setIsCrisisModalOpen(true);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card shadow-md"></div>
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-muted rounded w-3/4"></div>
            <div className="h-6 bg-muted rounded w-1/2"></div>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3]?.map((i) => (
                <div key={i} className="h-64 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <CrisisResourcesBar onCrisisClick={handleCrisisClick} />
        <HeroSection onCrisisClick={handleCrisisClick} />
        <ServicesOverview />
        <TrustSignals />
        <AboutPreview />
        <TestimonialsSection />
        <ResourcesPreview />
        <CTASection />
      </main>
      
      <Footer />
      
      <CrisisModal 
        isOpen={isCrisisModalOpen} 
        onClose={() => setIsCrisisModalOpen(false)} 
      />
      
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-warm-lg transition-gentle hover:scale-110 hover:shadow-brand"
          aria-label="Volver arriba"
        >
          <Icon name="ArrowUpIcon" size={24} />
        </button>
      )}
      
      <button
        onClick={handleCrisisClick}
        className="fixed bottom-24 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-error text-error-foreground shadow-warm-lg transition-gentle hover:scale-110 animate-pulse"
        aria-label="Abrir recursos de crisis"
      >
        <Icon name="PhoneIcon" size={24} variant="solid" />
      </button>
    </div>
  );
}