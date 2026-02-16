import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudyCard = ({ 
  companyName, 
  companyLogo, 
  companyLogoAlt,
  industry, 
  testimonial, 
  results, 
  founderName, 
  founderImage,
  founderImageAlt,
  founderTitle 
}) => {
  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm transition-smooth">
      <div className="flex items-start justify-between gap-4 mb-4 md:mb-5 lg:mb-6">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <Image 
              src={companyLogo} 
              alt={companyLogoAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="text-base md:text-lg lg:text-xl font-semibold text-foreground font-heading">
              {companyName}
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground">{industry}</p>
          </div>
        </div>
        <Icon name="Quote" size={32} color="var(--color-primary)" className="opacity-20 flex-shrink-0" />
      </div>
      <p className="text-sm md:text-base text-surface-foreground mb-6 md:mb-7 lg:mb-8 italic">
        "{testimonial}"
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 lg:gap-6 mb-6 md:mb-7 lg:mb-8 pb-6 md:pb-7 lg:pb-8 border-b border-border">
        {results?.map((result, index) => (
          <div key={index} className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1 md:mb-2 font-data">
              {result?.value}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">{result?.label}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 md:gap-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
          <Image 
            src={founderImage} 
            alt={founderImageAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm md:text-base font-medium text-foreground">{founderName}</p>
          <p className="text-xs md:text-sm text-muted-foreground">{founderTitle}</p>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;