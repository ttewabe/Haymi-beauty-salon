import React from 'react';
import { useNavigate } from 'react-router-dom';
import SalonServiceFlipCard from '../../components/SalonServiceFlipCard';
import SalonPriceMenu from '../../components/SalonPriceMenu';
import { services } from '../../constants';
import {
  ServicesPageCardGrid,
  ServicesPageBookingButton,
  ServicesPageBookingWrapper,
  ServicesPageEyebrow,
  ServicesPageHeader,
  ServicesPageInner,
  ServicesPageSection,
  ServicesPageTitle,
} from './ServicesPage.style';

const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <ServicesPageSection>
      <ServicesPageInner>
        <ServicesPageHeader>
          <ServicesPageEyebrow>Our Services</ServicesPageEyebrow>
          <ServicesPageTitle>What We Do</ServicesPageTitle>
        </ServicesPageHeader>
        <ServicesPageCardGrid>
          {services.map((service) => (
            <SalonServiceFlipCard
              key={service.id}
              img={service.img}
              title={service.title}
              id={service.id}
              category={service.category}
            />
          ))}
        </ServicesPageCardGrid>
        <ServicesPageBookingWrapper>
          <ServicesPageBookingButton
            onClick={() => navigate('/#contacts', { state: { showContact: true } })}
          >
            Book Now
          </ServicesPageBookingButton>
        </ServicesPageBookingWrapper>
        <SalonPriceMenu />
      </ServicesPageInner>
    </ServicesPageSection>
  );
};

export default ServicesPage;
