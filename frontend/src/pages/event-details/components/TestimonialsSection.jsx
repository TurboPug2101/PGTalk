import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = ({ testimonials }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name={index < rating ? 'Star' : 'Star'}
        size={16}
        color={index < rating ? 'var(--color-accent)' : 'var(--color-muted)'}
        className={index < rating ? 'fill-current' : ''}
      />
    ));
  };

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm">
      <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">What Attendees Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {testimonials?.map((testimonial) => (
          <div 
            key={testimonial?.id}
            className="bg-card rounded-lg p-4 md:p-6 border border-border"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-muted flex-shrink-0">
                <Image 
                  src={testimonial?.avatar} 
                  alt={testimonial?.avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-base font-semibold text-foreground truncate">{testimonial?.name}</h4>
                <p className="text-xs md:text-sm text-muted-foreground truncate">{testimonial?.role}</p>
                <div className="flex items-center gap-1 mt-1">
                  {renderStars(testimonial?.rating)}
                </div>
              </div>
            </div>

            <p className="text-sm md:text-base text-surface-foreground leading-relaxed line-clamp-4">
              {testimonial?.comment}
            </p>

            <div className="flex items-center gap-2 mt-4 text-xs md:text-sm text-muted-foreground">
              <Icon name="Calendar" size={14} />
              <span>Attended {testimonial?.eventDate}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 md:mt-8 bg-primary/5 rounded-lg p-4 md:p-6 border border-primary/20">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="Star" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-foreground font-data">4.8/5.0</p>
              <p className="text-xs md:text-sm text-muted-foreground">Average rating</p>
            </div>
          </div>
          <div className="flex-1 text-sm md:text-base text-surface-foreground">
            Based on feedback from {testimonials?.length}+ attendees across previous sessions
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;