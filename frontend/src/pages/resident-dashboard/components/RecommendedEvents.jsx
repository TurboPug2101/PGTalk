import React from 'react';
import Icon from '../../../components/AppIcon';
import EventCard from '../../../components/ui/EventCard';

const RecommendedEvents = ({ events, onRsvp }) => {
  if (!events || events?.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl p-6 md:p-8 border border-accent/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Sparkles" size={24} color="var(--color-accent)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-foreground">
            Recommended For You
          </h2>
          <p className="text-sm text-muted-foreground">
            Based on your interests and past attendance
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {events?.map((event) => (
          <EventCard
            key={event?.id}
            {...event}
            onRsvp={onRsvp}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendedEvents;