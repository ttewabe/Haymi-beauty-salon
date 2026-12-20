import React from 'react';
import { useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import { SalonCallToActionBookingButton, SalonCallToActionContent, SalonCallToActionSectionContainer, SalonCallToActionDescription, SalonCallToActionTitle } from './SalonCallToActionSection.style';

const SalonCallToActionSection: React.FC = () => {
  const navigate = useNavigate();
  const handleBookNow = () =>
    navigate('/#contacts', { state: { showContact: true } });

  return (
    <SalonCallToActionSectionContainer style={{ backgroundImage: `url(${Images.blurBackgroundBelowWarmWelcome})` }}>
      <SalonCallToActionContent>
        <SalonCallToActionTitle>Are you ready to Haymi Salon?</SalonCallToActionTitle>
        <SalonCallToActionDescription>
          Let us create a look that truly reflects you. At Haymi Salon, we design styles that fit
          your personality and help you feel confident and beautiful. Seeing our clients smile after
          their transformation is what we love most.
        </SalonCallToActionDescription>
        <SalonCallToActionBookingButton onClick={handleBookNow}>Book Now</SalonCallToActionBookingButton>
      </SalonCallToActionContent>
    </SalonCallToActionSectionContainer>
  );
};

export default SalonCallToActionSection;
