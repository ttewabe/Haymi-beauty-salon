import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { WelcomeButton, WelcomeInner, WelcomeSection, WelcomeText, WelcomeTitle } from './BelowWarmWelcome.style';

const BelowWarmWelcome: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleBookNow = () =>
    location.pathname !== '/'
      ? navigate('/#contacts')
      : document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <WelcomeSection style={{ backgroundImage: `url(${Images.blurBackgroundBelowWarmWelcome})` }}>
      <WelcomeInner>
        <WelcomeTitle>Are you ready to Haymi Salon?</WelcomeTitle>
        <WelcomeText>
          Let us create a look that truly reflects you. At Haymi Salon, we design styles that fit
          your personality and help you feel confident and beautiful. Seeing our clients smile after
          their transformation is what we love most.
        </WelcomeText>
        <WelcomeButton onClick={handleBookNow}>Book Now</WelcomeButton>
      </WelcomeInner>
    </WelcomeSection>
  );
};

export default BelowWarmWelcome;
