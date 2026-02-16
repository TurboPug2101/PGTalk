import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PartnershipOfferingCard = ({ 
  icon, 
  title, 
  description, 
  features, 
  price, 
  priceDescription,
  isPopular = false,
  onSelect 
}) => {
  return (
    <div className={`bg-surface rounded-xl p-6 md:p-8 border ${isPopular ? 'border-primary ring-2 ring-primary' : 'border-border'} shadow-sm transition-smooth hover-lift relative`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
            <Icon name="Star" size={12} />
            Most Popular
          </span>
        </div>
      )}
      <div className="flex items-start gap-4 mb-4 md:mb-5 lg:mb-6">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon name={icon} size={24} color="var(--color-secondary)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-2 font-heading">
            {title}
          </h3>
          <p className="text-sm md:text-base text-surface-foreground">
            {description}
          </p>
        </div>
      </div>
      <div className="mb-6 md:mb-7 lg:mb-8">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-data">
            {price}
          </span>
          <span className="text-sm md:text-base text-muted-foreground">{priceDescription}</span>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4 mb-6 md:mb-7 lg:mb-8">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-success/10 flex items-center justify-center mt-0.5">
              <Icon name="Check" size={14} color="var(--color-success)" />
            </div>
            <span className="text-sm md:text-base text-surface-foreground flex-1">{feature}</span>
          </div>
        ))}
      </div>
      <Button
        variant={isPopular ? 'default' : 'outline'}
        size="lg"
        fullWidth
        onClick={onSelect}
        iconName="ArrowRight"
        iconPosition="right"
      >
        Get Started
      </Button>
    </div>
  );
};

export default PartnershipOfferingCard;