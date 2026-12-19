import React from 'react';
import Images from '../../shared/assets';
import { contactInfo } from '../../constants';
import {
  Brand,
  ContactDetails,
  ContactList,
  ContactTitle,
  Copyright,
  FooterInner,
  FooterLogo,
  FooterShell,
  FooterTop,
  FacebookIcon,
  InstagramIcon,
  SocialLink,
  Socials,
  TelegramIcon,
  TikTokIcon,
} from './Footer.style';

const Footer: React.FC = () => (
  <FooterShell>
    <FooterTop>
      <FooterInner>
        <Brand>
          <FooterLogo src={Images.mobileLogo} alt="logo" />
          <Socials>
            <SocialLink href="https://www.facebook.com/haymanot.d.terefe/" aria-label="Facebook"><FacebookIcon /></SocialLink>
            <SocialLink href="https://www.instagram.com/haymitewa/" aria-label="Instagram"><InstagramIcon /></SocialLink>
            <SocialLink href="https://t.me/haymitewa" aria-label="Telegram"><TelegramIcon /></SocialLink>
            <SocialLink href="https://www.tiktok.com/@haymi5048?_t=ZT-90c7SidD2bn&_r=1" aria-label="TikTok"><TikTokIcon /></SocialLink>
          </Socials>
        </Brand>
        <ContactDetails>
          <ContactTitle>CONTACT DETAILS</ContactTitle>
          <ContactList>
            <p>Phone: {contactInfo.phone}</p>
            <p>Email: {contactInfo.email}</p>
            <p>Address: {contactInfo.address}</p>
          </ContactList>
        </ContactDetails>
      </FooterInner>
    </FooterTop>
    <Copyright>© {new Date().getFullYear()} Haymi Beauty Lounge. All rights reserved.</Copyright>
  </FooterShell>
);

export default Footer;
