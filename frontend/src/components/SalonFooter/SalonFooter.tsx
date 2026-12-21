import React from 'react';
import { FaFacebookF, FaInstagram, FaTelegram, FaTiktok } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { contactInfo, navLinks } from '../../constants';
import {
  SalonFooterBottom,
  SalonFooterBrandLink,
  SalonFooterBrandName,
  SalonFooterBrandSubtitle,
  SalonFooterContact,
  SalonFooterContactItem,
  SalonFooterContactList,
  SalonFooterContent,
  SalonFooterContainer,
  SalonFooterDescription,
  SalonFooterHeading,
  SalonFooterInner,
  SalonFooterMonogram,
  SalonFooterNavigation,
  SalonFooterNavigationHeading,
  SalonFooterNavigationLink,
  SalonFooterNavigationList,
  SalonFooterSocialLink,
  SalonFooterSocialLinks,
  SalonFooterTagline,
} from './SalonFooter.style';

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'instant' });

const SalonFooter: React.FC = () => (
  <SalonFooterContainer>
    <SalonFooterInner>
      <SalonFooterContent>
        <div>
          <SalonFooterBrandLink to="/" onClick={scrollToTop}>
            <SalonFooterMonogram aria-hidden="true">HS</SalonFooterMonogram>
            <SalonFooterBrandName>
              Haymi Salon
              <SalonFooterBrandSubtitle>HAIR &amp; BEAUTY</SalonFooterBrandSubtitle>
            </SalonFooterBrandName>
          </SalonFooterBrandLink>
          <SalonFooterDescription>
            A friendly hair and beauty salon in Lavon, helping you find a look that reflects you.
          </SalonFooterDescription>
          <SalonFooterSocialLinks>
            <SalonFooterSocialLink $platform="facebook" href="https://www.facebook.com/haymanot.d.terefe/" aria-label="Facebook"><FaFacebookF aria-hidden="true" /></SalonFooterSocialLink>
            <SalonFooterSocialLink $platform="instagram" href="https://www.instagram.com/haymitewa/" aria-label="Instagram"><FaInstagram aria-hidden="true" /></SalonFooterSocialLink>
            <SalonFooterSocialLink $platform="telegram" href="https://t.me/haymitewa" aria-label="Telegram"><FaTelegram aria-hidden="true" /></SalonFooterSocialLink>
            <SalonFooterSocialLink $platform="tiktok" href="https://www.tiktok.com/@haymi5048?_t=ZT-90c7SidD2bn&_r=1" aria-label="TikTok"><FaTiktok aria-hidden="true" /></SalonFooterSocialLink>
          </SalonFooterSocialLinks>
        </div>
        <SalonFooterNavigation aria-label="Footer navigation">
          <SalonFooterNavigationHeading>Explore</SalonFooterNavigationHeading>
          <SalonFooterNavigationList>
            <li><SalonFooterNavigationLink to="/" onClick={scrollToTop}>Home</SalonFooterNavigationLink></li>
            {navLinks.map((link) => (
              <li key={link.id}>
                <SalonFooterNavigationLink
                  to={link.href}
                  onClick={link.href === '/about#about' ? undefined : scrollToTop}
                >
                  {link.label}
                </SalonFooterNavigationLink>
              </li>
            ))}
          </SalonFooterNavigationList>
        </SalonFooterNavigation>
        <SalonFooterContact>
          <SalonFooterHeading>Connect With Us</SalonFooterHeading>
          <SalonFooterContactList>
            <SalonFooterContactItem>{contactInfo.address}<FiMapPin aria-hidden="true" /></SalonFooterContactItem>
            <SalonFooterContactItem><a href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`}>{contactInfo.phone}</a><FiPhone aria-hidden="true" /></SalonFooterContactItem>
            <SalonFooterContactItem><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a><FiMail aria-hidden="true" /></SalonFooterContactItem>
          </SalonFooterContactList>
        </SalonFooterContact>
      </SalonFooterContent>
      <SalonFooterBottom>
        <p>© {new Date().getFullYear()} <strong>Haymi Beauty Lounge.</strong> All rights reserved.</p>
        <SalonFooterTagline>Styles that reflect you</SalonFooterTagline>
      </SalonFooterBottom>
    </SalonFooterInner>
  </SalonFooterContainer>
);

export default SalonFooter;
