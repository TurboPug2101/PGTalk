import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { startupsAPI } from '../../../utils/api';

const LeadCaptureForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    founderName: '',
    email: '',
    phone: '',
    industry: '',
    targetAudience: '',
    partnershipInterest: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const industryOptions = [
    { value: 'fintech', label: 'Fintech' },
    { value: 'edtech', label: 'EdTech' },
    { value: 'healthtech', label: 'HealthTech' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'saas', label: 'SaaS' },
    { value: 'foodtech', label: 'FoodTech' },
    { value: 'other', label: 'Other' }
  ];

  const partnershipOptions = [
    { value: 'demo', label: 'Demo' },
    { value: 'sponsor', label: 'Sponsor' }
  ];

  const validateEmail = (email) => {
    const businessDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    const domain = email?.split('@')?.[1];
    return !businessDomains?.includes(domain);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const newErrors = {};

    if (!formData?.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData?.founderName?.trim()) {
      newErrors.founderName = 'Founder name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Business email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please use your business email address';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }

    if (!formData?.industry) {
      newErrors.industry = 'Please select your industry';
    }

    if (!formData?.partnershipInterest) {
      newErrors.partnershipInterest = 'Please select partnership interest';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Send data to backend API
      const apiPayload = {
        company_name: formData.companyName,
        founder_name: formData.founderName,
        contact_email: formData.email,
        phone: formData.phone,
        industry: formData.industry,
        target_audience: formData.targetAudience || undefined,
        intent: formData.partnershipInterest.charAt(0).toUpperCase() + formData.partnershipInterest.slice(1),
        additional_info: formData.additionalInfo || undefined
      };

      await startupsAPI.createLead(apiPayload);

      setIsSuccess(true);
      if (onSubmit) {
        onSubmit(formData);
      }
      
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          companyName: '',
          founderName: '',
          email: '',
          phone: '',
          industry: '',
          targetAudience: '',
          partnershipInterest: '',
          additionalInfo: ''
        });
      }, 3000);
    } catch (error) {
      console.error('Failed to submit form:', error);
      setSubmitError(error.message || 'Failed to submit your inquiry. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-success/10 rounded-xl p-6 md:p-8 border border-success/20 text-center">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-5">
          <Icon name="CheckCircle" size={40} color="var(--color-success)" />
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2 md:mb-3 font-heading">
          Thank You!
        </h3>
        <p className="text-sm md:text-base text-surface-foreground">
          We've received your partnership inquiry. Our team will reach out within 24 hours to discuss opportunities.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 lg:space-y-6">
      {submitError && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
          <p className="text-destructive text-sm">{submitError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
        <Input
          label="Company Name"
          type="text"
          placeholder="Enter your company name"
          value={formData?.companyName}
          onChange={(e) => handleChange('companyName', e?.target?.value)}
          error={errors?.companyName}
          required
        />

        <Input
          label="Founder Name"
          type="text"
          placeholder="Enter founder's name"
          value={formData?.founderName}
          onChange={(e) => handleChange('founderName', e?.target?.value)}
          error={errors?.founderName}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
        <Input
          label="Business Email"
          type="email"
          placeholder="founder@company.com"
          description="Please use your business email"
          value={formData?.email}
          onChange={(e) => handleChange('email', e?.target?.value)}
          error={errors?.email}
          required
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="9876543210"
          value={formData?.phone}
          onChange={(e) => handleChange('phone', e?.target?.value)}
          error={errors?.phone}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
        <Select
          label="Industry"
          placeholder="Select your industry"
          options={industryOptions}
          value={formData?.industry}
          onChange={(value) => handleChange('industry', value)}
          error={errors?.industry}
          required
        />

        <Select
          label="Partnership Interest"
          placeholder="Select partnership type"
          options={partnershipOptions}
          value={formData?.partnershipInterest}
          onChange={(value) => handleChange('partnershipInterest', value)}
          error={errors?.partnershipInterest}
          required
        />
      </div>
      <Input
        label="Target Audience"
        type="text"
        placeholder="Describe your ideal customer profile"
        value={formData?.targetAudience}
        onChange={(e) => handleChange('targetAudience', e?.target?.value)}
      />
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Additional Information
        </label>
        <textarea
          className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          rows="4"
          placeholder="Tell us more about your partnership goals..."
          value={formData?.additionalInfo}
          onChange={(e) => handleChange('additionalInfo', e?.target?.value)}
        />
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isSubmitting}
        iconName="Send"
        iconPosition="right"
      >
        Submit Partnership Inquiry
      </Button>
    </form>
  );
};

export default LeadCaptureForm;