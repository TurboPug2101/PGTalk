import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [pgCode, setPgCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validPgCodes = ['STANZA2024', 'ZOLO2024', 'COLIVE2024'];

  const handleSubmit = (e) => {
    e?.preventDefault();
    setError('');

    if (!pgCode?.trim()) {
      setError('Please enter your PG code');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (validPgCodes?.includes(pgCode?.toUpperCase())) {
        navigate('/resident-dashboard', { state: { pgCode: pgCode?.toUpperCase() } });
      } else {
        setError('Invalid PG code. Please use: STANZA2024, ZOLO2024, or COLIVE2024');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwRjc2NkUiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm md:text-base font-medium mb-6 md:mb-8">
            <Icon name="MapPin" size={18} />
            <span>Exclusive for Bangalore PG Residents</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6">
            Unlock Your Weekend
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-surface-foreground mb-8 md:mb-12 max-w-3xl mx-auto">
            Exclusive events for residents of Stanza, Zolo, and Colive.\nNetwork, learn, and grow without leaving your neighborhood.
          </p>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-8 md:mb-12">
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Enter your PG Code (e.g., STANZA2024)"
                  value={pgCode}
                  onChange={(e) => {
                    setPgCode(e?.target?.value);
                    setError('');
                  }}
                  error={error}
                  className="text-base md:text-lg"
                />
              </div>
              <Button
                type="submit"
                variant="default"
                size="lg"
                loading={isLoading}
                iconName="ArrowRight"
                iconPosition="right"
                className="sm:w-auto"
              >
                Enter
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm md:text-base text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="Users" size={20} />
              <span className="font-data">500+ Active Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Calendar" size={20} />
              <span className="font-data">50+ Events Monthly</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Award" size={20} />
              <span className="font-data">Industry Experts</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;