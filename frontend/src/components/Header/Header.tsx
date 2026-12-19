import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { navLinks } from '../../constants';
import {
  DesktopBookButton,
  DesktopBookWrap,
  DesktopInner,
  DesktopLogoLink,
  DesktopNav,
  DesktopNavLink,
  DecorImage,
  DesktopDecorWrap,
  HeaderDivider,
  HeaderShell,
  LogoImage,
  LogoLink,
  MenuButton,
  MenuIcon,
  MenuItem,
  MobileBar,
  MobileBookButton,
  MobileBookWrap,
  MobileMenu,
  MobileNav,
  MobileNavLink,
} from './Header.style';

const Header: React.FC = () => {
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
    if (location.pathname !== '/') navigate('/#contacts');
    else document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMenuOpen(false);
  };

  const mobileLinks = navLinks.map((link) => (
    <Link
      key={link.id}
      to={link.label === 'Gallery' ? '/gallery' : `/#${link.href.slice(1) || 'home'}`}
      onClick={() => setIsMenuOpen(false)}
    >
      <MobileNavLink>{link.label}</MobileNavLink>
    </Link>
  ));

  return (
    <>
      <HeaderShell ref={mobileRef} $isMobile>
        <MobileBar>
          <MenuButton onClick={() => setIsMenuOpen((open) => !open)} aria-label="Toggle menu">
            <MenuIcon fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </MenuIcon>
          </MenuButton>
          <Link to="/#home">
            <LogoLink><LogoImage src={Images.mobileLogo} alt="Logo" /></LogoLink>
          </Link>
        </MobileBar>
        {isMenuOpen && (
          <MobileMenu>
            <MobileNav>
              <MenuItem onClick={handleBookNow}><DecorImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></MenuItem>
              {mobileLinks}
              <MenuItem onClick={handleBookNow}><DecorImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></MenuItem>
            </MobileNav>
            <MobileBookWrap onClick={handleBookNow}><MobileBookButton>BOOK NOW</MobileBookButton></MobileBookWrap>
          </MobileMenu>
        )}
        <HeaderDivider $isDesktop={false} />
      </HeaderShell>

      <HeaderShell ref={desktopRef} $isMobile={false}>
        <DesktopInner>
          <DesktopNav>
            <DesktopDecorWrap onClick={handleBookNow}><DecorImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></DesktopDecorWrap>
            {navLinks.slice(0, Math.ceil(navLinks.length / 2)).map((link) => (
              <Link key={link.id} to={link.label === 'Gallery' ? '/gallery' : `/#${link.href.slice(1) || 'home'}`}>
                <DesktopNavLink>{link.label}</DesktopNavLink>
              </Link>
            ))}
            <Link to="/#home" aria-label="Haymi Beauty Salon home">
              <DesktopLogoLink><LogoImage src={Images.mobileLogo} alt="Logo" /></DesktopLogoLink>
            </Link>
            {navLinks.slice(Math.ceil(navLinks.length / 2)).map((link) => (
              <Link key={link.id} to={link.label === 'Gallery' ? '/gallery' : `/#${link.href.slice(1) || 'home'}`}>
                <DesktopNavLink>{link.label}</DesktopNavLink>
              </Link>
            ))}
            <DesktopDecorWrap onClick={handleBookNow}><DecorImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" /></DesktopDecorWrap>
          </DesktopNav>
          <DesktopBookWrap><DesktopBookButton onClick={handleBookNow}>BOOK NOW</DesktopBookButton></DesktopBookWrap>
        </DesktopInner>
        <HeaderDivider $isDesktop />
      </HeaderShell>
    </>
  );
};

export default Header;
