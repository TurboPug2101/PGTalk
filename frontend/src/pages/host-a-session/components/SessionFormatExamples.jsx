import React from 'react';
import Icon from '../../../components/AppIcon';

const SessionFormatExamples = () => {
  const formats = [
    {
      id: 1,
      icon: 'Presentation',
      title: 'Tech Talks & Workshops',
      duration: '60-90 minutes',
      description: 'Deep-dive technical sessions on frameworks, tools, or best practices with hands-on coding exercises.',
      examples: [
        'Building Scalable APIs with Node.js',
        'Introduction to Machine Learning with Python',
        'React Performance Optimization Techniques'
      ],
      idealFor: 'Practice & Headliner tiers'
    },
    {
      id: 2,
      icon: 'Lightbulb',
      title: 'Product Demos & Launches',
      duration: '45-60 minutes',
      description: 'Interactive product demonstrations with live Q&A and exclusive discount offers for attendees.',
      examples: [
        'SaaS Tool Demo: Project Management Made Easy',
        'Fitness App Launch: Track Your Health Goals',
        'EdTech Platform: Learn Coding Interactively'
      ],
      idealFor: 'Market tier'
    },
    {
      id: 3,
      icon: 'Users',
      title: 'Career & Networking Sessions',
      duration: '60 minutes',
      description: 'Career guidance, resume reviews, and networking opportunities with industry professionals.',
      examples: [
        'Breaking into Product Management',
        'Salary Negotiation Strategies for Developers',
        'Building Your Personal Brand on LinkedIn'
      ],
      idealFor: 'All tiers'
    },
    {
      id: 4,
      icon: 'Code',
      title: 'Mini-Hackathons & Challenges',
      duration: '2-3 hours',
      description: 'Collaborative coding challenges with prizes and recognition for top performers.',
      examples: [
        'Build a Chrome Extension in 2 Hours',
        'API Integration Challenge',
        'UI/UX Design Sprint'
      ],
      idealFor: 'Practice & Headliner tiers'
    }
  ];

  return (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Session Format Examples
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-surface-foreground max-w-3xl mx-auto">
            Get inspired by popular session formats that resonate with our audience. Choose what fits your expertise and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {formats?.map((format) => (
            <div
              key={format?.id}
              className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm transition-smooth hover-lift"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={format?.icon} size={24} color="var(--color-primary)" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {format?.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span className="font-data">{format?.duration}</span>
                  </div>
                </div>
              </div>

              <p className="text-surface-foreground mb-4">
                {format?.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Icon name="Sparkles" size={14} />
                  Example Topics:
                </h4>
                <ul className="space-y-2">
                  {format?.examples?.map((example, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-surface-foreground"
                    >
                      <Icon name="Check" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                  <Icon name="Award" size={12} />
                  {format?.idealFor}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/20">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="Lightbulb" size={24} color="var(--color-primary)" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Have a Unique Format in Mind?
              </h3>
              <p className="text-surface-foreground">
                We're always open to creative session ideas! Share your concept in the application form, and we'll work with you to make it happen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SessionFormatExamples;