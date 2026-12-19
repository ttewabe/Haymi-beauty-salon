import React from 'react';
import BelowHero from '../../components/BelowHero';
import BelowWarmWelcome from '../../components/BelowWarmWelcome';
import Hero from '../../components/Hero';
import Pricing from '../../components/Pricing';
import Reviews from '../../components/Reviews';
import Contact from '../Contact';
import Services from '../Services';
import { HomeSection, HomeShell } from './Home.style';

const Home: React.FC = () => (
  <HomeShell>
    <Hero />
    <BelowHero />
    <HomeSection id="services"><Services /></HomeSection>
    <BelowWarmWelcome />
    <HomeSection id="pricing"><Pricing /></HomeSection>
    <Reviews />
    <HomeSection id="contacts"><Contact /></HomeSection>
  </HomeShell>
);

export default Home;
