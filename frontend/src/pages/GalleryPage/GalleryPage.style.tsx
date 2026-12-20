import styled from 'styled-components';

interface ActiveProps {
  $isActive: boolean;
}

export const GalleryPageContainer = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
`;

export const GalleryPageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(0,0,0,.2), transparent);
`;

export const GalleryPageContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 4rem;
  padding-bottom: 3rem;

  @media (min-width: 640px) { margin-top: 5rem; padding-bottom: 4rem; }
  @media (min-width: 768px) { margin-top: 5.5rem; padding-bottom: 5rem; }
  @media (min-width: 1024px) { padding-bottom: 8rem; }
`;

export const GalleryPageTitle = styled.h1`
  width: 100%;
  padding: 1.5rem 0;
  background: #000000;
  text-align: center;
  font-size: 2.25rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  color: #ffffff;

  @media (min-width: 640px) { padding: 2rem 0; font-size: 1.875rem; }
  @media (min-width: 768px) { font-size: 2.25rem; }
`;

export const GalleryPagePanel = styled.div`
  position: relative;
  z-index: 50;
  width: 100%;
  max-width: 100%;
  margin-top: 3rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.85);

  @media (min-width: 640px) { max-width: 90%; margin-top: 4rem; padding: 1.5rem; }
  @media (min-width: 768px) { max-width: 64rem; margin-top: 5rem; padding: 2rem; }
  @media (min-width: 1024px) { margin-top: 7rem; padding: 3rem; }
`;

export const GalleryCategoryScroller = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 1.5rem;
  overflow-x: auto;
  gap: 1rem;
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 640px) { gap: 1.5rem; margin-bottom: 2rem; }
`;

export const GalleryCategoryButton = styled.button<ActiveProps>`
  flex-shrink: 0;
  padding-bottom: 0.5rem;
  border-bottom: ${({ $isActive }) => ($isActive ? '2px solid #ffffff' : '2px solid transparent')};
  cursor: pointer;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #ffffff;
  transition: border-color 150ms;

  &:hover { border-bottom-color: #ffffff; }
  @media (min-width: 640px) { font-size: 1rem; }
  @media (min-width: 768px) { font-size: 1.125rem; }
`;

export const GalleryPageGrid = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 640px) { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
  @media (min-width: 768px) { grid-template-columns: repeat(3, 1fr); }
  @media (min-width: 1024px) { grid-template-columns: repeat(4, 1fr); }
`;

export const GalleryPageBookingWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 2rem;
`;

export const GalleryPageBookingButton = styled.button`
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

export const GalleryImageModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 101;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.9);
`;

export const GalleryImageModalContent = styled.div`
  position: relative;
  width: 100%;
  max-width: 56rem;
  max-height: 100%;
`;

export const GalleryImageModalClose = styled.button`
  position: absolute;
  top: -3rem;
  right: 1rem;
  z-index: 101;
  cursor: pointer;
  color: #ffffff;

  &:hover { color: #d1d5db; }
`;

export const GalleryImageModalImage = styled.img`
  width: 100%;
  height: 100%;
  max-height: 60vh;
  object-fit: contain;

  @media (min-width: 768px) { max-height: 70vh; }
`;
