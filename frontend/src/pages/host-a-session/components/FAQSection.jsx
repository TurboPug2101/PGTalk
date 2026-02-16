import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How long does the application review process take?",
      answer: "We review all applications within 48 hours. You'll receive an email with next steps, including scheduling your first session or requesting additional information if needed."
    },
    {
      question: "What equipment do I need for a session?",
      answer: "CommonGround provides all necessary equipment including projector, microphone, and speakers. You only need to bring your laptop if you're doing a presentation or demo. We also provide backup equipment in case of technical issues."
    },
    {
      question: "Can I choose which PG locations to speak at?",
      answer: "Yes! After your application is approved, you'll have access to our booking system where you can see available slots across different PG locations and choose based on your preference and availability."
    },
    {
      question: "How do I progress from Practice to Market tier?",
      answer: "After completing 3 Practice tier sessions with positive feedback (4+ star rating), you'll automatically qualify for Market tier. We'll send you an invitation to upgrade with details on the new benefits and pricing."
    },
    {
      question: "What happens if I need to cancel a scheduled session?",
      answer: "We understand things come up. You can cancel up to 48 hours before the session without penalty. Cancellations within 48 hours may affect your speaker rating. We recommend rescheduling instead of canceling when possible."
    },
    {
      question: "Do I own the rights to my recorded session?",
      answer: "Yes! You retain full ownership of your content. CommonGround has the right to use recordings for promotional purposes, but you're free to use them for your portfolio, social media, or any other purpose."
    },
    {
      question: "How is the Headliner stipend calculated?",
      answer: "Headliner stipends range from ₹5,000-₹10,000 based on session length (60-90 minutes), topic complexity, and your experience level. The exact amount is agreed upon before confirming the session."
    },
    {
      question: "Can I bring promotional materials for Market tier sessions?",
      answer: "Absolutely! Market tier speakers are encouraged to bring flyers, business cards, discount codes, or product samples. We'll also help you set up a booth or table if needed."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-surface py-12 md:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-surface-foreground">
            Everything you need to know about becoming a CommonGround speaker
          </p>
        </div>

        <div className="space-y-4">
          {faqs?.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border overflow-hidden transition-smooth"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 md:p-6 text-left hover:bg-muted/50 transition-smooth"
              >
                <h3 className="text-base md:text-lg font-semibold text-foreground pr-4">
                  {faq?.question}
                </h3>
                <div className="flex-shrink-0">
                  <Icon
                    name={openIndex === index ? 'ChevronUp' : 'ChevronDown'}
                    size={24}
                    color="var(--color-primary)"
                  />
                </div>
              </button>

              {openIndex === index && (
                <div className="px-4 md:px-6 pb-4 md:pb-6">
                  <p className="text-surface-foreground leading-relaxed">
                    {faq?.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-surface-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:speakers@commonground.in"
              className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-smooth"
            >
              <Icon name="Mail" size={20} />
              speakers@commonground.in
            </a>
            <span className="hidden sm:block text-muted-foreground">|</span>
            <a
              href="tel:+918012345678"
              className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-smooth"
            >
              <Icon name="Phone" size={20} />
              +91 80123 45678
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;