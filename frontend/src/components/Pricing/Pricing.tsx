import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { MENU_ITEMS } from '../../constants';
import {
  DottedLine,
  MenuList,
  MenuSection,
  MenuTitle,
  PricingButton,
  PricingButtonWrap,
  PricingDecor,
  PricingDescription,
  PricingInner,
  PricingIntro,
  PricingOverlay,
  PricingPanel,
  PricingPanelWrap,
  PricingSection,
  PricingStar,
  PricingSubtitle,
  PricingTilde,
  PricingTitle,
  ServiceList,
  ServiceName,
  ServicePrice,
  ServiceRow,
} from './Pricing.style';

const Pricing: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleBookNow = () =>
    location.pathname !== '/'
      ? navigate('/#contacts')
      : document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <PricingSection style={{ backgroundImage: `url(${Images.welcome})` }}>
      <PricingOverlay />
      <PricingInner>
        <PricingPanelWrap>
          <PricingPanel>
            <PricingTitle>Service menu</PricingTitle>
            <PricingDecor>
              <PricingTilde>~</PricingTilde>
              <PricingTilde>~</PricingTilde>
              <PricingTilde>~</PricingTilde>
              <PricingStar>⭐</PricingStar>
            </PricingDecor>
            <PricingIntro>
              <PricingSubtitle>Healthy Hair Services for All Hair Types</PricingSubtitle>
              <PricingDescription>Haymi Salon offers a variety of professional hair care services that will leave you looking and feeling beautiful.</PricingDescription>
            </PricingIntro>
            <MenuList>
              {MENU_ITEMS.map((item) => (
                <MenuSection key={item.category}>
                  <MenuTitle>{item.category}</MenuTitle>
                  <ServiceList>
                    {item.services.map((service) => (
                      <ServiceRow key={service.name}>
                        <ServiceName>{service.name}</ServiceName>
                        <DottedLine />
                        <ServicePrice>{service.price}</ServicePrice>
                      </ServiceRow>
                    ))}
                  </ServiceList>
                </MenuSection>
              ))}
            </MenuList>
            <PricingButtonWrap><PricingButton onClick={handleBookNow}>Book Now</PricingButton></PricingButtonWrap>
          </PricingPanel>
        </PricingPanelWrap>
      </PricingInner>
    </PricingSection>
  );
};

export default Pricing;
