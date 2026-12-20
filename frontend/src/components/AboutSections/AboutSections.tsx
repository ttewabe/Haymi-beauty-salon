import React from 'react';
import { useNavigate } from 'react-router-dom';
import Images from '../../shared/assets';
import SalonCallToActionSection from '../SalonCallToActionSection';
import {
  AboutBookingButton,
  AboutIntroductionDescription,
  AboutIntroductionImage,
  AboutIntroductionSection,
  AboutIntroductionText,
  AboutIntroductionTitle,
} from './AboutSections.style';

const AboutSections: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <AboutIntroductionSection
        id="about"
        style={{ backgroundImage: `url(${Images.blurBackgroundBelowWarmWelcome})` }}
      >
        <AboutIntroductionImage src={Images.belowHero} alt="Haymi Salon stylist" />
        <AboutIntroductionText>
          <AboutIntroductionTitle>TIME FOR A CHANGE?</AboutIntroductionTitle>
          <AboutIntroductionDescription>
            Welcome to <strong>Haymi Salon</strong>, a friendly hair and beauty salon in Lavon. We
            enjoy meeting new clients and making everyone feel comfortable and relaxed.
            <br />
            <br />
            Our stylists focus on giving you a look that suits you and brings out your natural
            beauty. Whether you want a small change or a brand-new style, we are here to help.
          </AboutIntroductionDescription>
          <AboutBookingButton
            onClick={() => navigate('/#contacts', { state: { showContact: true } })}
          >
            BOOK NOW
          </AboutBookingButton>
        </AboutIntroductionText>
      </AboutIntroductionSection>
      <SalonCallToActionSection />
    </>
  );
};

export default AboutSections;
