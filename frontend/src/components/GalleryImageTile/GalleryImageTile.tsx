import React from 'react';
import { GalleryImageTileImage, GalleryImageTileOverlay, GalleryImageTileContainer } from './GalleryImageTile.style';

export interface GalleryImageTileProps {
  image: string;
  category: string;
  onClick: () => void;
}

const GalleryImageTile: React.FC<GalleryImageTileProps> = ({ image, category, onClick }) => (
  <GalleryImageTileContainer onClick={onClick}>
    <GalleryImageTileImage src={image} alt={`${category} image`} />
    <GalleryImageTileOverlay />
  </GalleryImageTileContainer>
);

export default GalleryImageTile;
