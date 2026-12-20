import React, { useEffect, useRef, useState } from 'react';
import { FiCalendar } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../../constants';
import {
  DesktopBookingButton,
  DesktopNavigation,
  HeaderActions,
  HeaderBar,
  HeaderBrand,
  HeaderMonogram,
  MobileBookingButton,
  MobileHeaderMenuIcon,
  MobileHeaderMenuToggle,
  MobileMenuCloseButton,
  MobileNavigation,
  NavigationLink,
  SalonHeaderContainer,
} from './SalonHeader.style';

const SalonHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      document.documentElement.style.setProperty('--header-height', `${headerRef.current?.offsetHeight ?? 0}px`);
    };
    const observer = new ResizeObserver(updateHeight);
    if (headerRef.current) observer.observe(headerRef.current);
    updateHeight();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [location]);

  const handleBookNow = () => {
    navigate('/#contacts', { state: { showContact: true } });
    setIsMenuOpen(false);
  };

  const navigationLinks = navLinks.map((link) => (
    <NavigationLink key={link.id} to={link.href} onClick={() => setIsMenuOpen(false)}>
      {link.label}
    </NavigationLink>
  ));

  return (
    <SalonHeaderContainer ref={headerRef}>
      <HeaderBar>
        <HeaderBrand
          to="/"
          onClick={() => {
            setIsMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <HeaderMonogram aria-hidden="true">HS</HeaderMonogram>
          Haymi Salon
        </HeaderBrand>
        <DesktopNavigation aria-label="Main navigation">
          {navigationLinks}
        </DesktopNavigation>
        <HeaderActions>
          <DesktopBookingButton onClick={handleBookNow}>
            <FiCalendar aria-hidden="true" size={18} />
            Book Now
          </DesktopBookingButton>
          <MobileHeaderMenuToggle
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <MobileHeaderMenuIcon fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </MobileHeaderMenuIcon>
          </MobileHeaderMenuToggle>
        </HeaderActions>
      </HeaderBar>
      {isMenuOpen && (
        <MobileNavigation id="mobile-navigation" aria-label="Mobile navigation">
          <MobileMenuCloseButton type="button" aria-label="Close menu" onClick={() => setIsMenuOpen(false)}>
            <MobileHeaderMenuIcon fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </MobileHeaderMenuIcon>
          </MobileMenuCloseButton>
          {navigationLinks}
          <MobileBookingButton onClick={handleBookNow}>
            <FiCalendar aria-hidden="true" size={18} />
            Book Now
          </MobileBookingButton>
        </MobileNavigation>
      )}
    </SalonHeaderContainer>
  );
};

export default SalonHeader;
