import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SpeakerInfo = ({ speaker }) => {
  const getTierColor = (tier) => {
    const colors = {
      'Practice': 'bg-secondary/10 text-secondary border-secondary/20',
      'Market': 'bg-primary/10 text-primary border-primary/20',
      'Headliner': 'bg-accent/10 text-accent border-accent/20'
    };
    return colors?.[tier] || 'bg-muted text-muted-foreground border-border';
  };

  const getTierIcon = (tier) => {
    const icons = {
      'Practice': 'Sparkles',
      'Market': 'TrendingUp',
      'Headliner': 'Award'
    };
    return icons?.[tier] || 'Star';
  };

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm">
      <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">About the Speaker</h2>
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-6">
        <div className="flex-shrink-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden bg-muted">
            <Image 
              src={speaker?.image} 
              alt={speaker?.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h3 className="text-xl md:text-2xl font-semibold text-foreground">{speaker?.name}</h3>
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getTierColor(speaker?.tier)}`}>
              <Icon name={getTierIcon(speaker?.tier)} size={14} />
              {speaker?.tier} Speaker
            </span>
          </div>

          <p className="text-base md:text-lg text-primary font-medium mb-3">{speaker?.title}</p>
          <p className="text-sm md:text-base text-muted-foreground mb-4">{speaker?.company}</p>

          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-2 text-sm md:text-base text-surface-foreground">
              <Icon name="Briefcase" size={16} />
              <span>{speaker?.experience} years experience</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-surface-foreground">
              <Icon name="Users" size={16} />
              <span>{speaker?.sessionsHosted} sessions hosted</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-surface-foreground">
              <Icon name="Star" size={16} />
              <span className="font-data">{speaker?.rating}/5.0</span>
            </div>
          </div>

          <p className="text-sm md:text-base text-surface-foreground leading-relaxed">
            {speaker?.bio}
          </p>
        </div>
      </div>
      <div className="border-t border-border pt-6">
        <h4 className="text-base md:text-lg font-semibold text-foreground mb-4">Areas of Expertise</h4>
        <div className="flex flex-wrap gap-2">
          {speaker?.expertise?.map((skill, index) => (
            <span 
              key={index}
              className="px-3 py-1.5 bg-muted text-muted-foreground rounded-lg text-sm md:text-base"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeakerInfo;