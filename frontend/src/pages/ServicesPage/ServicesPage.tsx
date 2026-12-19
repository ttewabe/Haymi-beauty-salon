import React, { useCallback, useEffect, useRef, useState } from 'react';
import SalonServiceFlipCard from '../../components/SalonServiceFlipCard';
import { services } from '../../constants';
import {
  ServicesPageCarouselArrowButton,
  ServicesPageCarouselArrowIcon,
  ServicesPageCardWrapper,
  ServicesPageCardScroller,
  ServicesPageCarouselWrapper,
  ServicesPageEyebrow,
  ServicesPageHeader,
  ServicesPageInner,
  ServicesPageSection,
  ServicesPageTitle,
} from './ServicesPage.style';

const ServicesPage: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const isScrollingRef = useRef(false);

  const update = () => {
    if (!ref.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = ref.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    update();
    ref.current?.addEventListener('scroll', update);
    return () => ref.current?.removeEventListener('scroll', update);
  }, []);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!ref.current || isScrollingRef.current) return;
    isScrollingRef.current = true;
    ref.current.scrollBy({ left: direction === 'left' ? -300 : 300, behavior: 'smooth' });
    window.setTimeout(() => {
      isScrollingRef.current = false;
    }, 500);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => scroll('right'), 10000);
    return () => window.clearInterval(interval);
  }, [scroll]);

  return (
    <ServicesPageSection>
      <ServicesPageInner>
        <ServicesPageHeader>
          <ServicesPageEyebrow>Our Services</ServicesPageEyebrow>
          <ServicesPageTitle>What We Do</ServicesPageTitle>
        </ServicesPageHeader>
        <ServicesPageCarouselWrapper>
          {showLeft && <ServicesPageCarouselArrowButton $isLeft onClick={() => scroll('left')} aria-label="Scroll left"><ServicesPageCarouselArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></ServicesPageCarouselArrowIcon></ServicesPageCarouselArrowButton>}
          {showRight && <ServicesPageCarouselArrowButton $isLeft={false} onClick={() => scroll('right')} aria-label="Scroll right"><ServicesPageCarouselArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></ServicesPageCarouselArrowIcon></ServicesPageCarouselArrowButton>}
          <ServicesPageCardScroller ref={ref}>
            {services.map((service) => (
              <ServicesPageCardWrapper key={service.id}>
                <SalonServiceFlipCard img={service.img} title={service.title} id={service.id} category={service.category} />
              </ServicesPageCardWrapper>
            ))}
          </ServicesPageCardScroller>
        </ServicesPageCarouselWrapper>
      </ServicesPageInner>
    </ServicesPageSection>
  );
};

export default ServicesPage;
