import React from 'react';
import Images from '../../shared/assets';
import {
  CurlImage,
  NavbarInner,
  NavbarCurlItem,
  NavbarItem,
  NavbarItemLarge,
  NavbarList,
  NavbarLogo,
  NavbarShell,
} from './Navbar.style';

const Navbar: React.FC = () => {
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <NavbarShell>
      <NavbarInner>
        <NavbarList>
          <NavbarCurlItem onClick={() => scrollToSection('book')}>
            <CurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" />
          </NavbarCurlItem>
          <NavbarItemLarge onClick={() => scrollToSection('home')}>Home</NavbarItemLarge>
          <NavbarItem onClick={() => scrollToSection('services')}>Services</NavbarItem>
          <NavbarItem onClick={() => scrollToSection('book')}>
            <NavbarLogo src={Images.logo} alt="Haymi Beauty Logo" />
          </NavbarItem>
          <NavbarItemLarge onClick={() => scrollToSection('about')}>About</NavbarItemLarge>
          <NavbarItemLarge onClick={() => scrollToSection('contact')}>Contact</NavbarItemLarge>
          <NavbarCurlItem onClick={() => scrollToSection('book')}>
            <CurlImage src="https://uploads-ssl.webflow.com/5d13857a4859bb32ead897a3/5d163e91e4cfbb4aa08691f3_Curl%20Right.svg" alt="Decor Right" />
          </NavbarCurlItem>
        </NavbarList>
      </NavbarInner>
    </NavbarShell>
  );
};

export default Navbar;
