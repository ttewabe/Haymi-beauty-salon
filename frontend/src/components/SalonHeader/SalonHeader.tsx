import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { navLinks } from '../../constants';
import {
  DesktopHeaderBookingButton,
  DesktopHeaderBookingWrapper,
  DesktopHeaderContainer,
  DesktopHeaderLogoLink,
  DesktopNavigation,
  DesktopNavigationLink,
  HeaderDecorativeCurlImage,
  DesktopHeaderDecorativeWrapper,
  SalonHeaderDivider,
  SalonHeaderContainer,
  SalonHeaderLogoImage,
  HeaderLogoLink,
  MobileHeaderMenuToggle,
  MobileHeaderMenuIcon,
  MobileNavigationDecorativeItem,
  MobileHeaderBar,
  MobileHeaderBookingButton,
  MobileHeaderBookingWrapper,
  MobileNavigationPanel,
  MobileNavigationList,
  MobileNavigationLink,
} from './SalonHeader.style';

const SalonHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const mobileRef = useRef<HTMLElement>(null);
  const desktopRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      const height = Math.max(mobileRef.current?.offsetHeight ?? 0, desktopRef.current?.offsetHeight ?? 0);
      document.documentElement.style.setProperty('--header-height', `${height}px`);
    };
    const observer = new ResizeObserver(updateHeight);
    if (mobileRef.current) observer.observe(mobileRef.current);
    if (desktopRef.current) observer.observe(desktopRef.current);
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

  const mobileLinks = navLinks.map((link) => (
    <Link
      key={link.id}
      to={link.href.startsWith('/') ? link.href : `/#${link.href.slice(1) || 'home'}`}
      onClick={() => setIsMenuOpen(false)}
    >
      <MobileNavigationLink>{link.label}</MobileNavigationLink>
    </Link>
  ));

  return (
    <>
      // Mobile header container
      <SalonHeaderContainer ref={mobileRef} $isMobile>
        <MobileHeaderBar>
          <MobileHeaderMenuToggle onClick={() => setIsMenuOpen((open) => !open)} aria-label="Toggle menu">
            <MobileHeaderMenuIcon fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </MobileHeaderMenuIcon>
          </MobileHeaderMenuToggle>
          <Link to="/#home">
            <HeaderLogoLink><SalonHeaderLogoImage src={Images.mobileLogo} alt="Logo" /></HeaderLogoLink>
          </Link>
        </MobileHeaderBar>
        {isMenuOpen && (
          <MobileNavigationPanel>
            <MobileNavigationList>
              <MobileNavigationDecorativeItem onClick={handleBookNow}><HeaderDecorativeCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></MobileNavigationDecorativeItem>
              {mobileLinks}
              <MobileNavigationDecorativeItem onClick={handleBookNow}><HeaderDecorativeCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></MobileNavigationDecorativeItem>
            </MobileNavigationList>
            <MobileHeaderBookingWrapper onClick={handleBookNow}><MobileHeaderBookingButton>BOOK NOW</MobileHeaderBookingButton></MobileHeaderBookingWrapper>
          </MobileNavigationPanel>
        )}
        <SalonHeaderDivider $isDesktop={false} />
      </SalonHeaderContainer>

// Desktop header container
      <SalonHeaderContainer ref={desktopRef} $isMobile={false}>
        <DesktopHeaderContainer>
          <DesktopNavigation>
            <DesktopHeaderDecorativeWrapper onClick={handleBookNow}><HeaderDecorativeCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></DesktopHeaderDecorativeWrapper>
            {navLinks.slice(0, Math.ceil(navLinks.length / 2)).map((link) => (
              <Link
                key={link.id}
                to={link.href.startsWith('/') ? link.href : `/#${link.href.slice(1) || 'home'}`}
              >
                <DesktopNavigationLink>{link.label}</DesktopNavigationLink>
              </Link>
            ))}
            <Link to="/#home" aria-label="Haymi Beauty Salon home">
              <DesktopHeaderLogoLink><SalonHeaderLogoImage src={Images.mobileLogo} alt="Logo" /></DesktopHeaderLogoLink>
            </Link>
            {navLinks.slice(Math.ceil(navLinks.length / 2)).map((link) => (
              <Link
                key={link.id}
                to={link.href.startsWith('/') ? link.href : `/#${link.href.slice(1) || 'home'}`}
              >
                <DesktopNavigationLink>{link.label}</DesktopNavigationLink>
              </Link>
            ))}
            <DesktopHeaderDecorativeWrapper onClick={handleBookNow}><HeaderDecorativeCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></DesktopHeaderDecorativeWrapper>
          </DesktopNavigation>
          <DesktopHeaderBookingWrapper><DesktopHeaderBookingButton onClick={handleBookNow}>BOOK NOW</DesktopHeaderBookingButton></DesktopHeaderBookingWrapper>
        </DesktopHeaderContainer>
        <SalonHeaderDivider $isDesktop />
      </SalonHeaderContainer>
    </>
  );
};

export default SalonHeader;
