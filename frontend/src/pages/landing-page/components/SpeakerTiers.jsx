import React from 'react';
import TierCard from '../../../components/ui/TierCard';

const SpeakerTiers = () => {
  const tiers = [
    {
      tier: 'Practice',
      title: 'Build Your Speaking Skills',
      description: 'Perfect for junior developers and students looking to gain speaking experience in a supportive environment.',
      benefits: [
        'Practice public speaking in intimate settings',
        'Receive constructive feedback from peers',
        'Build your personal brand and portfolio',
        'Network with fellow early-career professionals',
        'Free access to all CommonGround events',
        'Certificate of participation for your resume'
      ],
      price: 'Free',
      isPopular: false
    },
    {
      tier: 'Market',
      title: 'Promote Your Products',
      description: 'Ideal for founders, coaches, and creators who want to showcase their products or services to engaged audiences.',
      benefits: [
        'Direct access to 500+ young professionals',
        'Product demo opportunities during sessions',
        'Lead generation and customer acquisition',
        'Brand visibility across PG communities',
        'Post-event marketing materials and photos',
        'Dedicated promotion on our social channels',
        'Exclusive networking with startup founders',
        'Access to resident feedback and insights'
      ],
      price: '₹2,000',
      isPopular: true
    },
    {
      tier: 'Headliner',
      title: 'Share Your Expertise',
      description: 'For senior industry experts (Staff Engineers, Senior PMs) who want to give back to the community while earning a stipend.',
      benefits: [
        'Earn ₹5,000 stipend per session',
        'Share knowledge with eager learners',
        'Build thought leadership in your domain',
        'Professional recording of your session',
        'Featured speaker profile on our platform',
        'Priority scheduling and venue selection',
        'Dedicated event promotion and marketing',
        'Post-session content distribution rights',
        'Exclusive speaker community access'
      ],
      price: '₹5,000 Stipend',
      isPopular: false
    }
  ];

  const handleApply = (tier) => {
    console.log(`Application submitted for ${tier} tier`);
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm md:text-base font-medium mb-6">
            <span>For Speakers</span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Choose Your Speaking Journey
          </h2>
          <p className="text-base md:text-lg text-surface-foreground max-w-3xl mx-auto">
            Whether you're building skills, marketing products, or sharing expertise, we have the perfect tier for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {tiers?.map((tier, index) => (
            <TierCard
              key={index}
              tier={tier?.tier}
              title={tier?.title}
              description={tier?.description}
              benefits={tier?.benefits}
              price={tier?.price}
              isPopular={tier?.isPopular}
              onApply={handleApply}
            />
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Share Your Knowledge?
          </h3>
          <p className="text-base md:text-lg text-surface-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
            Join our community of speakers and make an impact on young professionals across Bangalore's PG communities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpeakerTiers;