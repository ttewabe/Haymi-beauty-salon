import styled from 'styled-components';

export const GalleryImageTileContainer = styled.div`
  position: relative;
  width: 100%;
  height: 16rem;
  overflow: hidden;
  transition: all 300ms;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }
`;

export const GalleryImageTileImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const GalleryImageTileOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transform: translateY(-100%);
  transition: all 500ms;

  ${GalleryImageTileContainer}:hover & {
    opacity: 1;
    transform: translateY(0);
  }
`;
