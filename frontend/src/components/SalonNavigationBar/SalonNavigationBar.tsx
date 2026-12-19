import React from 'react';
import Images from '../../shared/assets';
import {
  SalonNavigationCurlImage,
  SalonNavigationBarInner,
  SalonNavigationCurlItem,
  SalonNavigationItem,
  SalonNavigationItemLarge,
  SalonNavigationList,
  SalonNavigationLogo,
  SalonNavigationBarContainer,
} from './SalonNavigationBar.style';

const SalonNavigationBar: React.FC = () => {
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <SalonNavigationBarContainer>
      <SalonNavigationBarInner>
        <SalonNavigationList>
          <SalonNavigationCurlItem onClick={() => scrollToSection('book')}>
            <SalonNavigationCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" />
          </SalonNavigationCurlItem>
          <SalonNavigationItemLarge onClick={() => scrollToSection('home')}>Home</SalonNavigationItemLarge>
          <SalonNavigationItem onClick={() => scrollToSection('services')}>Services</SalonNavigationItem>
          <SalonNavigationItem onClick={() => scrollToSection('book')}>
            <SalonNavigationLogo src={Images.logo} alt="Haymi Beauty Logo" />
          </SalonNavigationItem>
          <SalonNavigationItemLarge onClick={() => scrollToSection('about')}>About</SalonNavigationItemLarge>
          <SalonNavigationItemLarge onClick={() => scrollToSection('contact')}>Contact</SalonNavigationItemLarge>
          <SalonNavigationCurlItem onClick={() => scrollToSection('book')}>
            <SalonNavigationCurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" />
          </SalonNavigationCurlItem>
        </SalonNavigationList>
      </SalonNavigationBarInner>
    </SalonNavigationBarContainer>
  );
};

export default SalonNavigationBar;
