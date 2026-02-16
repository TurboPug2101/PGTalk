import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RSVPSection = ({ event, onRSVP, onWaitlist, onCalendarExport }) => {
  const [isRSVPed, setIsRSVPed] = useState(false);
  const [isWaitlisted, setIsWaitlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isFull = event?.attendeeCount >= event?.maxAttendees;
  const spotsLeft = event?.maxAttendees - event?.attendeeCount;

  const handleRSVP = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsRSVPed(true);
      setIsLoading(false);
      if (onRSVP) onRSVP(event?.id);
    }, 800);
  };

  const handleWaitlist = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsWaitlisted(true);
      setIsLoading(false);
      if (onWaitlist) onWaitlist(event?.id);
    }, 800);
  };

  const handleCalendarExport = () => {
    if (onCalendarExport) onCalendarExport(event);
  };

  const handleShare = (platform) => {
    const url = window.location?.href;
    const text = `Check out this event: ${event?.title}`;
    
    const shareUrls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };

    window.open(shareUrls?.[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm sticky top-24">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl md:text-2xl font-semibold text-foreground">Registration</h3>
          {!isFull && (
            <span className="text-sm md:text-base font-medium text-success">
              {spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left
            </span>
          )}
        </div>

        {event?.price ? (
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl md:text-4xl font-bold text-foreground font-data">₹{event?.price}</span>
            <span className="text-sm md:text-base text-muted-foreground">per person</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl md:text-3xl font-bold text-success">FREE</span>
            <Icon name="Gift" size={24} color="var(--color-success)" />
          </div>
        )}

        {isFull && (
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <Icon name="AlertCircle" size={20} className="flex-shrink-0 mt-0.5 text-warning" />
              <div>
                <p className="text-sm md:text-base font-medium text-warning mb-1">Event Full</p>
                <p className="text-xs md:text-sm text-surface-foreground">Join the waitlist to be notified if spots open up</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-3 mb-6">
        {!isRSVPed && !isFull && (
          <Button
            variant="default"
            size="lg"
            fullWidth
            onClick={handleRSVP}
            loading={isLoading}
            iconName="Check"
            iconPosition="left"
          >
            RSVP Now
          </Button>
        )}

        {isRSVPed && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Icon name="CheckCircle" size={24} color="var(--color-success)" />
              <div>
                <p className="text-sm md:text-base font-medium text-success">You're Registered!</p>
                <p className="text-xs md:text-sm text-surface-foreground">See you at the event</p>
              </div>
            </div>
          </div>
        )}

        {isFull && !isWaitlisted && (
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleWaitlist}
            loading={isLoading}
            iconName="Clock"
            iconPosition="left"
          >
            Join Waitlist
          </Button>
        )}

        {isWaitlisted && (
          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Icon name="Clock" size={24} color="var(--color-secondary)" />
              <div>
                <p className="text-sm md:text-base font-medium text-secondary">On Waitlist</p>
                <p className="text-xs md:text-sm text-surface-foreground">We'll notify you if spots open</p>
              </div>
            </div>
          </div>
        )}

        {(isRSVPed || isWaitlisted) && (
          <Button
            variant="outline"
            size="default"
            fullWidth
            onClick={handleCalendarExport}
            iconName="Calendar"
            iconPosition="left"
          >
            Add to Calendar
          </Button>
        )}
      </div>
      <div className="border-t border-border pt-6">
        <h4 className="text-sm md:text-base font-semibold text-foreground mb-3">Share this event</h4>
        <div className="flex gap-2">
          <button
            onClick={() => handleShare('whatsapp')}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366]/10 text-[#25D366] rounded-lg transition-smooth hover:bg-[#25D366]/20"
          >
            <Icon name="MessageCircle" size={18} />
            <span className="text-sm font-medium hidden md:inline">WhatsApp</span>
          </button>
          <button
            onClick={() => handleShare('twitter')}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1DA1F2]/10 text-[#1DA1F2] rounded-lg transition-smooth hover:bg-[#1DA1F2]/20"
          >
            <Icon name="Twitter" size={18} />
            <span className="text-sm font-medium hidden md:inline">Twitter</span>
          </button>
          <button
            onClick={() => handleShare('linkedin')}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A66C2]/10 text-[#0A66C2] rounded-lg transition-smooth hover:bg-[#0A66C2]/20"
          >
            <Icon name="Linkedin" size={18} />
            <span className="text-sm font-medium hidden md:inline">LinkedIn</span>
          </button>
        </div>
      </div>
      <div className="border-t border-border pt-6 mt-6">
        <div className="flex items-start gap-3 text-xs md:text-sm text-muted-foreground">
          <Icon name="Info" size={16} className="flex-shrink-0 mt-0.5" />
          <p>By registering, you agree to attend the event at the scheduled time. Please cancel at least 24 hours in advance if you cannot make it.</p>
        </div>
      </div>
    </div>
  );
};

export default RSVPSection;