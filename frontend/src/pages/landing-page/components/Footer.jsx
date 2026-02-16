import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    forResidents: [
      { label: 'How It Works', path: '/landing-page' },
      { label: 'Browse Events', path: '/resident-dashboard' },
      { label: 'Event Categories', path: '/landing-page' }
    ],
    forSpeakers: [
      { label: 'Host a Session', path: '/host-a-session' },
      { label: 'Speaker Tiers', path: '/host-a-session' },
      { label: 'Apply Now', path: '/host-a-session' }
    ],
    forStartups: [
      { label: 'Partnership Options', path: '/for-startups' },
      { label: 'Marketing Solutions', path: '/for-startups' },
      { label: 'Get Started', path: '/for-startups' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', url: '#' },
    { name: 'Instagram', icon: 'Instagram', url: '#' }
  ];

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div>
            <Link to="/landing-page" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-xl font-bold text-foreground">CommonGround</span>
            </Link>
            <p className="text-sm md:text-base text-surface-foreground mb-6">
              Transforming PG common areas into micro-campuses for young professionals in Bangalore.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks?.map((social, index) => (
                <a
                  key={index}
                  href={social?.url}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center transition-smooth hover:bg-primary hover:text-primary-foreground"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base md:text-lg font-semibold text-foreground mb-4">
              For Residents
            </h4>
            <ul className="space-y-3">
              {footerLinks?.forResidents?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-sm md:text-base text-surface-foreground transition-smooth hover:text-primary"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base md:text-lg font-semibold text-foreground mb-4">
              For Speakers
            </h4>
            <ul className="space-y-3">
              {footerLinks?.forSpeakers?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-sm md:text-base text-surface-foreground transition-smooth hover:text-primary"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base md:text-lg font-semibold text-foreground mb-4">
              For Startups
            </h4>
            <ul className="space-y-3">
              {footerLinks?.forStartups?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-sm md:text-base text-surface-foreground transition-smooth hover:text-primary"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; {currentYear} CommonGround. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/landing-page"
                className="text-sm text-muted-foreground transition-smooth hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                to="/landing-page"
                className="text-sm text-muted-foreground transition-smooth hover:text-primary"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;