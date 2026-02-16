import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ type, onAction }) => {
  const states = {
    noEvents: {
      icon: 'Calendar',
      title: 'No Events Found',
      description: 'There are no events matching your current filters. Try adjusting your search criteria or check back later for new events.',
      actionLabel: 'Clear Filters',
      actionIcon: 'RefreshCw'
    },
    noUpcoming: {
      icon: 'Clock',
      title: 'No Upcoming Events',
      description: 'You don\'t have any upcoming events at the moment. Browse available events and RSVP to join exciting sessions in your community.',
      actionLabel: 'Browse Events',
      actionIcon: 'Search'
    },
    noPast: {
      icon: 'History',
      title: 'No Past Events',
      description: 'You haven\'t attended any events yet. Start your journey by RSVPing to upcoming sessions and building your network.',
      actionLabel: 'View Upcoming',
      actionIcon: 'ArrowRight'
    }
  };

  const state = states?.[type] || states?.noEvents;

  return (
    <div className="bg-surface rounded-xl p-8 md:p-12 border border-border text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name={state?.icon} size={32} color="var(--color-muted-foreground)" />
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
          {state?.title}
        </h3>
        <p className="text-surface-foreground mb-6 max-w-sm mx-auto">
          {state?.description}
        </p>
        {onAction && (
          <Button
            variant="default"
            onClick={onAction}
            iconName={state?.actionIcon}
            iconPosition="right"
          >
            {state?.actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;