import React from 'react';
import { useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { MENU_ITEMS } from '../../constants';
import {
  SalonPriceMenuDottedLine,
  SalonPriceMenuList,
  SalonPriceMenuCategory,
  SalonPriceMenuCategoryTitle,
  SalonPriceMenuBookingButton,
  SalonPriceMenuButtonWrapper,
  SalonPriceMenuDecoration,
  SalonPriceMenuDescription,
  SalonPriceMenuInner,
  SalonPriceMenuIntroduction,
  SalonPriceMenuOverlay,
  SalonPriceMenuPanel,
  SalonPriceMenuPanelWrapper,
  SalonPriceMenuSection,
  SalonPriceMenuStar,
  SalonPriceMenuSubtitle,
  SalonPriceMenuTilde,
  SalonPriceMenuTitle,
  SalonPriceMenuServiceList,
  SalonPriceMenuServiceName,
  SalonPriceMenuServicePrice,
  SalonPriceMenuServiceRow,
} from './SalonPriceMenu.style';

const SalonPriceMenu: React.FC = () => {
  const navigate = useNavigate();
  const handleBookNow = () =>
    navigate('/#contacts', { state: { showContact: true } });

  return (
    <SalonPriceMenuSection style={{ backgroundImage: `url(${Images.welcome})` }}>
      <SalonPriceMenuOverlay />
      <SalonPriceMenuInner>
        <SalonPriceMenuPanelWrapper>
          <SalonPriceMenuPanel>
            <SalonPriceMenuTitle>Service menu</SalonPriceMenuTitle>
            <SalonPriceMenuDecoration>
              <SalonPriceMenuTilde>~</SalonPriceMenuTilde>
              <SalonPriceMenuTilde>~</SalonPriceMenuTilde>
              <SalonPriceMenuTilde>~</SalonPriceMenuTilde>
              <SalonPriceMenuStar>⭐</SalonPriceMenuStar>
            </SalonPriceMenuDecoration>
            <SalonPriceMenuIntroduction>
              <SalonPriceMenuSubtitle>Healthy Hair Services for All Hair Types</SalonPriceMenuSubtitle>
              <SalonPriceMenuDescription>Haymi Salon offers a variety of professional hair care services that will leave you looking and feeling beautiful.</SalonPriceMenuDescription>
            </SalonPriceMenuIntroduction>
            <SalonPriceMenuList>
              {MENU_ITEMS.map((item) => (
                <SalonPriceMenuCategory key={item.category}>
                  <SalonPriceMenuCategoryTitle>{item.category}</SalonPriceMenuCategoryTitle>
                  <SalonPriceMenuServiceList>
                    {item.services.map((service) => (
                      <SalonPriceMenuServiceRow key={service.name}>
                        <SalonPriceMenuServiceName>{service.name}</SalonPriceMenuServiceName>
                        <SalonPriceMenuDottedLine />
                        <SalonPriceMenuServicePrice>{service.price}</SalonPriceMenuServicePrice>
                      </SalonPriceMenuServiceRow>
                    ))}
                  </SalonPriceMenuServiceList>
                </SalonPriceMenuCategory>
              ))}
            </SalonPriceMenuList>
            <SalonPriceMenuButtonWrapper><SalonPriceMenuBookingButton onClick={handleBookNow}>Book Now</SalonPriceMenuBookingButton></SalonPriceMenuButtonWrapper>
          </SalonPriceMenuPanel>
        </SalonPriceMenuPanelWrapper>
      </SalonPriceMenuInner>
    </SalonPriceMenuSection>
  );
};

export default SalonPriceMenu;
