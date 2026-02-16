import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ stats }) => {
  const statCards = [
    {
      id: 'rsvped',
      label: 'Events RSVP\'d',
      value: stats?.rsvped,
      icon: 'CheckCircle',
      color: 'success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'attended',
      label: 'Events Attended',
      value: stats?.attended,
      icon: 'Award',
      color: 'primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'connections',
      label: 'Connections Made',
      value: stats?.connections,
      icon: 'Users',
      color: 'secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      id: 'hours',
      label: 'Learning Hours',
      value: stats?.hours,
      icon: 'Clock',
      color: 'accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {statCards?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-surface rounded-xl p-4 md:p-6 border border-border shadow-sm transition-smooth hover-lift"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 md:w-12 md:h-12 ${stat?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={stat?.icon} size={20} color={`var(--color-${stat?.color})`} />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-foreground font-data mb-1">
            {stat?.value}
          </p>
          <p className="text-xs md:text-sm text-muted-foreground">{stat?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;