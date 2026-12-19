import styled from 'styled-components';

interface ActiveProps {
  $isExpanded: boolean;
}

export const CustomerReviewCarouselSection = styled.section`
  position: relative;
  padding: 4rem 0;
  background: #000000;
  color: #ffffff;
`;

export const CustomerReviewCarouselInner = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;

  @media (min-width: 768px) {
    padding: 0 7.5rem;
  }
`;

export const CustomerReviewCarouselTitle = styled.h3`
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2.25rem;
  font-weight: 800;
  text-transform: uppercase;
`;

export const CustomerReviewCarouselArrowButton = styled.button<{ $isLeft: boolean }>`
  position: absolute;
  top: 50%;
  z-index: 10;
  padding: 0.75rem;
  border-radius: 9999px;
  background: #262626;
  color: #ffffff;
  transform: translateY(50%);

  &:hover {
    background: #404040;
  }

  ${({ $isLeft }) => ($isLeft ? 'left: 0.5rem;' : 'right: 0.5rem;')}

  @media (min-width: 768px) {
    ${({ $isLeft }) => ($isLeft ? 'left: 4.5rem;' : 'right: 4.5rem;')}
  }
`;

export const CustomerReviewCarouselArrowIcon = styled.svg`
  width: 1.5rem;
  height: 1.5rem;
`;

export const CustomerReviewCarouselScroller = styled.div`
  display: flex;
  overflow-x: auto;
  gap: 1.5rem;
  padding-bottom: 1rem;
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const CustomerReviewCard = styled.div<ActiveProps>`
  flex-shrink: 0;
  max-width: 200px;
  padding: 1.5rem;
  background: #171717;
  transition: all 300ms;
  filter: drop-shadow(0 1px 5px rgba(255, 215, 0, 0.6));
  min-height: ${({ $isExpanded }) => ($isExpanded ? '300px' : '0')};

  @media (min-width: 768px) {
    max-width: calc(25% - 18px);
  }
`;

export const CustomerReviewCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

export const CustomerReviewCardAvatar = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: #9333ea;
`;

export const CustomerReviewCardName = styled.div`
  font-weight: 600;
`;

export const CustomerReviewCardDate = styled.div`
  font-size: 0.75rem;
  color: #9ca3af;
`;

export const CustomerReviewCardStars = styled.div`
  margin-bottom: 0.75rem;
`;

export const CustomerReviewCardText = styled.p`
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
  color: #e5e7eb;
`;

export const CustomerReviewReadMoreButton = styled.button`
  font-size: 0.875rem;
  font-weight: 500;
  color: #fbbf24;
  transition: color 150ms;

  &:hover {
    color: #fcd34d;
  }
`;
