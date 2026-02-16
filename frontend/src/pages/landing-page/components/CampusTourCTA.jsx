import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CampusTourCTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pgName: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }

    if (!formData?.pgName?.trim()) {
      newErrors.pgName = 'PG name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      console.log('Campus tour request:', formData);
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', pgName: '' });
      }, 3000);
    }, 1000);
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="bg-gradient-to-br from-primary to-secondary p-8 md:p-12 text-primary-foreground">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Icon name="Building2" size={32} color="white" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Book a Campus Tour
                </h3>
                
                <p className="text-base md:text-lg mb-8 opacity-90">
                  Experience CommonGround firsthand. See how we transform PG common areas into vibrant micro-campuses.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name="Check" size={14} color="white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Live Event Experience</p>
                      <p className="text-sm opacity-80">Attend an ongoing session and see the energy</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name="Check" size={14} color="white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Meet the Community</p>
                      <p className="text-sm opacity-80">Connect with residents and speakers</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name="Check" size={14} color="white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Venue Walkthrough</p>
                      <p className="text-sm opacity-80">See how we utilize common spaces</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                      <Icon name="CheckCircle" size={32} color="var(--color-success)" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2">
                      Request Submitted!
                    </h4>
                    <p className="text-surface-foreground">
                      We'll contact you within 24 hours to schedule your campus tour.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Input
                        type="text"
                        name="name"
                        label="Full Name"
                        placeholder="Enter your full name"
                        value={formData?.name}
                        onChange={handleChange}
                        error={errors?.name}
                        required
                      />
                    </div>

                    <div>
                      <Input
                        type="email"
                        name="email"
                        label="Email Address"
                        placeholder="your.email@example.com"
                        value={formData?.email}
                        onChange={handleChange}
                        error={errors?.email}
                        required
                      />
                    </div>

                    <div>
                      <Input
                        type="tel"
                        name="phone"
                        label="Phone Number"
                        placeholder="10-digit mobile number"
                        value={formData?.phone}
                        onChange={handleChange}
                        error={errors?.phone}
                        required
                      />
                    </div>

                    <div>
                      <Input
                        type="text"
                        name="pgName"
                        label="PG Name"
                        placeholder="e.g., Stanza Living Koramangala"
                        value={formData?.pgName}
                        onChange={handleChange}
                        error={errors?.pgName}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="default"
                      size="lg"
                      fullWidth
                      loading={isLoading}
                      iconName="Calendar"
                      iconPosition="left"
                    >
                      Schedule Tour
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to be contacted by our team
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusTourCTA;