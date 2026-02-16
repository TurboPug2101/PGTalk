import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const TierCard = ({ 
  tier, 
  title, 
  description, 
  benefits = [],
  price,
  isPopular = false,
  onApply
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleApply = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      if (onApply) {
        onApply(tier);
      }
    }, 800);
  };

  const getTierColor = (tierName) => {
    const colors = {
      'Practice': 'bg-secondary/10 text-secondary',
      'Market': 'bg-primary/10 text-primary',
      'Headliner': 'bg-accent/10 text-accent'
    };
    return colors?.[tierName] || 'bg-muted text-muted-foreground';
  };

  const getTierIcon = (tierName) => {
    const icons = {
      'Practice': 'Sparkles',
      'Market': 'TrendingUp',
      'Headliner': 'Award'
    };
    return icons?.[tierName] || 'Star';
  };

  return (
    <div className={`tier-card ${isPopular ? 'ring-2 ring-primary' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
            <Icon name="Star" size={12} />
            Most Popular
          </span>
        </div>
      )}
      <div className="tier-card-header">
        <span className={`tier-card-badge ${getTierColor(tier)}`}>
          <Icon name={getTierIcon(tier)} size={16} />
          {tier}
        </span>
        <h3 className="tier-card-title">{title}</h3>
        <p className="tier-card-description">{description}</p>
        {price && (
          <div className="mt-4">
            <span className="text-3xl font-bold text-foreground font-data">{price}</span>
            <span className="text-muted-foreground ml-2">per session</span>
          </div>
        )}
      </div>
      <div className="tier-card-benefits">
        {benefits?.slice(0, isExpanded ? benefits?.length : 4)?.map((benefit, index) => (
          <div key={index} className="tier-card-benefit">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-success/10 flex items-center justify-center">
              <Icon name="Check" size={14} color="var(--color-success)" />
            </div>
            <span>{benefit}</span>
          </div>
        ))}
        
        {benefits?.length > 4 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm text-primary font-medium transition-smooth hover:text-primary/80 mt-2"
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
            {isExpanded ? 'Show less' : `Show ${benefits?.length - 4} more benefits`}
          </button>
        )}
      </div>
      <div className="tier-card-footer">
        <Button
          variant={isPopular ? 'default' : 'outline'}
          size="lg"
          fullWidth
          onClick={handleApply}
          loading={isLoading}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Apply for {tier}
        </Button>
      </div>
    </div>
  );
};

export default TierCard;