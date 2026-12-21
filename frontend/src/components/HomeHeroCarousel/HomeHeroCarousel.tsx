import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { slides, type HeroSlideAction } from '../../constants';
import BookingButton from '../BookingButton';
import {
  HomeHeroCarouselActions,
  HomeHeroCarouselDescription,
  HomeHeroCarouselEyebrow,
  HomeHeroCarouselImage,
  HomeHeroCarouselSection,
  HomeHeroCarouselImagePane,
  HomeHeroCarouselIndicator,
  HomeHeroCarouselIndicators,
  HomeHeroCarouselLearnMoreButton,
  HomeHeroCarouselPhone,
  HomeHeroCarouselSlide,
  HomeHeroCarouselTextContent,
  HomeHeroCarouselTextPane,
  HomeHeroCarouselTitle,
} from './HomeHeroCarousel.style';

const HomeHeroCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const handleSlideAction = (action: HeroSlideAction) => {
    const target = action === 'book-now' ? 'contacts' : 'services';

    navigate(`/#${target}`, {
      state: action === 'book-now' ? { showContact: true } : undefined,
    });
  };

  return (
    <HomeHeroCarouselSection>
      {slides.map((slide, slideIndex) => {
        const isActive = slideIndex === index;
        const ActionButton = slide.action === 'book-now'
          ? BookingButton
          : HomeHeroCarouselLearnMoreButton;

        return (
          <HomeHeroCarouselSlide key={slide.id} $isActive={isActive} aria-hidden={!isActive}>
            <HomeHeroCarouselImagePane>
              <HomeHeroCarouselImage src={slide.image} alt="" $isActive={isActive} />
            </HomeHeroCarouselImagePane>

            <HomeHeroCarouselTextPane>
              <HomeHeroCarouselTextContent>
                {slide.titleLine1 && (
                  <HomeHeroCarouselEyebrow>{slide.titleLine1}</HomeHeroCarouselEyebrow>
                )}
                <HomeHeroCarouselTitle>{slide.title}</HomeHeroCarouselTitle>
                <HomeHeroCarouselDescription>{slide.description}</HomeHeroCarouselDescription>
                <HomeHeroCarouselActions>
                  <ActionButton
                    onClick={() => handleSlideAction(slide.action)}
                  >
                    {slide.cta}
                  </ActionButton>
                  {slide.phone && <HomeHeroCarouselPhone>{slide.phone}</HomeHeroCarouselPhone>}
                </HomeHeroCarouselActions>
              </HomeHeroCarouselTextContent>
            </HomeHeroCarouselTextPane>
          </HomeHeroCarouselSlide>
        );
      })}

      <HomeHeroCarouselIndicators>
        {slides.map((slide, slideIndex) => (
          <HomeHeroCarouselIndicator
            key={slide.id}
            type="button"
            $isActive={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </HomeHeroCarouselIndicators>
    </HomeHeroCarouselSection>
  );
};

export default HomeHeroCarousel;
