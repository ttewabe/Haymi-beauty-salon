import styled from 'styled-components';

interface ActiveProps {
  $isActive: boolean;
}

export const HomeHeroCarouselSection = styled.section`
  position: relative;
  margin-top: var(--header-height, 81px);
  height: calc(100vh - var(--header-height, 81px) + 240px);
  overflow: hidden;
  color: #ffffff;
`;

export const HomeHeroCarouselSlide = styled.div<ActiveProps>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: #111827;
  color: #ffffff;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  z-index: ${({ $isActive }) => ($isActive ? 10 : 0)};
  transition: opacity 1000ms;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

export const HomeHeroCarouselImagePane = styled.div`
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  padding: 0;

  @media (min-width: 768px) {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    padding: 0 10%;
  }
`;

export const HomeHeroCarouselImage = styled.img<ActiveProps>`
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
  filter: ${({ $isActive }) =>
    $isActive ? 'grayscale(10%) brightness(80%)' : 'grayscale(30%) brightness(60%)'};

  @media (min-width: 768px) {
    object-fit: contain;
    object-position: center;
  }
`;

export const HomeHeroCarouselTextPane = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding: 0 1rem;
  background: linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.55));
  z-index: 1;

  @media (min-width: 768px) {
    position: absolute;
    inset: 0;
    justify-content: center;
    padding: 0 2rem;
  }
`;

export const HomeHeroCarouselTextContent = styled.div`
  display: flex;
  width: 100%;
  max-width: 36rem;
  flex-direction: column;
  gap: 0.75rem;
  text-align: center;

  @media (min-width: 768px) {
    width: 70%;
    gap: 1rem;
    text-align: center;
  }
`;

export const HomeHeroCarouselEyebrow = styled.p`
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: #fbbf24;

  @media (min-width: 768px) {
    font-size: 1.25rem;
  }
`;

export const HomeHeroCarouselTitle = styled.h1`
  white-space: pre-wrap;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  line-height: 1.25;
  color: #ffffff;

  @media (min-width: 768px) {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }

  @media (min-width: 1024px) {
    font-size: 3rem;
    line-height: 1;
  }
`;

export const HomeHeroCarouselDescription = styled.p`
  margin-left: auto;
  margin-right: auto;
  max-width: 32rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: #e5e7eb;
  white-space: pre-line;

  @media (min-width: 768px) {
    margin-left: 0;
    margin-right: 0;
    font-size: 1rem;
    line-height: 1.5rem;
  }
`;

export const HomeHeroCarouselActions = styled.div`
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  @media (min-width: 768px) {
    margin-top: 1.5rem;
    flex-direction: row;
    justify-content: flex-start;
  }
`;

export const HomeHeroCarouselLearnMoreButton = styled.button`
  cursor: pointer;
  border-radius: 0.375rem;
  background: #d97706;
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #ffffff;

  &:hover {
    background: #ffffff;
    color: #000000;
  }

  @media (min-width: 768px) {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    line-height: 1.5rem;
  }
`;

export const HomeHeroCarouselPhone = styled.span`
  font-size: 0.875rem;
  line-height: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #ffffff;

  @media (min-width: 768px) {
    font-size: 1rem;
    line-height: 1.5rem;
  }
`;

export const HomeHeroCarouselIndicators = styled.div`
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 20;

  @media (min-width: 768px) {
    gap: 0.75rem;
  }
`;

export const HomeHeroCarouselIndicator = styled.button<ActiveProps>`
  width: 1.5rem;
  height: 0.25rem;
  border-radius: 9999px;
  background: ${({ $isActive }) => ($isActive ? '#d97706' : 'rgba(255, 255, 255, 0.6)')};

  @media (min-width: 768px) {
    width: 2rem;
    height: 0.5rem;
  }
`;
