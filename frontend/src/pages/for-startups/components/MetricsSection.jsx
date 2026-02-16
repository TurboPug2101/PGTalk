import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsSection = () => {
  const metrics = [
    {
      icon: 'Users',
      value: '5,000+',
      label: 'Active PG Residents',
      description: 'Across Bangalore'
    },
    {
      icon: 'TrendingUp',
      value: '22-28',
      label: 'Age Range',
      description: 'Young Professionals'
    },
    {
      icon: 'Briefcase',
      value: '85%',
      label: 'Tech Sector',
      description: 'Working in Startups'
    },
    {
      icon: 'IndianRupee',
      value: '₹40K+',
      label: 'Avg. Income',
      description: 'Monthly Disposable'
    },
    {
      icon: 'Target',
      value: '20%',
      label: 'Conversion Rate',
      description: 'Demo to Signup'
    },
    {
      icon: 'Calendar',
      value: '150+',
      label: 'Events Monthly',
      description: 'Across Network'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
      {metrics?.map((metric, index) => (
        <div
          key={index}
          className="bg-surface rounded-xl p-5 md:p-6 lg:p-8 border border-border shadow-sm transition-smooth hover-lift text-center"
        >
          <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3 md:mb-4">
            <Icon name={metric?.icon} size={24} color="var(--color-accent)" className="md:w-7 md:h-7 lg:w-8 lg:h-8" />
          </div>
          <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 md:mb-3 font-data">
            {metric?.value}
          </div>
          <div className="text-base md:text-lg font-semibold text-foreground mb-1 md:mb-2 font-heading">
            {metric?.label}
          </div>
          <div className="text-xs md:text-sm text-muted-foreground">
            {metric?.description}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsSection;