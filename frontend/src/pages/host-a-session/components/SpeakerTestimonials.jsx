import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SpeakerTestimonials = () => {
  const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Junior Developer",
    tier: "Practice",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_101904fc7-1763294024485.png",
    imageAlt: "Professional headshot of Indian woman with long black hair wearing blue blazer and white shirt smiling confidently",
    quote: "CommonGround gave me the confidence to speak at tech conferences. Starting with Practice tier sessions helped me refine my content and delivery in a supportive environment.",
    rating: 5,
    sessionsCompleted: 5
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Founder, CodeCraft Academy",
    tier: "Market",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18c23f11e-1763293073674.png",
    imageAlt: "Professional headshot of Indian man with short black hair and beard wearing gray suit and glasses looking professional",
    quote: "We acquired 47 students from just 3 sessions at CommonGround. The ROI is incredible compared to traditional marketing channels. Highly recommend for early-stage startups.",
    rating: 5,
    sessionsCompleted: 8
  },
  {
    id: 3,
    name: "Ananya Reddy",
    role: "Staff Engineer, Tech Giant",
    tier: "Headliner",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1080cd3cc-1763296113306.png",
    imageAlt: "Professional headshot of Indian woman with shoulder-length black hair wearing black blazer and red scarf smiling warmly",
    quote: "I love mentoring young professionals, and CommonGround makes it easy. The stipend is fair, the audience is engaged, and I get to give back to the community on my own schedule.",
    rating: 5,
    sessionsCompleted: 12
  }];


  return (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Hear from Our Speakers
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-surface-foreground max-w-3xl mx-auto">
            Join hundreds of speakers who have built their brand, marketed their products, and shared their expertise through CommonGround.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-surface rounded-xl p-6 md:p-8 border border-border shadow-sm transition-smooth hover-lift">

              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                  <Image
                  src={testimonial?.image}
                  alt={testimonial?.imageAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-semibold text-foreground truncate">
                    {testimonial?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground truncate">{testimonial?.role}</p>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mt-1">
                    <Icon name="Award" size={12} />
                    {testimonial?.tier}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial?.rating)]?.map((_, i) =>
              <Icon key={i} name="Star" size={16} color="var(--color-accent)" />
              )}
              </div>

              <p className="text-surface-foreground mb-4 line-clamp-4">
                "{testimonial?.quote}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                  <span className="font-data">{testimonial?.sessionsCompleted} sessions</span>
                </div>
                <Icon name="Quote" size={24} color="var(--color-muted)" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default SpeakerTestimonials;