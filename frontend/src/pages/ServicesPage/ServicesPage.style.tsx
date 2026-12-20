import styled from 'styled-components';

export const ServicesPageSection = styled.section`
  padding: calc(var(--header-height, 81px) + 2rem) 0 2rem;
  background: #000000;
  color: #ffffff;

  @media (min-width: 768px) {
    padding: calc(var(--header-height, 109px) + 3.5rem) 2rem 3.5rem;
  }

  @media (min-width: 1024px) {
    padding: calc(var(--header-height, 109px) + 3.5rem) 7.5rem 3.5rem;
  }
`;

export const ServicesPageInner = styled.div`
  width: 100%;
  margin: 0 auto;
`;

export const ServicesPageBookingWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 2rem;
`;

export const ServicesPageBookingButton = styled.button`
  cursor: pointer;
  border-radius: 0.375rem;
  background: #d97706;
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;

export const ServicesPageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding: 0 1rem;
  text-align: center;

  @media (min-width: 768px) {
    margin-bottom: 4rem;
    padding: 0;
  }
`;

export const ServicesPageEyebrow = styled.p`
  font-size: 1.125rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #f59e0b;

  @media (min-width: 768px) {
    font-size: 1.25rem;
  }
`;

export const ServicesPageTitle = styled.h2`
  margin-top: 0.5rem;
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: 0.025em;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

export const ServicesPageCardGrid = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 0 1rem;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    padding: 0 2rem;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
    padding: 0 3rem;
  }

  @media (min-width: 1280px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;
