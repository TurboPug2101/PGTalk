import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is the minimum commitment period for partnerships?",
      answer: "We offer flexible partnership terms starting from a single event to quarterly packages. Most startups begin with a 3-month pilot program to test audience engagement and conversion rates before committing to longer-term partnerships."
    },
    {
      question: "How do you ensure quality leads and genuine interest?",
      answer: "All PG residents are verified through our location-gated access system. Our audience consists of young professionals aged 22-28 working in tech/startup ecosystem with disposable income. We track engagement metrics and provide detailed analytics on attendee interactions with your brand."
    },
    {
      question: "What is the typical conversion rate for product demos?",
      answer: "Our startup partners report 15-25% conversion rates from demo sessions to trial signups, significantly higher than traditional digital marketing channels. The hyper-local, in-person format creates stronger brand recall and trust."
    },
    {
      question: "Can we customize the partnership package?",
      answer: "Absolutely! While we offer standard packages, we work with each startup to create custom solutions based on your specific goals, target audience, and budget. Contact us to discuss your unique requirements."
    },
    {
      question: "How quickly can we launch a partnership?",
      answer: "Once we finalize the partnership terms, we can launch your first event within 2-3 weeks. This includes audience targeting, event setup, marketing materials, and logistics coordination across our PG network."
    },
    {
      question: "What kind of support do you provide during events?",
      answer: "We handle all logistics including venue setup, audio-visual equipment, attendee registration, and on-ground support. You focus on delivering your message while we ensure smooth execution and maximum engagement."
    },
    {
      question: "Do you provide post-event analytics and follow-up?",
      answer: "Yes! We provide comprehensive post-event reports including attendance data, engagement metrics, lead information, and feedback surveys. We also facilitate follow-up communications with interested attendees through our platform."
    },
    {
      question: "What payment terms do you offer?",
      answer: "We accept payments in INR through bank transfer, UPI, or corporate cards. Payment terms vary by package size - single events require upfront payment, while quarterly packages can be structured with milestone-based payments."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3 md:space-y-4">
      {faqs?.map((faq, index) => (
        <div
          key={index}
          className="bg-surface rounded-xl border border-border overflow-hidden transition-smooth"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full px-5 py-4 md:px-6 md:py-5 lg:px-8 lg:py-6 flex items-center justify-between gap-4 text-left hover:bg-muted/50 transition-smooth"
          >
            <span className="text-base md:text-lg font-semibold text-foreground font-heading flex-1">
              {faq?.question}
            </span>
            <Icon
              name={openIndex === index ? 'ChevronUp' : 'ChevronDown'}
              size={20}
              className="flex-shrink-0 transition-smooth"
            />
          </button>
          {openIndex === index && (
            <div className="px-5 pb-4 md:px-6 md:pb-5 lg:px-8 lg:pb-6 pt-0">
              <p className="text-sm md:text-base text-surface-foreground leading-relaxed">
                {faq?.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQSection;