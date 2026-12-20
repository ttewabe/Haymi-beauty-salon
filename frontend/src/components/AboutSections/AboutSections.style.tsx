import styled from 'styled-components';

export const AboutIntroductionSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 3rem 1.5rem;
  scroll-margin-top: var(--header-height, 80px);
  background-size: cover;
  background-position: center;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-around;
    padding: 5rem 6rem;
  }
`;

export const AboutIntroductionImage = styled.img`
  width: 100%;
  max-width: 34rem;
  border-radius: 0.375rem;

  @media (min-width: 768px) {
    width: 50%;
  }
`;

export const AboutIntroductionText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
`;

export const AboutIntroductionTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  text-transform: uppercase;
`;

export const AboutIntroductionDescription = styled.p`
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.625;
  color: #374151;
`;

export const AboutBookingButton = styled.button`
  cursor: pointer;
  border-radius: 0.375rem;
  background: #d97706;
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 700;
  color: #ffffff;

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;
