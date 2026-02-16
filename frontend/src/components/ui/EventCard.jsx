import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';
import Button from './Button';

const EventCard = ({ 
  id,
  title, 
  description, 
  category, 
  date, 
  time, 
  location, 
  speakerName,
  speakerImage,
  attendeeCount,
  maxAttendees,
  isRsvped = false,
  onRsvp
}) => {
  const [rsvpStatus, setRsvpStatus] = useState(isRsvped);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRsvp = async (e) => {
    e?.stopPropagation();
    setIsLoading(true);
    
    setTimeout(() => {
      setRsvpStatus(!rsvpStatus);
      setIsLoading(false);
      if (onRsvp) {
        onRsvp(id, !rsvpStatus);
      }
    }, 500);
  };

  const handleCardClick = () => {
    navigate('/event-details', { state: { eventId: id } });
  };

  const getCategoryColor = (cat) => {
    const colors = {
      'Networking': 'bg-primary/10 text-primary',
      'Workshop': 'bg-secondary/10 text-secondary',
      'Social': 'bg-accent/10 text-accent',
      'Professional': 'bg-success/10 text-success'
    };
    return colors?.[cat] || 'bg-muted text-muted-foreground';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div 
      className="event-card cursor-pointer"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e?.key === 'Enter' && handleCardClick()}
    >
      <div className="event-card-header">
        <div className="flex-1">
          <span className={`event-card-category ${getCategoryColor(category)}`}>
            <Icon name="Tag" size={14} />
            {category}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Users" size={16} />
          <span className="font-data">{attendeeCount}/{maxAttendees}</span>
        </div>
      </div>
      <h3 className="event-card-title">{title}</h3>
      <div className="event-card-meta">
        <div className="flex items-center gap-2">
          <Icon name="Calendar" size={16} />
          <span>{formatDate(date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Clock" size={16} />
          <span>{time}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="MapPin" size={16} />
          <span>{location}</span>
        </div>
      </div>
      <p className="event-card-description">{description}</p>
      <div className="event-card-footer">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
            <Image 
              src={speakerImage} 
              alt={speakerName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{speakerName}</p>
            <p className="text-xs text-muted-foreground">Speaker</p>
          </div>
        </div>

        <Button
          variant={rsvpStatus ? 'outline' : 'default'}
          size="default"
          onClick={handleRsvp}
          loading={isLoading}
          iconName={rsvpStatus ? 'Check' : 'Plus'}
          iconPosition="left"
        >
          {rsvpStatus ? 'RSVP\'d' : 'RSVP'}
        </Button>
      </div>
    </div>
  );
};

export default EventCard;