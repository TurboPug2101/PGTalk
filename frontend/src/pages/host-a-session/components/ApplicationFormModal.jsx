import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import { speakersAPI } from '../../../utils/api';

const ApplicationFormModal = ({ isOpen, onClose, selectedTier }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedIn: '',
    experience: '',
    topicTitle: '',
    topicDescription: '',
    targetAudience: '',
    sessionFormat: '',
    availability: [],
    previousSpeaking: '',
    companyName: '',
    productService: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const experienceLevels = [
    { value: '0-1', label: '0-1 years' },
    { value: '1-3', label: '1-3 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '5-10', label: '5-10 years' },
    { value: '10+', label: '10+ years' }
  ];

  const sessionFormats = [
    { value: 'workshop', label: 'Interactive Workshop' },
    { value: 'talk', label: 'Presentation/Talk' },
    { value: 'panel', label: 'Panel Discussion' },
    { value: 'demo', label: 'Product Demo' },
    { value: 'qa', label: 'Q&A Session' }
  ];

  const availabilityOptions = [
    { value: 'weekday-evening', label: 'Weekday Evenings (6-9 PM)' },
    { value: 'saturday-morning', label: 'Saturday Morning (10 AM-1 PM)' },
    { value: 'saturday-afternoon', label: 'Saturday Afternoon (2-5 PM)' },
    { value: 'sunday-morning', label: 'Sunday Morning (10 AM-1 PM)' },
    { value: 'sunday-afternoon', label: 'Sunday Afternoon (2-5 PM)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) newErrors.fullName = 'Full name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/?.test(formData?.phone?.replace(/\s/g, ''))) {
      newErrors.phone = 'Invalid Indian phone number';
    }
    if (!formData?.experience) newErrors.experience = 'Experience level is required';
    if (!formData?.topicTitle?.trim()) newErrors.topicTitle = 'Topic title is required';
    if (!formData?.topicDescription?.trim()) newErrors.topicDescription = 'Topic description is required';
    else if (formData?.topicDescription?.trim()?.length < 100) {
      newErrors.topicDescription = 'Description must be at least 100 characters';
    }
    if (!formData?.sessionFormat) newErrors.sessionFormat = 'Session format is required';
    if (formData?.availability?.length === 0) {
      newErrors.availability = 'Select at least one availability slot';
    }
    if (!formData?.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';

    if (selectedTier === 'Market') {
      if (!formData?.companyName?.trim()) newErrors.companyName = 'Company name is required';
      if (!formData?.productService?.trim()) newErrors.productService = 'Product/service description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const tierMapping = {
        'Practice': 'Practice',
        'Market': 'Market',
        'Headliner': 'Headliner'
      };

      const apiPayload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        tier: tierMapping[selectedTier] || selectedTier,
        linkedin: formData.linkedIn || undefined,
        experience: formData.experience,
        topic_title: formData.topicTitle,
        topic_description: formData.topicDescription,
        target_audience: formData.targetAudience || undefined,
        session_format: formData.sessionFormat,
        availability: formData.availability.join(','),
        previous_speaking: formData.previousSpeaking || undefined,
        company_name: formData.companyName || undefined,
        product_service: formData.productService || undefined,
        agreed_terms: formData.agreeTerms
      };

      await speakersAPI.create(apiPayload);

      setIsSubmitting(false);
      alert(`Application submitted successfully for ${selectedTier} tier! We'll review your application and get back to you within 48 hours.`);
      onClose();
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        linkedIn: '',
        experience: '',
        topicTitle: '',
        topicDescription: '',
        targetAudience: '',
        sessionFormat: '',
        availability: [],
        previousSpeaking: '',
        companyName: '',
        productService: '',
        agreeTerms: false
      });
      setErrors({});
    } catch (error) {
      console.error('Failed to submit application:', error);
      setSubmitError(error.message || 'Failed to submit your application. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto scrollbar-custom">
        <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              Apply for {selectedTier} Tier
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Fill out the form below to submit your speaker application
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-6">
          {submitError && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
              <p className="text-destructive text-sm">{submitError}</p>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Icon name="User" size={20} />
              Personal Information
            </h3>

            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              value={formData?.fullName}
              onChange={(e) => handleInputChange('fullName', e?.target?.value)}
              error={errors?.fullName}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="your.email@example.com"
                value={formData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                error={errors?.email}
                required
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="9876543210"
                value={formData?.phone}
                onChange={(e) => handleInputChange('phone', e?.target?.value)}
                error={errors?.phone}
                required
              />
            </div>

            <Input
              label="LinkedIn Profile (Optional)"
              type="url"
              placeholder="https://linkedin.com/in/yourprofile"
              value={formData?.linkedIn}
              onChange={(e) => handleInputChange('linkedIn', e?.target?.value)}
            />

            <Select
              label="Years of Experience"
              options={experienceLevels}
              value={formData?.experience}
              onChange={(value) => handleInputChange('experience', value)}
              error={errors?.experience}
              required
            />
          </div>

          {selectedTier === 'Market' && (
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Icon name="Briefcase" size={20} />
                Business Information
              </h3>

              <Input
                label="Company/Brand Name"
                type="text"
                placeholder="Your company or brand name"
                value={formData?.companyName}
                onChange={(e) => handleInputChange('companyName', e?.target?.value)}
                error={errors?.companyName}
                required
              />

              <Input
                label="Product/Service Description"
                type="text"
                placeholder="Brief description of what you're marketing"
                value={formData?.productService}
                onChange={(e) => handleInputChange('productService', e?.target?.value)}
                error={errors?.productService}
                required
              />
            </div>
          )}

          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Icon name="Presentation" size={20} />
              Session Details
            </h3>

            <Input
              label="Session Topic Title"
              type="text"
              placeholder="e.g., Building Scalable Microservices with Node.js"
              value={formData?.topicTitle}
              onChange={(e) => handleInputChange('topicTitle', e?.target?.value)}
              error={errors?.topicTitle}
              required
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Topic Description <span className="text-error">*</span>
              </label>
              <textarea
                className="w-full min-h-[120px] px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
                placeholder="Provide a detailed description of your session (minimum 100 characters)"
                value={formData?.topicDescription}
                onChange={(e) => handleInputChange('topicDescription', e?.target?.value)}
                required
              />
              <div className="flex items-center justify-between mt-1">
                {errors?.topicDescription && (
                  <p className="text-sm text-error">{errors?.topicDescription}</p>
                )}
                <p className="text-xs text-muted-foreground ml-auto">
                  {formData?.topicDescription?.length}/100 characters
                </p>
              </div>
            </div>

            <Input
              label="Target Audience (Optional)"
              type="text"
              placeholder="e.g., Junior developers, Product managers"
              value={formData?.targetAudience}
              onChange={(e) => handleInputChange('targetAudience', e?.target?.value)}
            />

            <Select
              label="Preferred Session Format"
              options={sessionFormats}
              value={formData?.sessionFormat}
              onChange={(value) => handleInputChange('sessionFormat', value)}
              error={errors?.sessionFormat}
              required
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Availability <span className="text-error">*</span>
              </label>
              <div className="space-y-2">
                {availabilityOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={formData?.availability?.includes(option?.value)}
                    onChange={(e) => {
                      const newAvailability = e?.target?.checked
                        ? [...formData?.availability, option?.value]
                        : formData?.availability?.filter(v => v !== option?.value);
                      handleInputChange('availability', newAvailability);
                    }}
                  />
                ))}
              </div>
              {errors?.availability && (
                <p className="text-sm text-error mt-1">{errors?.availability}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Previous Speaking Experience (Optional)
              </label>
              <textarea
                className="w-full min-h-[80px] px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
                placeholder="Share any previous speaking engagements or teaching experience"
                value={formData?.previousSpeaking}
                onChange={(e) => handleInputChange('previousSpeaking', e?.target?.value)}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <Checkbox
              label="I agree to the CommonGround speaker terms and conditions, including session recording and content usage rights"
              checked={formData?.agreeTerms}
              onChange={(e) => handleInputChange('agreeTerms', e?.target?.checked)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isSubmitting}
              iconName="Send"
              iconPosition="right"
            >
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationFormModal;