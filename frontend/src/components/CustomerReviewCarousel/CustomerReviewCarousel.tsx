import React, { useEffect, useRef, useState } from 'react';
import { reviews } from '../../constants';
import {
  CustomerReviewCarouselArrowButton,
  CustomerReviewCarouselArrowIcon,
  CustomerReviewReadMoreButton,
  CustomerReviewCardAvatar,
  CustomerReviewCard,
  CustomerReviewCardDate,
  CustomerReviewCardHeader,
  CustomerReviewCardName,
  CustomerReviewCarouselInner,
  CustomerReviewCarouselScroller,
  CustomerReviewCarouselSection,
  CustomerReviewCarouselTitle,
  CustomerReviewCardStars,
  CustomerReviewCardText,
} from './CustomerReviewCarousel.style';

const CustomerReviewCarousel: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const updateArrows = () => {
    if (!ref.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = ref.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    ref.current?.scrollTo({ left: ref.current.scrollLeft + (direction === 'right' ? 300 : -300), behavior: 'smooth' });
    setTimeout(updateArrows, 300);
  };

  const toggle = (id: number) => {
    const next = new Set(expanded);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpanded(next);
  };

  return (
    <CustomerReviewCarouselSection>
      <CustomerReviewCarouselInner>
        <CustomerReviewCarouselTitle>Customer Reviews</CustomerReviewCarouselTitle>
        {showLeft && <CustomerReviewCarouselArrowButton $isLeft onClick={() => scroll('left')} aria-label="Scroll left"><CustomerReviewCarouselArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></CustomerReviewCarouselArrowIcon></CustomerReviewCarouselArrowButton>}
        {showRight && <CustomerReviewCarouselArrowButton $isLeft={false} onClick={() => scroll('right')} aria-label="Scroll right"><CustomerReviewCarouselArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></CustomerReviewCarouselArrowIcon></CustomerReviewCarouselArrowButton>}
        <CustomerReviewCarouselScroller ref={ref} onScroll={updateArrows}>
          {reviews.map((review) => {
            const isExpanded = expanded.has(review.id);
            const text = isExpanded ? review.text : review.text.slice(0, 150) + (review.text.length > 150 ? '...' : '');
            return (
              <CustomerReviewCard key={review.id} $isExpanded={isExpanded}>
                <CustomerReviewCardHeader><CustomerReviewCardAvatar>{review.name.charAt(0)}</CustomerReviewCardAvatar><div><CustomerReviewCardName>{review.name}</CustomerReviewCardName><CustomerReviewCardDate>{review.date}</CustomerReviewCardDate></div></CustomerReviewCardHeader>
                <CustomerReviewCardStars>⭐⭐⭐⭐⭐</CustomerReviewCardStars>
                <CustomerReviewCardText>{text}</CustomerReviewCardText>
                {review.text.length > 150 && <CustomerReviewReadMoreButton onClick={() => toggle(review.id)}>{isExpanded ? 'Read less' : 'Read more'}</CustomerReviewReadMoreButton>}
              </CustomerReviewCard>
            );
          })}
        </CustomerReviewCarouselScroller>
      </CustomerReviewCarouselInner>
    </CustomerReviewCarouselSection>
  );
};

export default CustomerReviewCarousel;
