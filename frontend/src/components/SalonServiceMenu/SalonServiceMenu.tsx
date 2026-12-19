import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { MENU_ITEMS } from '../../constants';
import {
  SalonServiceMenuDottedLine,
  SalonServiceMenuList,
  SalonServiceMenuCategory,
  SalonServiceMenuCategoryTitle,
  SalonServiceMenuBookingButton,
  SalonServiceMenuButtonWrapper,
  SalonServiceMenuDecoration,
  SalonServiceMenuDescription,
  SalonServiceMenuInner,
  SalonServiceMenuIntroduction,
  SalonServiceMenuOverlay,
  SalonServiceMenuPanel,
  SalonServiceMenuPanelWrapper,
  SalonServiceMenuSection,
  SalonServiceMenuStar,
  SalonServiceMenuSubtitle,
  SalonServiceMenuTilde,
  SalonServiceMenuTitle,
  SalonServiceMenuServiceList,
  SalonServiceMenuServiceName,
  SalonServiceMenuServicePrice,
  SalonServiceMenuServiceRow,
} from './SalonServiceMenu.style';

const SalonServiceMenu: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleBookNow = () =>
    location.pathname !== '/'
      ? navigate('/#contacts')
      : document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <SalonServiceMenuSection style={{ backgroundImage: `url(${Images.welcome})` }}>
      <SalonServiceMenuOverlay />
      <SalonServiceMenuInner>
        <SalonServiceMenuPanelWrapper>
          <SalonServiceMenuPanel>
            <SalonServiceMenuTitle>Service menu</SalonServiceMenuTitle>
            <SalonServiceMenuDecoration>
              <SalonServiceMenuTilde>~</SalonServiceMenuTilde>
              <SalonServiceMenuTilde>~</SalonServiceMenuTilde>
              <SalonServiceMenuTilde>~</SalonServiceMenuTilde>
              <SalonServiceMenuStar>⭐</SalonServiceMenuStar>
            </SalonServiceMenuDecoration>
            <SalonServiceMenuIntroduction>
              <SalonServiceMenuSubtitle>Healthy Hair Services for All Hair Types</SalonServiceMenuSubtitle>
              <SalonServiceMenuDescription>Haymi Salon offers a variety of professional hair care services that will leave you looking and feeling beautiful.</SalonServiceMenuDescription>
            </SalonServiceMenuIntroduction>
            <SalonServiceMenuList>
              {MENU_ITEMS.map((item) => (
                <SalonServiceMenuCategory key={item.category}>
                  <SalonServiceMenuCategoryTitle>{item.category}</SalonServiceMenuCategoryTitle>
                  <SalonServiceMenuServiceList>
                    {item.services.map((service) => (
                      <SalonServiceMenuServiceRow key={service.name}>
                        <SalonServiceMenuServiceName>{service.name}</SalonServiceMenuServiceName>
                        <SalonServiceMenuDottedLine />
                        <SalonServiceMenuServicePrice>{service.price}</SalonServiceMenuServicePrice>
                      </SalonServiceMenuServiceRow>
                    ))}
                  </SalonServiceMenuServiceList>
                </SalonServiceMenuCategory>
              ))}
            </SalonServiceMenuList>
            <SalonServiceMenuButtonWrapper><SalonServiceMenuBookingButton onClick={handleBookNow}>Book Now</SalonServiceMenuBookingButton></SalonServiceMenuButtonWrapper>
          </SalonServiceMenuPanel>
        </SalonServiceMenuPanelWrapper>
      </SalonServiceMenuInner>
    </SalonServiceMenuSection>
  );
};

export default SalonServiceMenu;
