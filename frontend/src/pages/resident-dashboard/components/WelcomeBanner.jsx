import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeBanner = ({ userName, pgName, upcomingCount }) => {
  const currentHour = new Date()?.getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-xl p-6 md:p-8 border border-primary/20 shadow-lg">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
            {greeting}, {userName}! 👋
          </h1>
          <p className="text-surface-foreground text-base md:text-lg mb-4">
            Welcome to your exclusive event feed at <span className="font-semibold text-primary">{pgName}</span>
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2 text-sm md:text-base">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <p className="font-semibold text-foreground font-data">{upcomingCount}</p>
                <p className="text-xs text-muted-foreground">Upcoming Events</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={20} color="var(--color-secondary)" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Location-Based</p>
                <p className="text-xs text-muted-foreground">Events Near You</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={20} color="var(--color-accent)" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Community</p>
                <p className="text-xs text-muted-foreground">Connect Locally</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className="w-full lg:w-48 h-32 bg-primary/5 rounded-lg flex items-center justify-center border border-primary/10">
            <Icon name="Sparkles" size={48} color="var(--color-primary)" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;