import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PublicHeader from '../../components/ui/PublicHeader';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ValuePropositionCard from './components/ValuePropositionCard';
import PartnershipOfferingCard from './components/PartnershipOfferingCard';
import CaseStudyCard from './components/CaseStudyCard';
import LeadCaptureForm from './components/LeadCaptureForm';
import FAQSection from './components/FAQSection';
import MetricsSection from './components/MetricsSection';

const ForStartups = () => {
  const navigate = useNavigate();
  const [showContactForm, setShowContactForm] = useState(false);

  const valuePropositions = [
  {
    icon: 'Target',
    title: 'Hyper-Targeted Audience',
    description: 'Direct access to 5,000+ young professionals aged 22-28 living in Bangalore PGs, working in tech and startup ecosystem with high disposable income.',
    metrics: [
    '85% work in tech/startup sector',
    '₹40,000+ average monthly income',
    '100% verified through location-gated access']

  },
  {
    icon: 'TrendingUp',
    title: 'Cost-Effective Acquisition',
    description: 'Achieve 3-5x better ROI compared to traditional digital marketing channels through in-person engagement and community trust.',
    metrics: [
    '₹500-800 cost per qualified lead',
    '15-25% demo-to-signup conversion',
    '40% lower CAC than paid ads']

  },
  {
    icon: 'Users',
    title: 'Built-In Distribution',
    description: 'Leverage our established PG network and community trust to reach your target audience without cold outreach or ad fatigue.',
    metrics: [
    '150+ events monthly across network',
    '60% average attendance rate',
    '80% post-event engagement']

  }];


  const partnershipOfferings = [
  {
    icon: 'Presentation',
    title: 'Product Demo Package',
    description: 'Host interactive product demonstrations and get direct user feedback',
    price: '₹25,000',
    priceDescription: 'per session',
    features: [
    '60-minute dedicated demo slot',
    'Audience of 30-50 qualified prospects',
    'Post-event lead list with contact details',
    'Feedback survey and analytics report',
    'Social media coverage and content',
    'Follow-up email campaign to attendees'],

    isPopular: false
  },
  {
    icon: 'TestTube',
    title: 'User Testing Program',
    description: 'Conduct user testing sessions with your target demographic',
    price: '₹40,000',
    priceDescription: 'per month',
    features: [
    '4 testing sessions per month',
    '10-15 participants per session',
    'Detailed user feedback reports',
    'Video recordings of sessions',
    'Iterative testing support',
    'Product improvement recommendations',
    'Priority scheduling and support'],

    isPopular: true
  },
  {
    icon: 'Megaphone',
    title: 'Brand Awareness Campaign',
    description: 'Multi-touchpoint campaign across our PG network',
    price: '₹75,000',
    priceDescription: 'per quarter',
    features: [
    '6 sponsored events per quarter',
    'Brand presence at all PG locations',
    'Digital marketing across platform',
    'Content creation and distribution',
    'Influencer partnerships within community',
    'Quarterly performance reports',
    'Dedicated account manager',
    'Custom campaign strategy'],

    isPopular: false
  }];


  const caseStudies = [
  {
    companyName: 'PayFlow',
    companyLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_1c94df597-1766780372812.png",
    companyLogoAlt: 'PayFlow fintech company logo with blue gradient and modern typography on white background',
    industry: 'Fintech',
    testimonial: 'CommonGround helped us acquire 200+ users in just 3 months at 60% lower CAC than our paid campaigns. The in-person demos created trust that digital ads couldn\'t match.',
    results: [
    { value: '200+', label: 'New Users' },
    { value: '60%', label: 'Lower CAC' },
    { value: '25%', label: 'Conversion Rate' }],

    founderName: 'Rahul Sharma',
    founderImage: "https://img.rocket.new/generatedImages/rocket_gen_img_17c989f9e-1763293351359.png",
    founderImageAlt: 'Professional headshot of Indian male founder with short black hair wearing navy blue blazer and white shirt',
    founderTitle: 'Co-Founder & CEO'
  },
  {
    companyName: 'SkillUp',
    companyLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_12006a921-1764655048310.png",
    companyLogoAlt: 'SkillUp edtech platform logo featuring graduation cap icon with orange and purple gradient',
    industry: 'EdTech',
    testimonial: 'We tested our new course format with CommonGround\'s audience and got invaluable feedback that shaped our product roadmap. The ROI was incredible - ₹5 lakhs in course sales from a ₹40K investment.',
    results: [
    { value: '₹5L', label: 'Revenue Generated' },
    { value: '12.5x', label: 'ROI' },
    { value: '150+', label: 'Course Signups' }],

    founderName: 'Priya Menon',
    founderImage: "https://img.rocket.new/generatedImages/rocket_gen_img_12272604c-1763300454529.png",
    founderImageAlt: 'Professional headshot of Indian female founder with long black hair wearing teal blazer and white blouse',
    founderTitle: 'Founder & Product Lead'
  },
  {
    companyName: 'FitTrack',
    companyLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_109013e0c-1768412937852.png",
    companyLogoAlt: 'FitTrack health app logo with green heart rate monitor icon and bold sans-serif typography',
    industry: 'HealthTech',
    testimonial: 'The hyper-local approach was perfect for our fitness app. We ran demo sessions at 10 PG locations and converted 18% of attendees into paying subscribers. The community trust factor is unbeatable.',
    results: [
    { value: '300+', label: 'App Downloads' },
    { value: '18%', label: 'Paid Conversion' },
    { value: '4.8', label: 'App Rating' }],

    founderName: 'Arjun Patel',
    founderImage: "https://img.rocket.new/generatedImages/rocket_gen_img_197b6085b-1763291695735.png",
    founderImageAlt: 'Professional headshot of Indian male founder with short black hair and beard wearing gray suit',
    founderTitle: 'Co-Founder & CTO'
  }];


  const handleFormSubmit = (formData) => {
    console.log('Partnership inquiry submitted:', formData);
  };

  const handleDemoBooking = () => {
    setShowContactForm(true);
    setTimeout(() => {
      document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4 md:mb-5 lg:mb-6">
              <Icon name="Sparkles" size={16} />
              <span>B2B Partnership Opportunities</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-5 lg:mb-6 font-heading">
              Reach 5,000+ Young Professionals in Bangalore's PG Ecosystem
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-surface-foreground mb-6 md:mb-8 lg:mb-10 max-w-3xl mx-auto">
              Cost-effective user acquisition through hyper-local events and direct access to tech professionals with high conversion potential. No ad fatigue, just genuine engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <Button
                variant="default"
                size="lg"
                onClick={handleDemoBooking}
                iconName="Calendar"
                iconPosition="left">

                Book a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' })}
                iconName="TrendingUp"
                iconPosition="left">

                View Success Stories
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Metrics Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Why Startups Choose CommonGround
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Access verified, high-intent users in the heart of Bangalore's tech ecosystem
            </p>
          </div>
          <MetricsSection />
        </div>
      </section>
      {/* Value Propositions */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Unmatched Value for Your Marketing Budget
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Transform your user acquisition strategy with hyper-targeted, cost-effective campaigns
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
            {valuePropositions?.map((prop, index) =>
            <ValuePropositionCard key={index} {...prop} />
            )}
          </div>
        </div>
      </section>
      {/* Partnership Offerings */}
      <section className="py-12 md:py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Partnership Packages
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Flexible options designed to meet your specific marketing goals and budget
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
            {partnershipOfferings?.map((offering, index) =>
            <PartnershipOfferingCard
              key={index}
              {...offering}
              onSelect={handleDemoBooking} />

            )}
          </div>
          <div className="mt-8 md:mt-10 lg:mt-12 text-center">
            <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-5">
              Need a custom package? We'll create a solution tailored to your needs.
            </p>
            <Button
              variant="outline"
              size="lg"
              onClick={handleDemoBooking}
              iconName="MessageSquare"
              iconPosition="left">

              Discuss Custom Partnership
            </Button>
          </div>
        </div>
      </section>
      {/* Case Studies */}
      <section id="case-studies" className="py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Success Stories from Our Partners
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Real results from startups that leveraged our platform for growth
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7 lg:gap-8">
            {caseStudies?.map((study, index) =>
            <CaseStudyCard key={index} {...study} />
            )}
          </div>
        </div>
      </section>
      {/* Contact Form Section */}
      <section id="contact-form-section" className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Start Your Partnership Journey
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Fill out the form below and our team will reach out within 24 hours to discuss how we can help you achieve your growth goals.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-6 md:p-8 lg:p-10 shadow-lg border border-border">
            <LeadCaptureForm onSubmit={handleFormSubmit} />
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4 font-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-base md:text-lg text-surface-foreground max-w-2xl mx-auto">
              Everything you need to know about partnering with CommonGround
            </p>
          </div>
          <FAQSection />
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-5 lg:mb-6 font-heading">
            Ready to Transform Your User Acquisition?
          </h2>
          <p className="text-base md:text-lg text-white/90 mb-6 md:mb-8 lg:mb-10 max-w-2xl mx-auto">
            Join 50+ startups already leveraging CommonGround for cost-effective growth in Bangalore's tech ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Button
              variant="default"
              size="lg"
              onClick={handleDemoBooking}
              className="bg-white text-primary hover:bg-white/90"
              iconName="Rocket"
              iconPosition="left">

              Get Started Today
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/landing-page')}
              className="border-white text-white hover:bg-white/10"
              iconName="ArrowLeft"
              iconPosition="left">

              Back to Home
            </Button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-surface py-8 md:py-10 lg:py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-lg font-semibold text-foreground font-heading">CommonGround</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm text-muted-foreground">
              <button onClick={() => navigate('/landing-page')} className="hover:text-primary transition-smooth">
                Home
              </button>
              <button onClick={() => navigate('/host-a-session')} className="hover:text-primary transition-smooth">
                Host a Session
              </button>
              <span>Contact: partnerships@commonground.in</span>
            </div>
          </div>
          <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date()?.getFullYear()} CommonGround. All rights reserved. Transforming PG common areas into micro-campuses.</p>
          </div>
        </div>
      </footer>
    </div>);

};

export default ForStartups;
