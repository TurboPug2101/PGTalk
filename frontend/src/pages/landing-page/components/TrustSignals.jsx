
import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const pgPartners = [
  {
    name: 'Stanza Living',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ccd5eabd-1769633061284.png",
    logoAlt: 'Stanza Living modern co-living brand logo with blue and white color scheme'
  },
  {
    name: 'Zolo Stays',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_15b443d36-1769633066707.png",
    logoAlt: 'Zolo Stays contemporary PG accommodation brand logo with orange accent'
  },
  {
    name: 'Colive',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_12a41bcc6-1769633062283.png",
    logoAlt: 'Colive premium co-living space brand logo with green and white design'
  }];


  const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Software Engineer',
    company: 'Flipkart',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14172f3b5-1763301352044.png",
    imageAlt: 'Professional Indian woman with long black hair wearing blue blazer smiling confidently',
    content: 'Finally found a way to network without battling Bangalore traffic! The Industry Expert sessions have been game-changing for my career.',
    rating: 5
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Product Manager',
    company: 'Swiggy',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15e90c3d0-1763293909345.png",
    imageAlt: 'Young Indian man with short black hair in white shirt and glasses looking professional',
    content: 'The mini-hackathons are perfect for weekend skill-building. Met amazing people right in my PG common area!',
    rating: 5
  },
  {
    id: 3,
    name: 'Ananya Reddy',
    role: 'UX Designer',
    company: 'Razorpay',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_150f6571f-1763295390409.png",
    imageAlt: 'Professional Indian woman with shoulder-length hair wearing black top with warm smile',
    content: 'Love how convenient it is! No more wasting weekends in traffic. The Life Ops workshops have been incredibly helpful.',
    rating: 5
  }];


  return (
    <section className="py-12 md:py-16 lg:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Leading PG Brands
          </h2>
          <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
            Partnering with Bangalore's top co-living spaces to bring exclusive experiences to residents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {pgPartners?.map((partner, index) =>
          <div
            key={index}
            className="bg-card rounded-xl p-6 md:p-8 border border-border flex items-center justify-center transition-smooth hover-lift">

              <div className="w-full h-16 md:h-20 flex items-center justify-center">
                <Image
                src={partner?.logo}
                alt={partner?.logoAlt}
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-smooth" />

              </div>
            </div>
          )}
        </div>

        <div className="mb-12 md:mb-16">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8 md:mb-12">
            What Residents Are Saying
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials?.map((testimonial) =>
            <div
              key={testimonial?.id}
              className="bg-card rounded-xl p-6 md:p-8 border border-border transition-smooth hover-lift">

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) =>
                <Icon key={i} name="Star" size={16} color="var(--color-accent)" className="fill-accent" />
                )}
                </div>

                <p className="text-surface-foreground mb-6 text-sm md:text-base">
                  "{testimonial?.content}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <Image
                    src={testimonial?.image}
                    alt={testimonial?.imageAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm md:text-base">{testimonial?.name}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {testimonial?.role} at {testimonial?.company}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full text-success text-sm md:text-base font-medium">
            <Icon name="CheckCircle" size={18} />
            <span>Verified by 500+ Bangalore Residents</span>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustSignals;