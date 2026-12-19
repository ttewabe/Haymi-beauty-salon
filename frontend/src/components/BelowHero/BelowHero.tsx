import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import {
  BelowHeroButton,
  BelowHeroContent,
  BelowHeroImage,
  BelowHeroInner,
  BelowHeroSection,
  BelowHeroText,
  BelowHeroTitle,
} from './BelowHero.style';

const BelowHero: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleBookNow = () =>
    location.pathname !== '/'
      ? navigate('/#contacts')
      : document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <BelowHeroSection style={{ backgroundImage: `url(${Images.blurBackgroundBelowWarmWelcome})` }}>
      <BelowHeroInner>
        <BelowHeroImage src={Images.belowHero} alt="below-hero" />
        <BelowHeroContent>
          <BelowHeroTitle>Time For A Change?</BelowHeroTitle>
          <BelowHeroText>
            Welcome to <strong>Haymi Salon</strong>, a friendly hair and beauty salon in Lavon. We
            enjoy meeting new clients and making everyone feel comfortable and relaxed.<br />
            Our stylists focus on giving you a look that suits you and brings out your natural
            beauty. Whether you want a small change or a brand-new style, we are here to help.
          </BelowHeroText>
          <BelowHeroButton onClick={handleBookNow}>Book Now</BelowHeroButton>
        </BelowHeroContent>
      </BelowHeroInner>
    </BelowHeroSection>
  );
};

export default BelowHero;
