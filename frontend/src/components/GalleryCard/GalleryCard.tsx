import React from 'react';
import { GalleryCardImage, GalleryCardOverlay, GalleryCardShell } from './GalleryCard.style';

export interface GalleryCardProps {
  image: string;
  category: string;
  onClick: () => void;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ image, category, onClick }) => (
  <GalleryCardShell onClick={onClick}>
    <GalleryCardImage src={image} alt={`${category} image`} />
    <GalleryCardOverlay />
  </GalleryCardShell>
);

export default GalleryCard;
