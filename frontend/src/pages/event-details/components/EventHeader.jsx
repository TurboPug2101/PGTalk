import React from 'react';
import Icon from '../../../components/AppIcon';

const EventHeader = ({ event }) => {
  const getCategoryColor = (category) => {
    const colors = {
      'Tech & Career': 'bg-primary/10 text-primary border-primary/20',
      'Social & Chill': 'bg-secondary/10 text-secondary border-secondary/20',
      'Life Ops': 'bg-accent/10 text-accent border-accent/20'
    };
    return colors?.[category] || 'bg-muted text-muted-foreground border-border';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Tech & Career': 'Code',
      'Social & Chill': 'Coffee',
      'Life Ops': 'Briefcase'
    };
    return icons?.[category] || 'Tag';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-IN', { 
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 lg:p-10 border border-border shadow-sm">
      <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
        <span className={`inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-sm md:text-base font-medium border ${getCategoryColor(event?.category)}`}>
          <Icon name={getCategoryIcon(event?.category)} size={16} />
          {event?.category}
        </span>
        {event?.isFeatured && (
          <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-sm md:text-base font-medium bg-success/10 text-success border border-success/20">
            <Icon name="Star" size={16} />
            Featured Event
          </span>
        )}
      </div>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 md:mb-6">
        {event?.title}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Icon name="Calendar" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-1">Date</p>
            <p className="text-sm md:text-base font-medium text-foreground">{formatDate(event?.date)}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
            <Icon name="Clock" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-1">Time</p>
            <p className="text-sm md:text-base font-medium text-foreground">{event?.time}</p>
            <p className="text-xs md:text-sm text-muted-foreground">{event?.duration}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <Icon name="MapPin" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-1">Location</p>
            <p className="text-sm md:text-base font-medium text-foreground">{event?.location}</p>
            <p className="text-xs md:text-sm text-muted-foreground">{event?.venue}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
            <Icon name="Users" size={20} color="var(--color-success)" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-1">Capacity</p>
            <p className="text-sm md:text-base font-medium text-foreground font-data">
              {event?.attendeeCount}/{event?.maxAttendees}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {event?.maxAttendees - event?.attendeeCount} spots left
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventHeader;