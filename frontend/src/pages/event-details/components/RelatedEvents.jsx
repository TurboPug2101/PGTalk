import React from 'react';
import EventCard from '../../../components/ui/EventCard';

const RelatedEvents = ({ events, onRsvp }) => {
  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm">
      <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">You Might Also Like</h2>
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

export default RelatedEvents;