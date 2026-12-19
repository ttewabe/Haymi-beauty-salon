import styled from 'styled-components';

interface FlippedProps {
  $isFlipped: boolean;
}

export const CardShell = styled.div`
  position: relative;
  width: 100%;
  height: 21rem;
  cursor: pointer;
  perspective: 1000px;
`;

export const CardInner = styled.div<FlippedProps>`
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 700ms;
  transform-style: preserve-3d;
  transform: ${({ $isFlipped }) => ($isFlipped ? 'rotateY(180deg)' : 'rotateY(0)')};
`;

export const CardFace = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  backface-visibility: hidden;
`;

export const CardBack = styled(CardFace)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: #d97706;
  transform: rotateY(180deg);
`;

export const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const CardTitle = styled.div`
  position: absolute;
  bottom: 1.75rem;
  left: 1.75rem;
  padding: 1rem;
  background: #000000;
`;

export const CardTitleText = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
`;

export const CardButton = styled.button`
  cursor: pointer;
  border-radius: 0.25rem;
  background: #000000;
  padding: 0.5rem 1.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #ffffff;
  transition: all 150ms;

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;
