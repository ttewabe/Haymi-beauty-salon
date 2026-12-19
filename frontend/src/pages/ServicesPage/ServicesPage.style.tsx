import styled from 'styled-components';

export const ServicesPageSection = styled.section`
  padding: 3rem 1rem;
  background: #000000;
  color: #ffffff;

  @media (min-width: 768px) {
    padding: 3.5rem 7.5rem;
  }
`;

export const ServicesPageInner = styled.div`
  width: 100%;
  margin: 0 auto;
`;

export const ServicesPageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 3rem;
  text-align: center;

  @media (min-width: 768px) {
    margin-bottom: 4rem;
  }
`;

export const ServicesPageEyebrow = styled.p`
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #f59e0b;

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

export const ServicesPageTitle = styled.h2`
  margin-top: 0.5rem;
  font-size: 1.875rem;
  font-weight: 800;
  letter-spacing: 0.025em;

  @media (min-width: 768px) {
    font-size: 2.25rem;
  }
`;

export const ServicesPageCarouselWrapper = styled.div`
  position: relative;
`;

export const ServicesPageCarouselArrowButton = styled.button<{ $isLeft: boolean }>`
  position: absolute;
  top: 50%;
  z-index: 10;
  display: none;
  width: 2.5rem;
  height: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: #d97706;
  color: #ffffff;
  transform: translateY(-50%);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #b45309;
  }

  ${({ $isLeft }) =>
    $isLeft
      ? 'left: 0; transform: translate(-4.5rem, -50%);'
      : 'right: 0; transform: translate(3.75rem, -50%);'}

  @media (min-width: 768px) {
    display: flex;
  }
`;

export const ServicesPageCarouselArrowIcon = styled.svg`
  width: 1.5rem;
  height: 1.5rem;
`;

export const ServicesPageCardScroller = styled.div`
  display: flex;
  width: 100%;
  overflow-x: auto;
  gap: 2.5rem;
  padding-left: 3rem;
  padding-bottom: 1rem;
  scroll-snap-type: x mandatory;
  -ms-overflow-style: none;
  scrollbar-width: none;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 768px) {
    padding-bottom: 2rem;
  }
`;

export const ServicesPageCardWrapper = styled.div`
  flex-shrink: 0;
  width: 13rem;
  margin-right: 1.5rem;
  scroll-snap-align: start;

  &:last-child {
    margin-right: 0;
  }

  @media (min-width: 768px) {
    width: 15rem;
  }
`;
