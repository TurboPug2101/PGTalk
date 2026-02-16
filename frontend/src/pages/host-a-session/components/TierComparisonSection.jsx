import React from 'react';
import TierCard from '../../../components/ui/TierCard';

const TierComparisonSection = ({ onApplyClick }) => {
  const tiers = [
    {
      tier: 'Practice',
      title: 'Build Your Speaking Portfolio',
      description: 'Perfect for junior developers and students looking to gain speaking experience in a supportive environment.',
      benefits: [
        'Practice public speaking with live audience feedback',
        'Build your professional portfolio with recorded sessions',
        'Network with fellow tech professionals in intimate settings',
        'Receive constructive feedback from experienced speakers',
        'Access to speaker training resources and mentorship',
        'Certificate of completion for your resume',
        'Opportunity to progress to Market tier after 3 sessions',
        'Free access to all CommonGround events for 3 months'
      ],
      price: 'Free',
      isPopular: false
    },
    {
      tier: 'Market',
      title: 'Promote Your Product or Service',
      description: 'Ideal for founders, coaches, and creators seeking direct access to young professionals for product demos and service marketing.',
      benefits: [
        'Direct access to 50-100 qualified leads per session',
        'Product demo opportunities with engaged audience',
        'Lead capture forms and follow-up contact information',
        'Social media promotion across CommonGround channels',
        'Post-session survey data and attendee feedback',
        'Opportunity to offer exclusive discounts to attendees',
        'Video recording for marketing and content repurposing',
        'Priority booking for high-traffic PG locations',
        'Access to attendee demographics and interest data',
        'Quarterly performance reports with conversion metrics'
      ],
      price: '₹2,500',
      isPopular: true
    },
    {
      tier: 'Headliner',
      title: 'Share Your Expertise & Earn',
      description: 'Designed for senior industry experts (Staff Engineers, Senior PMs) willing to share knowledge and mentor the next generation.',
      benefits: [
        'Earn ₹5,000-₹10,000 stipend per 90-minute session',
        'Flexible scheduling around your availability',
        'Professional video production and editing services',
        'Content ownership rights for personal branding',
        'LinkedIn promotion and professional recognition',
        'Opportunity to mentor aspiring professionals',
        'Access to exclusive speaker network and events',
        'Priority consideration for corporate workshop opportunities',
        'Quarterly speaking engagement packages available',
        'Travel and accommodation support for multi-city tours'
      ],
      price: '₹5,000-₹10,000',
      isPopular: false
    }
  ];

  return (
    <section className="w-full bg-surface py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Speaker Tier
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-surface-foreground max-w-3xl mx-auto">
            Whether you're building experience, marketing your product, or sharing expertise, we have the perfect tier for your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {tiers?.map((tier) => (
            <TierCard
              key={tier?.tier}
              tier={tier?.tier}
              title={tier?.title}
              description={tier?.description}
              benefits={tier?.benefits}
              price={tier?.price}
              isPopular={tier?.isPopular}
              onApply={onApplyClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TierComparisonSection;