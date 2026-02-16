import React from 'react';
import Icon from '../../../components/AppIcon';

const ValuePropositionCard = ({ icon, title, description, metrics }) => {
  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm transition-smooth hover-lift">
      <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 md:mb-5 lg:mb-6">
        <Icon name={icon} size={24} color="var(--color-primary)" className="md:w-7 md:h-7 lg:w-8 lg:h-8" />
      </div>
      <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mb-3 md:mb-4 font-heading">
        {title}
      </h3>
      <p className="text-surface-foreground mb-4 md:mb-5 lg:mb-6 text-sm md:text-base">
        {description}
      </p>
      {metrics && (
        <div className="space-y-2 md:space-y-3">
          {metrics?.map((metric, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
              <span className="text-sm md:text-base text-foreground font-medium">{metric}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ValuePropositionCard;