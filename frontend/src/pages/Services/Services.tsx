import React, { useCallback, useEffect, useRef, useState } from 'react';
import ServiceCard from '../../components/ServiceCard';
import { services } from '../../constants';
import {
  ArrowButton,
  ArrowIcon,
  CardWrap,
  CardsScroller,
  ScrollerWrap,
  ServicesEyebrow,
  ServicesHeader,
  ServicesInner,
  ServicesSection,
  ServicesTitle,
} from './Services.style';

const Services: React.FC = () => {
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
    <ServicesSection>
      <ServicesInner>
        <ServicesHeader>
          <ServicesEyebrow>Our Services</ServicesEyebrow>
          <ServicesTitle>What We Do</ServicesTitle>
        </ServicesHeader>
        <ScrollerWrap>
          {showLeft && <ArrowButton $isLeft onClick={() => scroll('left')} aria-label="Scroll left"><ArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></ArrowIcon></ArrowButton>}
          {showRight && <ArrowButton $isLeft={false} onClick={() => scroll('right')} aria-label="Scroll right"><ArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></ArrowIcon></ArrowButton>}
          <CardsScroller ref={ref}>
            {services.map((service) => (
              <CardWrap key={service.id}>
                <ServiceCard img={service.img} title={service.title} id={service.id} category={service.category} />
              </CardWrap>
            ))}
          </CardsScroller>
        </ScrollerWrap>
      </ServicesInner>
    </ServicesSection>
  );
};

export default Services;
