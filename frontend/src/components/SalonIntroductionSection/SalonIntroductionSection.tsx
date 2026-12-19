import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import {
  SalonIntroductionBookingButton,
  SalonIntroductionTextColumn,
  SalonIntroductionImage,
  SalonIntroductionContentRow,
  SalonIntroductionSectionContainer,
  SalonIntroductionDescription,
  SalonIntroductionTitle,
} from './SalonIntroductionSection.style';

const SalonIntroductionSection: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleBookNow = () =>
    location.pathname !== '/'
      ? navigate('/#contacts')
      : document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <SalonIntroductionSectionContainer style={{ backgroundImage: `url(${Images.blurBackgroundBelowWarmWelcome})` }}>
      <SalonIntroductionContentRow>
        <SalonIntroductionImage src={Images.belowHero} alt="below-hero" />
        <SalonIntroductionTextColumn>
          <SalonIntroductionTitle>Time For A Change?</SalonIntroductionTitle>
          <SalonIntroductionDescription>
            Welcome to <strong>Haymi Salon</strong>, a friendly hair and beauty salon in Lavon. We
            enjoy meeting new clients and making everyone feel comfortable and relaxed.<br />
            Our stylists focus on giving you a look that suits you and brings out your natural
            beauty. Whether you want a small change or a brand-new style, we are here to help.
          </SalonIntroductionDescription>
          <SalonIntroductionBookingButton onClick={handleBookNow}>Book Now</SalonIntroductionBookingButton>
        </SalonIntroductionTextColumn>
      </SalonIntroductionContentRow>
    </SalonIntroductionSectionContainer>
  );
};

export default SalonIntroductionSection;
