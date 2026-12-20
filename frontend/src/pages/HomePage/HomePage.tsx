import React from 'react';
import SalonCallToActionSection from '../../components/SalonCallToActionSection';
import HomeHeroCarousel from '../../components/HomeHeroCarousel';
import SalonServiceMenu from '../../components/SalonServiceMenu';
import CustomerReviewCarousel from '../../components/CustomerReviewCarousel';
import ContactPage from '../ContactPage';
import ServicesPage from '../ServicesPage';
import { HomePageSection, HomePageContainer } from './HomePage.style';

const HomePage: React.FC = () => (
  <HomePageContainer>
    <HomeHeroCarousel />
    <HomePageSection id="services"><ServicesPage /></HomePageSection>
    <SalonCallToActionSection />
    <HomePageSection id="pricing"><SalonServiceMenu /></HomePageSection>
    <CustomerReviewCarousel />
    <HomePageSection id="contacts"><ContactPage /></HomePageSection>
  </HomePageContainer>
);

export default HomePage;
