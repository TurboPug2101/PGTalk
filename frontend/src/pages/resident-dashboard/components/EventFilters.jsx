import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventFilters = ({ 
  selectedCategory, 
  onCategoryChange, 
  selectedSort, 
  onSortChange,
  onClearFilters 
}) => {
  const categories = [
    { id: 'all', label: 'All Events', icon: 'Grid' },
    { id: 'tech', label: 'Tech & Career', icon: 'Code' },
    { id: 'social', label: 'Social & Chill', icon: 'Coffee' },
    { id: 'life', label: 'Life Ops', icon: 'Heart' }
  ];

  const sortOptions = [
    { id: 'date', label: 'By Date', icon: 'Calendar' },
    { id: 'popular', label: 'Most Popular', icon: 'TrendingUp' },
    { id: 'capacity', label: 'Spots Available', icon: 'Users' }
  ];

  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <Icon name="Filter" size={16} />
            Filter by Category
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => onCategoryChange(category?.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  selectedCategory === category?.id
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={category?.icon} size={16} />
                {category?.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border lg:pl-6">
          <div className="flex-1 lg:flex-initial">
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Icon name="ArrowUpDown" size={16} />
              Sort by
            </h3>
            <div className="flex flex-wrap gap-2">
              {sortOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => onSortChange(option?.id)}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                    selectedSort === option?.id
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-card text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={option?.icon} size={14} />
                  {option?.label}
                </button>
              ))}
            </div>
          </div>

          {(selectedCategory !== 'all' || selectedSort !== 'date') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              className="mt-7"
            >
              Clear
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventFilters;