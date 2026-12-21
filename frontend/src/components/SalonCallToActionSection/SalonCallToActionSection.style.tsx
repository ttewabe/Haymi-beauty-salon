import styled from 'styled-components';
import BookingButton from '../BookingButton';

export const SalonCallToActionSectionContainer = styled.section`
  position: relative;
  padding: 6rem 0;
  background-size: cover;
  background-position: center;
`;

export const SalonCallToActionContent = styled.div`
  position: relative;
  width: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  text-align: center;
  color: #ffffff;
`;

export const SalonCallToActionTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #000000;
`;

export const SalonCallToActionDescription = styled.p`
  max-width: 42rem;
  margin: 1.5rem auto 0;
  font-size: 1rem;
  line-height: 1.625;
  letter-spacing: 0.025em;
  color: #000000;
`;

export const SalonCallToActionBookingButton = styled(BookingButton)`
  margin-top: 2rem;
`;
