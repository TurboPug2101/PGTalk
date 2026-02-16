import React from 'react';
import Icon from '../../../components/AppIcon';

const EventDescription = ({ event }) => {
  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm">
      <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">Event Details</h2>
      <div className="space-y-6 md:space-y-8">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">Description</h3>
          <p className="text-sm md:text-base text-surface-foreground leading-relaxed whitespace-pre-line">
            {event?.description}
          </p>
        </div>

        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">What You'll Learn</h3>
          <ul className="space-y-3">
            {event?.learningObjectives?.map((objective, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-success/10 flex items-center justify-center mt-0.5">
                  <Icon name="Check" size={14} color="var(--color-success)" />
                </div>
                <span className="text-sm md:text-base text-surface-foreground">{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">Who Should Attend</h3>
          <p className="text-sm md:text-base text-surface-foreground leading-relaxed">
            {event?.targetAudience}
          </p>
        </div>

        {event?.prerequisites && event?.prerequisites?.length > 0 && (
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">Prerequisites</h3>
            <ul className="space-y-2">
              {event?.prerequisites?.map((prereq, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Icon name="ChevronRight" size={16} className="flex-shrink-0 mt-1 text-primary" />
                  <span className="text-sm md:text-base text-surface-foreground">{prereq}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {event?.materialsNeeded && event?.materialsNeeded?.length > 0 && (
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">What to Bring</h3>
            <ul className="space-y-2">
              {event?.materialsNeeded?.map((material, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Icon name="Package" size={16} className="flex-shrink-0 mt-1 text-secondary" />
                  <span className="text-sm md:text-base text-surface-foreground">{material}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {event?.postEventResources && (
          <div className="bg-primary/5 rounded-lg p-4 md:p-6 border border-primary/20">
            <div className="flex items-start gap-3">
              <Icon name="Gift" size={20} className="flex-shrink-0 mt-1 text-primary" />
              <div>
                <h4 className="text-base md:text-lg font-semibold text-foreground mb-2">Post-Event Resources</h4>
                <p className="text-sm md:text-base text-surface-foreground">{event?.postEventResources}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDescription;