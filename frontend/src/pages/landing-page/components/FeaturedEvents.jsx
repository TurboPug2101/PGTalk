import React, { useState, useEffect } from 'react';
import EventCard from '../../../components/ui/EventCard';
import { eventsAPI } from '../../../utils/api';

const FeaturedEvents = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        // Fetch events for the default PG location (HSR-502)
        const response = await eventsAPI.getEventsByPG('HSR-502');
        
        // Transform backend data to match frontend expectations
        const transformedEvents = response.events.map(event => ({
          id: event.id,
          title: event.title,
          description: event.description,
          category: event.category,
          date: new Date(event.date).toISOString().split('T')[0],
          time: '6:00 PM - 8:00 PM', // Backend doesn't have time yet
          location: response.pg.address || 'Bengaluru',
          speakerName: 'Featured Speaker',
          speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ee845b54-1763296778511.png",
          speakerImageAlt: 'Event speaker',
          attendeeCount: 0,
          maxAttendees: 30,
          isRsvped: false
        }));
        
        setFeaturedEvents(transformedEvents);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        setError(err.message);
        setFeaturedEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleRsvp = (eventId, status) => {
    console.log(`Event ${eventId} RSVP status changed to: ${status}`);
  };


  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm md:text-base font-medium mb-6">
            <span>Upcoming Events</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured This Week
          </h2>
          <p className="text-base md:text-lg text-surface-foreground max-w-3xl mx-auto">
            Join exclusive events happening at PG locations near you. From industry experts to hands-on workshops.
          </p>
        </div>

        {loading && (
          <div className="text-center py-12">
            <p className="text-surface-foreground">Loading events...</p>
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 text-center">
            <p className="text-destructive">Failed to load events: {error}</p>
          </div>
        )}

        {!loading && !error && featuredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-surface-foreground">No events scheduled at this location yet.</p>
          </div>
        )}

        {!loading && !error && featuredEvents.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {featuredEvents?.map((event) =>
            <EventCard
              key={event?.id}
              id={event?.id}
              title={event?.title}
              description={event?.description}
              category={event?.category}
              date={event?.date}
              time={event?.time}
              location={event?.location}
              speakerName={event?.speakerName}
              speakerImage={event?.speakerImage}
              attendeeCount={event?.attendeeCount}
              maxAttendees={event?.maxAttendees}
              isRsvped={event?.isRsvped}
              onRsvp={handleRsvp} />

            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedEvents;
