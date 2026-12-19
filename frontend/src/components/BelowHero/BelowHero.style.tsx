import styled from 'styled-components';

export const BelowHeroSection = styled.section`
  background-size: cover;
  background-position: center;
`;

export const BelowHeroInner = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 5rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  gap: 2.5rem;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

export const BelowHeroImage = styled.img`
  width: 50%;
  border-radius: 0.375rem;

  @media (min-width: 768px) {
    width: 50%;
  }
`;

export const BelowHeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 3rem;
`;

export const BelowHeroTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  text-align: center;
  text-transform: uppercase;
  color: #000000;
`;

export const BelowHeroText = styled.p`
  margin-top: 1.5rem;
  font-size: 1rem;
  line-height: 1.625;
  text-align: justify;
  color: #374151;
`;

export const BelowHeroButton = styled.button`
  margin-top: 2rem;
  cursor: pointer;
  border: 1px solid #000000;
  border-radius: 0.375rem;
  background: #d97706;
  padding: 0.75rem 1.5rem;
  font-size: 2.25rem;
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;
