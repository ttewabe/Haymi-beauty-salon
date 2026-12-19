import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  SalonServiceFlipCardBack,
  SalonServiceFlipCardLearnMoreButton,
  SalonServiceFlipCardFace,
  SalonServiceFlipCardImage,
  SalonServiceFlipCardInner,
  SalonServiceFlipCardContainer,
  SalonServiceFlipCardTitle,
  SalonServiceFlipCardTitleText,
} from './SalonServiceFlipCard.style';

interface SalonServiceFlipCardProps {
  img: string;
  title: string;
  id: string | number;
  category: string;
}

const SalonServiceFlipCard: React.FC<SalonServiceFlipCardProps> = ({ img, title, category }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  return (
    <SalonServiceFlipCardContainer onMouseEnter={() => setIsFlipped(true)} onMouseLeave={() => setIsFlipped(false)}>
      <SalonServiceFlipCardInner data-testid="service-card-inner" $isFlipped={isFlipped}>
        <SalonServiceFlipCardFace>
          <SalonServiceFlipCardImage src={img} alt={title} />
          <SalonServiceFlipCardTitle><SalonServiceFlipCardTitleText>{title}</SalonServiceFlipCardTitleText></SalonServiceFlipCardTitle>
        </SalonServiceFlipCardFace>
        <SalonServiceFlipCardBack>
          <SalonServiceFlipCardLearnMoreButton onClick={() => navigate(`/gallery?category=${encodeURIComponent(category)}`)}>
            Learn More
          </SalonServiceFlipCardLearnMoreButton>
        </SalonServiceFlipCardBack>
      </SalonServiceFlipCardInner>
    </SalonServiceFlipCardContainer>
  );
};

export default SalonServiceFlipCard;
