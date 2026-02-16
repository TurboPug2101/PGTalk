import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PastEvents = ({ events }) => {
  const [showAll, setShowAll] = useState(false);
  const displayEvents = showAll ? events : events?.slice(0, 3);

  if (!events || events?.length === 0) {
    return null;
  }

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
            <Icon name="History" size={24} color="var(--color-muted-foreground)" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              Past Events
            </h2>
            <p className="text-sm text-muted-foreground">
              Your event history and attendance
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {displayEvents?.map((event) => (
          <div
            key={event?.id}
            className="flex flex-col md:flex-row gap-4 p-4 bg-card rounded-lg border border-border transition-smooth hover:shadow-md"
          >
            <div className="w-full md:w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <Image
                src={event?.image}
                alt={event?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-base md:text-lg font-semibold text-foreground line-clamp-1">
                  {event?.title}
                </h3>
                <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-1 bg-success/10 text-success rounded-full text-xs font-medium">
                  <Icon name="Check" size={12} />
                  Attended
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Icon name="Calendar" size={14} />
                  <span>{event?.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="MapPin" size={14} />
                  <span>{event?.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Users" size={14} />
                  <span className="font-data">{event?.attendees} attended</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                    <Image
                      src={event?.speakerImage}
                      alt={event?.speakerImageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm text-foreground">{event?.speakerName}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {events?.length > 3 && (
        <div className="mt-6 text-center">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            {showAll ? 'Show Less' : `Show ${events?.length - 3} More Events`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PastEvents;