import React, { useEffect, useRef, useState } from 'react';
import { reviews } from '../../constants';
import {
  ArrowButton,
  ArrowIcon,
  ReadMore,
  ReviewAvatar,
  ReviewCard,
  ReviewDate,
  ReviewHeader,
  ReviewName,
  ReviewsInner,
  ReviewsScroller,
  ReviewsSection,
  ReviewsTitle,
  ReviewStars,
  ReviewText,
} from './Reviews.style';

const Reviews: React.FC = () => {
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
    <ReviewsSection>
      <ReviewsInner>
        <ReviewsTitle>Customer Reviews</ReviewsTitle>
        {showLeft && <ArrowButton $isLeft onClick={() => scroll('left')} aria-label="Scroll left"><ArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></ArrowIcon></ArrowButton>}
        {showRight && <ArrowButton $isLeft={false} onClick={() => scroll('right')} aria-label="Scroll right"><ArrowIcon fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></ArrowIcon></ArrowButton>}
        <ReviewsScroller ref={ref} onScroll={updateArrows}>
          {reviews.map((review) => {
            const isExpanded = expanded.has(review.id);
            const text = isExpanded ? review.text : review.text.slice(0, 150) + (review.text.length > 150 ? '...' : '');
            return (
              <ReviewCard key={review.id} $isExpanded={isExpanded}>
                <ReviewHeader><ReviewAvatar>{review.name.charAt(0)}</ReviewAvatar><div><ReviewName>{review.name}</ReviewName><ReviewDate>{review.date}</ReviewDate></div></ReviewHeader>
                <ReviewStars>⭐⭐⭐⭐⭐</ReviewStars>
                <ReviewText>{text}</ReviewText>
                {review.text.length > 150 && <ReadMore onClick={() => toggle(review.id)}>{isExpanded ? 'Read less' : 'Read more'}</ReadMore>}
              </ReviewCard>
            );
          })}
        </ReviewsScroller>
      </ReviewsInner>
    </ReviewsSection>
  );
};

export default Reviews;
