import styled from 'styled-components';

export const ContactSection = styled.section`
  position: relative;
  padding: 5rem 0;
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
  z-index: 50;
  overflow-x: hidden;
`;

export const ContactOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
`;

export const ContactInner = styled.div`
  position: relative;
  z-index: 50;
  width: 100%;
  margin: 6rem auto 0;
  padding-bottom: 6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;
`;

export const ContactFormWrap = styled.div`
  width: 90%;

  @media (min-width: 768px) {
    width: 80%;
  }
`;
