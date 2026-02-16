import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = ({ onApplyClick }) => {
  return (
    <section className="w-full bg-gradient-to-br from-primary via-primary/90 to-secondary py-12 md:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4">
            <Icon name="Rocket" size={32} color="white" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Share Your Expertise?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Join our community of speakers and make an impact on young professionals across Bangalore. Your next audience is waiting.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Button
            variant="default"
            size="lg"
            onClick={onApplyClick}
            className="bg-white text-primary hover:bg-white/90"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Apply Now
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10"
            iconName="Calendar"
            iconPosition="left"
          >
            Schedule a Call
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
          <div className="flex flex-col items-center gap-2">
            <Icon name="Clock" size={24} color="white" />
            <p className="text-white/90 text-sm">48-hour review</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Icon name="Shield" size={24} color="white" />
            <p className="text-white/90 text-sm">No upfront fees</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Icon name="Users" size={24} color="white" />
            <p className="text-white/90 text-sm">Engaged audience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;