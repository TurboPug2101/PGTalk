import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = ({ onGetStartedClick }) => {
  return (
    <section className="w-full bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Icon name="Sparkles" size={16} />
            <span>Join 200+ Speakers Across Bangalore</span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            Share Your Knowledge,
            <br />
            <span className="text-primary">Build Your Brand</span>
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-surface-foreground mb-8 max-w-3xl mx-auto">
            Whether you're practicing your first talk, marketing your product, or sharing expertise for a stipend, CommonGround connects you with engaged audiences in PG common areas across Bangalore.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              variant="default"
              size="lg"
              onClick={onGetStartedClick}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Apply to Speak
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="PlayCircle"
              iconPosition="left"
            >
              Watch Speaker Stories
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-8 border-t border-border">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="Users" size={24} color="var(--color-primary)" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-data">50-100</p>
              <p className="text-sm text-muted-foreground">Attendees per Session</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="MapPin" size={24} color="var(--color-secondary)" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-data">25+</p>
              <p className="text-sm text-muted-foreground">PG Locations</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="Star" size={24} color="var(--color-accent)" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-data">4.8/5</p>
              <p className="text-sm text-muted-foreground">Speaker Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;