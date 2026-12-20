import React from 'react';
import { useLocation } from 'react-router-dom';
import SalonCallToActionSection from '../../components/SalonCallToActionSection';
import HomeHeroCarousel from '../../components/HomeHeroCarousel';
import SalonServiceMenu from '../../components/SalonServiceMenu';
import CustomerReviewCarousel from '../../components/CustomerReviewCarousel';
import ContactPage from '../ContactPage';
import ServicesPage from '../ServicesPage';
import { HomePageSection, HomePageContainer } from './HomePage.style';

interface ContactNavigationState {
  showContact?: boolean;
}

const HomePage: React.FC = () => {
  const location = useLocation();
  const state = location.state as ContactNavigationState | null;
  const showContact = state?.showContact === true;

  return (
    <HomePageContainer>
      <HomeHeroCarousel />
      <HomePageSection id="services"><ServicesPage /></HomePageSection>
      <SalonCallToActionSection />
      <HomePageSection id="pricing"><SalonServiceMenu /></HomePageSection>
      <CustomerReviewCarousel />
      {showContact && <HomePageSection id="contacts"><ContactPage /></HomePageSection>}
    </HomePageContainer>
  );
};

export default HomePage;
