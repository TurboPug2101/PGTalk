import React, { useState, useEffect } from 'react';
import PublicHeader from '../../components/ui/PublicHeader';
import HeroSection from './components/HeroSection';
import TierComparisonSection from './components/TierComparisonSection';
import SessionFormatExamples from './components/SessionFormatExamples';
import SpeakerTestimonials from './components/SpeakerTestimonials';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import ApplicationFormModal from './components/ApplicationFormModal';

const HostASession = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('Practice');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleApplyClick = (tier) => {
    setSelectedTier(tier);
    setIsModalOpen(true);
  };

  const handleGetStartedClick = () => {
    const tierSection = document.getElementById('tier-section');
    if (tierSection) {
      tierSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="w-full">
        <HeroSection onGetStartedClick={handleGetStartedClick} />

        <div id="tier-section">
          <TierComparisonSection onApplyClick={handleApplyClick} />
        </div>

        <SessionFormatExamples />

        <SpeakerTestimonials />

        <FAQSection />

        <CTASection onApplyClick={() => handleApplyClick('Practice')} />
      </main>
      <ApplicationFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedTier={selectedTier}
      />
      <footer className="w-full bg-surface border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date()?.getFullYear()} CommonGround. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="mailto:speakers@commonground.in"
                className="text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Contact Us
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Speaker Guidelines
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HostASession;