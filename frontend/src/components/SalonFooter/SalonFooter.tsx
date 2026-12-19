import React from 'react';
import Images from '../../shared/assets';
import { contactInfo } from '../../constants';
import {
  SalonFooterBrand,
  SalonFooterContactDetails,
  SalonFooterContactList,
  SalonFooterContactTitle,
  SalonFooterCopyright,
  SalonFooterContent,
  SalonFooterLogo,
  SalonFooterContainer,
  SalonFooterTop,
  SalonFooterFacebookIcon,
  SalonFooterInstagramIcon,
  SalonFooterSocialLink,
  SalonFooterSocialLinks,
  SalonFooterTelegramIcon,
  SalonFooterTikTokIcon,
} from './SalonFooter.style';

const SalonFooter: React.FC = () => (
  <SalonFooterContainer>
    <SalonFooterTop>
      <SalonFooterContent>
        <SalonFooterBrand>
          <SalonFooterLogo src={Images.mobileLogo} alt="logo" />
          <SalonFooterSocialLinks>
            <SalonFooterSocialLink href="https://www.facebook.com/haymanot.d.terefe/" aria-label="Facebook"><SalonFooterFacebookIcon /></SalonFooterSocialLink>
            <SalonFooterSocialLink href="https://www.instagram.com/haymitewa/" aria-label="Instagram"><SalonFooterInstagramIcon /></SalonFooterSocialLink>
            <SalonFooterSocialLink href="https://t.me/haymitewa" aria-label="Telegram"><SalonFooterTelegramIcon /></SalonFooterSocialLink>
            <SalonFooterSocialLink href="https://www.tiktok.com/@haymi5048?_t=ZT-90c7SidD2bn&_r=1" aria-label="TikTok"><SalonFooterTikTokIcon /></SalonFooterSocialLink>
          </SalonFooterSocialLinks>
        </SalonFooterBrand>
        <SalonFooterContactDetails>
          <SalonFooterContactTitle>CONTACT DETAILS</SalonFooterContactTitle>
          <SalonFooterContactList>
            <p>Phone: {contactInfo.phone}</p>
            <p>Email: {contactInfo.email}</p>
            <p>Address: {contactInfo.address}</p>
          </SalonFooterContactList>
        </SalonFooterContactDetails>
      </SalonFooterContent>
    </SalonFooterTop>
    <SalonFooterCopyright>© {new Date().getFullYear()} Haymi Beauty Lounge. All rights reserved.</SalonFooterCopyright>
  </SalonFooterContainer>
);

export default SalonFooter;
