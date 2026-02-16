import React from 'react';
import PublicHeader from '../../components/ui/PublicHeader';
import HeroSection from './components/HeroSection';
import FeaturedEvents from './components/FeaturedEvents';
import SpeakerTiers from './components/SpeakerTiers';
import TrustSignals from './components/TrustSignals';
import CampusTourCTA from './components/CampusTourCTA';
import Footer from './components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      
      <main>
        <HeroSection />
        <FeaturedEvents />
        <SpeakerTiers />
        <TrustSignals />
        <CampusTourCTA />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;