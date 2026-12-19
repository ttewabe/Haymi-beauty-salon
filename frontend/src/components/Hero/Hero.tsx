import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { slides } from '../../constants';
import {
  Actions,
  Description,
  Eyebrow,
  HeroImage,
  HeroSection,
  ImagePane,
  Indicator,
  Indicators,
  LearnMoreButton,
  Phone,
  Slide,
  TextContent,
  TextPane,
  Title,
} from './Hero.style';

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const handleLearnMore = () => {
    if (location.pathname !== '/') {
      navigate('/#services');
    } else {
      document.getElementById('services')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <HeroSection>
      {slides.map((slide, slideIndex) => {
        const isActive = slideIndex === index;

        return (
          <Slide key={slide.id} $isActive={isActive} aria-hidden={!isActive}>
            <ImagePane>
              <HeroImage src={slide.image} alt="" $isActive={isActive} />
            </ImagePane>

            <TextPane>
              <TextContent>
                <Eyebrow>{slide.titleLine1}</Eyebrow>
                <Title>{slide.title}</Title>
                <Description>{slide.description}</Description>
                <Actions>
                  <LearnMoreButton onClick={handleLearnMore}>{slide.cta}</LearnMoreButton>
                  <Phone>{slide.phone}</Phone>
                </Actions>
              </TextContent>
            </TextPane>
          </Slide>
        );
      })}

      <Indicators>
        {slides.map((slide, slideIndex) => (
          <Indicator
            key={slide.id}
            type="button"
            $isActive={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </Indicators>
    </HeroSection>
  );
};

export default Hero;
