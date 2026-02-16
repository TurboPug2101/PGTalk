import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const PublicHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [pgCode, setPgCode] = useState('');
  const location = useLocation();

  const isActive = (path) => location?.pathname === path;

  const handlePgCodeSubmit = (e) => {
    e?.preventDefault();
    if (pgCode?.trim()) {
      console.log('PG Code submitted:', pgCode);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="public-header">
        <div className="public-header-container">
          <Link to="/landing-page" className="public-header-logo">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center transition-smooth">
              <Icon name="Users" size={24} color="var(--color-primary)" />
            </div>
            <span>CommonGround</span>
          </Link>

          <nav className="public-header-nav">
            <Link 
              to="/host-a-session" 
              className={`public-header-link ${isActive('/host-a-session') ? 'text-primary' : ''}`}
            >
              Host a Session
            </Link>
            <Link 
              to="/for-startups" 
              className={`public-header-link ${isActive('/for-startups') ? 'text-primary' : ''}`}
            >
              For Startups
            </Link>
          </nav>

          <div className="public-header-cta">
            <form onSubmit={handlePgCodeSubmit} className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Enter PG Code"
                value={pgCode}
                onChange={(e) => setPgCode(e?.target?.value)}
                className="w-40"
              />
              <Button type="submit" variant="default" size="default">
                Access
              </Button>
            </form>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="public-header-mobile-toggle"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </header>
      <div className={`public-header-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="public-header-mobile-nav">
          <Link 
            to="/host-a-session" 
            className={`public-header-link ${isActive('/host-a-session') ? 'text-primary' : ''}`}
            onClick={closeMobileMenu}
          >
            Host a Session
          </Link>
          <Link 
            to="/for-startups" 
            className={`public-header-link ${isActive('/for-startups') ? 'text-primary' : ''}`}
            onClick={closeMobileMenu}
          >
            For Startups
          </Link>
          <form onSubmit={handlePgCodeSubmit} className="flex flex-col gap-3 pt-4 border-t border-border">
            <Input
              type="text"
              placeholder="Enter PG Code"
              value={pgCode}
              onChange={(e) => setPgCode(e?.target?.value)}
            />
            <Button type="submit" variant="default" fullWidth>
              Access Dashboard
            </Button>
          </form>
        </nav>
      </div>
      <div className="h-[72px] lg:h-[72px]" />
    </>
  );
};

export default PublicHeader;