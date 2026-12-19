import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CardBack,
  CardButton,
  CardFace,
  CardImage,
  CardInner,
  CardShell,
  CardTitle,
  CardTitleText,
} from './ServiceCard.style';

interface ServiceCardProps {
  img: string;
  title: string;
  id: string | number;
  category: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ img, title, category }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  return (
    <CardShell onMouseEnter={() => setIsFlipped(true)} onMouseLeave={() => setIsFlipped(false)}>
      <CardInner data-testid="service-card-inner" $isFlipped={isFlipped}>
        <CardFace>
          <CardImage src={img} alt={title} />
          <CardTitle><CardTitleText>{title}</CardTitleText></CardTitle>
        </CardFace>
        <CardBack>
          <CardButton onClick={() => navigate(`/gallery?category=${encodeURIComponent(category)}`)}>
            Learn More
          </CardButton>
        </CardBack>
      </CardInner>
    </CardShell>
  );
};

export default ServiceCard;
