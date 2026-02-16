import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticatedHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location?.pathname === path;

  const handleLogout = () => {
    console.log('User logged out');
    navigate('/landing-page');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="authenticated-header">
        <div className="authenticated-header-container">
          <Link to="/resident-dashboard" className="authenticated-header-logo">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center transition-smooth">
              <Icon name="Users" size={24} color="var(--color-primary)" />
            </div>
            <span>CommonGround</span>
          </Link>

          <nav className="authenticated-header-nav">
            <Link 
              to="/resident-dashboard" 
              className={`authenticated-header-link ${isActive('/resident-dashboard') ? 'text-primary' : ''}`}
            >
              Dashboard
            </Link>
          </nav>

          <div className="authenticated-header-user">
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="User" size={20} color="var(--color-accent)" />
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="right"
              >
                Logout
              </Button>
            </div>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="authenticated-header-mobile-toggle"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </header>

      <div className={`authenticated-header-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="authenticated-header-mobile-nav">
          <Link 
            to="/resident-dashboard" 
            className={`authenticated-header-link ${isActive('/resident-dashboard') ? 'text-primary' : ''}`}
            onClick={closeMobileMenu}
          >
            Dashboard
          </Link>
          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="User" size={20} color="var(--color-accent)" />
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                handleLogout();
                closeMobileMenu();
              }}
              iconName="LogOut"
              iconPosition="right"
            >
              Logout
            </Button>
          </div>
        </nav>
      </div>

      <div className="h-[72px] lg:h-[72px]" />
    </>
  );
};

export default AuthenticatedHeader;